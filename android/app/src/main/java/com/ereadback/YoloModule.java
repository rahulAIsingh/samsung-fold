package com.ereadback;


import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.util.Base64;

import com.facebook.react.bridge.*;
import com.facebook.react.module.annotations.ReactModule;
//import com.surendramaran.yolov8tflite.BoundingBox;
//import com.surendramaran.yolov8tflite.Detector;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

@ReactModule(name = YoloModule.NAME)
public class YoloModule extends ReactContextBaseJavaModule {

    public static final String NAME = "YoloModule";

    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private Detector detector;

    public YoloModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return NAME;
    }

    /**
     * initModel(modelPath, labelsArray)
     */
    @ReactMethod
    public void initModel(String modelPath, ReadableArray labels, Promise promise) {

        List<String> labelsList = new ArrayList<>();
        for (int i = 0; i < labels.size(); i++) {
            labelsList.add(labels.getString(i));
        }

        executor.execute(() -> {
            try {
                // Clear old detector if exists
                if (detector != null) {
                    detector.clear();
                    detector = null;
                }

                detector = new Detector(
                        getReactApplicationContext(),
                        modelPath,
                        null,               // labelAssetPath (not used)
                        labelsList,         // passed from JS
                        null                // detectorListener
                );

                detector.setup();
                promise.resolve(null);

            } catch (Exception e) {
                promise.reject("INIT_ERROR", e.getMessage());
            }
        });
    }

    /**
     * detect(Base64Image)
     */
    @ReactMethod
    public void detect(String base64Image, Promise promise) {

        executor.execute(() -> {
            try {
                if (detector == null) {
                    promise.reject("DETECT_ERROR", "Model not initialized");
                    return;
                }

                // Remove "data:image/...;base64,"
                String cleanBase64 = base64Image.contains(",")
                        ? base64Image.substring(base64Image.indexOf(",") + 1)
                        : base64Image;

                byte[] imageBytes = Base64.decode(cleanBase64, Base64.DEFAULT);
                Bitmap bitmap = BitmapFactory.decodeByteArray(imageBytes, 0, imageBytes.length);

                Detector.Pair<List<BoundingBox>, Long> result = detector.detectSync(bitmap);
                List<BoundingBox> boxes = result.first;
                long inferenceTime = result.second;

                WritableArray outputBoxes = Arguments.createArray();

                if (boxes != null) {
                    for (BoundingBox b : boxes) {
                        WritableMap m = Arguments.createMap();
                        m.putDouble("x1", b.x1);
                        m.putDouble("y1", b.y1);
                        m.putDouble("x2", b.x2);
                        m.putDouble("y2", b.y2);
                        m.putDouble("cx", b.cx);
                        m.putDouble("cy", b.cy);
                        m.putDouble("w", b.w);
                        m.putDouble("h", b.h);
                        m.putDouble("cnf", b.cnf);
                        m.putInt("cls", b.cls);
                        m.putString("clsName", b.clsName);
                        outputBoxes.pushMap(m);
                    }
                }

                WritableMap resultMap = Arguments.createMap();
                resultMap.putArray("boxes", outputBoxes);
                resultMap.putDouble("inferenceTime", inferenceTime);

                promise.resolve(resultMap);

            } catch (Exception e) {
                promise.reject("DETECT_ERROR", e.getMessage());
            }
        });
    }

    @ReactMethod
    public void clear(Promise promise) {
        executor.execute(() -> {
            try {
                if (detector != null) {
                    detector.clear();
                    detector = null;
                }
                promise.resolve(null);
            } catch (Exception e) {
                promise.reject("CLEAR_ERROR", e.getMessage());
            }
        });
    }
}
