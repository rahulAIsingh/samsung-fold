package com.ereadback;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.os.SystemClock;

import org.tensorflow.lite.DataType;
import org.tensorflow.lite.Interpreter;
import org.tensorflow.lite.support.common.FileUtil;
import org.tensorflow.lite.support.common.ops.CastOp;
import org.tensorflow.lite.support.common.ops.NormalizeOp;
import org.tensorflow.lite.support.image.ImageProcessor;
import org.tensorflow.lite.support.image.TensorImage;
import org.tensorflow.lite.support.tensorbuffer.TensorBuffer;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.nio.MappedByteBuffer;
import java.nio.channels.FileChannel;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Iterator;
import java.util.List;

public class Detector {

    private Context context;
    private String modelPath;
    private String labelAssetPath;
    private List<String> labelsFromCaller;
    private DetectorListener detectorListener;

    private Interpreter interpreter;
    private List<String> labels = new ArrayList<>();

    private int tensorWidth = 0;
    private int tensorHeight = 0;
    private int numChannel = 0;
    private int numElements = 0;

    private ImageProcessor imageProcessor =
            new ImageProcessor.Builder()
                    .add(new NormalizeOp(INPUT_MEAN, INPUT_STANDARD_DEVIATION))
                    .add(new CastOp(INPUT_IMAGE_TYPE))
                    .build();

    public Detector(
            Context context,
            String modelPath,
            String labelAssetPath,
            List<String> labelsFromCaller,
            DetectorListener listener
    ) {
        this.context = context;
        this.modelPath = modelPath;
        this.labelAssetPath = labelAssetPath;
        this.labelsFromCaller = labelsFromCaller;
        this.detectorListener = listener;
    }

    public void setup() {
        try {
            MappedByteBuffer mapped = loadModelFile(modelPath);

            Interpreter.Options options = new Interpreter.Options();
            options.setNumThreads(4);
            interpreter = new Interpreter(mapped, options);

            int[] inputShape = interpreter.getInputTensor(0).shape();
            int[] outputShape = interpreter.getOutputTensor(0).shape();

            tensorWidth = inputShape.length > 1 ? inputShape[1] : 0;
            tensorHeight = inputShape.length > 2 ? inputShape[2] : 0;
            numChannel = outputShape.length > 1 ? outputShape[1] : 0;
            numElements = outputShape.length > 2 ? outputShape[2] : 0;

            if (labelsFromCaller != null && !labelsFromCaller.isEmpty()) {
                labels = new ArrayList<>(labelsFromCaller);
            } else if (labelAssetPath != null) {
                try {
                    List<String> temp = FileUtil.loadLabels(context, labelAssetPath);
                    labels.addAll(temp);
                } catch (Exception e) {
                    e.printStackTrace();
                }
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void clear() {
        if (interpreter != null) {
            interpreter.close();
            interpreter = null;
        }
    }

    public void detect(Bitmap frame) {
        Pair<List<BoundingBox>, Long> result = detectSync(frame);

        if (result.first == null || result.first.isEmpty()) {
            if (detectorListener != null) detectorListener.onEmptyDetect();
        } else {
            if (detectorListener != null) detectorListener.onDetect(result.first, result.second);
        }
    }

    public Pair<List<BoundingBox>, Long> detectSync(Bitmap frame) {
        if (interpreter == null)
            return new Pair<>(null, 0L);

        if (tensorWidth == 0 || tensorHeight == 0 || numChannel == 0 || numElements == 0)
            return new Pair<>(null, 0L);

        long startTime = SystemClock.uptimeMillis();

        int originalWidth = frame.getWidth();
        int originalHeight = frame.getHeight();

        float scaleWidth = (float) tensorWidth / originalWidth;
        float scaleHeight = (float) tensorHeight / originalHeight;
        float scale = Math.min(scaleWidth, scaleHeight);

        int newWidth = (int) (originalWidth * scale);
        int newHeight = (int) (originalHeight * scale);

        Bitmap resized = Bitmap.createScaledBitmap(frame, newWidth, newHeight, true);

        Bitmap inputBitmap = Bitmap.createBitmap(tensorWidth, tensorHeight, Bitmap.Config.ARGB_8888);
        Canvas canvas = new Canvas(inputBitmap);
        canvas.drawColor(Color.rgb(114, 114, 114));

        float offsetX = (tensorWidth - newWidth) / 2f;
        float offsetY = (tensorHeight - newHeight) / 2f;
        canvas.drawBitmap(resized, offsetX, offsetY, null);

        TensorImage tensorImage = new TensorImage(DataType.FLOAT32);
        tensorImage.load(inputBitmap);
        tensorImage = imageProcessor.process(tensorImage);

        TensorBuffer inputBuffer = tensorImage.getTensorBuffer();
        TensorBuffer outputBuffer = TensorBuffer.createFixedSize(
                new int[]{1, numChannel, numElements},
                OUTPUT_IMAGE_TYPE
        );

        interpreter.run(inputBuffer.getBuffer().rewind(), outputBuffer.getBuffer().rewind());

        List<BoundingBox> boxes = bestBox(outputBuffer.getFloatArray());
        long totalTime = SystemClock.uptimeMillis() - startTime;

        if (boxes == null) return new Pair<>(null, totalTime);

        List<BoundingBox> adjusted = new ArrayList<>();
        for (BoundingBox box : boxes) {
            adjusted.add(
                    adjustBox(
                            box, tensorWidth, tensorHeight,
                            offsetX, offsetY, scale,
                            originalWidth, originalHeight
                    )
            );
        }

        return new Pair<>(adjusted, totalTime);
    }

    private BoundingBox adjustBox(
            BoundingBox box,
            int tensorW, int tensorH,
            float offsetX, float offsetY,
            float scale,
            int originalWidth, int originalHeight
    ) {
        float x1Pixel = box.x1 * tensorW;
        float y1Pixel = box.y1 * tensorH;
        float x2Pixel = box.x2 * tensorW;
        float y2Pixel = box.y2 * tensorH;

        float origX1 = (x1Pixel - offsetX) / scale;
        float origY1 = (y1Pixel - offsetY) / scale;
        float origX2 = (x2Pixel - offsetX) / scale;
        float origY2 = (y2Pixel - offsetY) / scale;

        float nx1 = origX1 / originalWidth;
        float ny1 = origY1 / originalHeight;
        float nx2 = origX2 / originalWidth;
        float ny2 = origY2 / originalHeight;

        float cx = (nx1 + nx2) / 2f;
        float cy = (ny1 + ny2) / 2f;
        float w = nx2 - nx1;
        float h = ny2 - ny1;

        return new BoundingBox(
                nx1, ny1, nx2, ny2,
                cx, cy, w, h,
                box.cnf, box.cls,
                box.clsName
        );
    }

    private List<BoundingBox> bestBox(float[] arr) {
        List<BoundingBox> boxes = new ArrayList<>();

        for (int c = 0; c < numElements; c++) {

            float maxConf = -1f;
            int maxIdx = -1;

            int j = 4;
            int arrayIdx = c + numElements * j;

            while (j < numChannel) {
                if (arr[arrayIdx] > maxConf) {
                    maxConf = arr[arrayIdx];
                    maxIdx = j - 4;
                }
                j++;
                arrayIdx += numElements;
            }

            if (maxConf > CONFIDENCE_THRESHOLD) {
                String clsName = (maxIdx < labels.size())
                        ? labels.get(maxIdx)
                        : "cls_" + maxIdx;

                float cx = arr[c];
                float cy = arr[c + numElements];
                float w = arr[c + numElements * 2];
                float h = arr[c + numElements * 3];

                float x1 = cx - (w / 2f);
                float y1 = cy - (h / 2f);
                float x2 = cx + (w / 2f);
                float y2 = cy + (h / 2f);

                if (x1 < 0 || x2 > 1 || y1 < 0 || y2 > 1) continue;

                boxes.add(new BoundingBox(
                        x1, y1, x2, y2,
                        cx, cy, w, h,
                        maxConf, maxIdx, clsName
                ));
            }
        }

        if (boxes.isEmpty()) return null;

        return applyNMS(boxes);
    }

    private List<BoundingBox> applyNMS(List<BoundingBox> boxes) {
        boxes.sort(Comparator.comparingDouble(b -> -b.cnf));
        List<BoundingBox> selected = new ArrayList<>();

        while (!boxes.isEmpty()) {
            BoundingBox first = boxes.remove(0);
            selected.add(first);

            Iterator<BoundingBox> iterator = boxes.iterator();
            while (iterator.hasNext()) {
                BoundingBox next = iterator.next();
                if (calculateIoU(first, next) >= IOU_THRESHOLD) {
                    iterator.remove();
                }
            }
        }

        return selected;
    }

    private float calculateIoU(BoundingBox b1, BoundingBox b2) {
        float x1 = Math.max(b1.x1, b2.x1);
        float y1 = Math.max(b1.y1, b2.y1);
        float x2 = Math.min(b1.x2, b2.x2);
        float y2 = Math.min(b1.y2, b2.y2);

        float inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
        float area1 = b1.w * b1.h;
        float area2 = b2.w * b2.h;
        float union = area1 + area2 - inter;
        return (union == 0) ? 0 : inter / union;
    }

    private MappedByteBuffer loadModelFile(String path) throws IOException {
        if (path.startsWith("/")) {
            FileInputStream fis = new FileInputStream(new File(path));
            FileChannel fc = fis.getChannel();
            return fc.map(FileChannel.MapMode.READ_ONLY, 0, fc.size());
        } else {
            return FileUtil.loadMappedFile(context, path);
        }
    }

    public interface DetectorListener {
        void onEmptyDetect();
        void onDetect(List<BoundingBox> boundingBoxes, long inferenceTime);
    }

    public static final float INPUT_MEAN = 0f;
    public static final float INPUT_STANDARD_DEVIATION = 255f;
    public static final DataType INPUT_IMAGE_TYPE = DataType.FLOAT32;
    public static final DataType OUTPUT_IMAGE_TYPE = DataType.FLOAT32;
    public static final float CONFIDENCE_THRESHOLD = 0.6f;
    public static final float IOU_THRESHOLD = 0.5f;

    // Small helper class like Kotlin Pair
    public static class Pair<F, S> {
        public F first;
        public S second;

        public Pair(F f, S s) {
            first = f;
            second = s;
        }
    }
}
