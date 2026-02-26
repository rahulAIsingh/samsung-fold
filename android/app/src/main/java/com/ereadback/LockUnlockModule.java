package com.ereadback;

import android.content.pm.ActivityInfo;
import android.util.Log;

import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.google.gson.Gson;

import main.java.Locked_Detection;
import java.util.List;
import java.util.Map;

public class LockUnlockModule extends ReactContextBaseJavaModule {

    static {
        try {
//            System.loadLibrary("opencv_java430");
            System.loadLibrary("opencv_java4");
            Log.d("OpenCV", "Native library loaded successfully");
        } catch (UnsatisfiedLinkError e) {
            Log.e("OpenCV", "Failed to load native library: " + e.getMessage());
        }
    }
    private static final String MODULE_NAME = "LockUnlockModule";

    public LockUnlockModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return MODULE_NAME;
    }

    @ReactMethod
    public void DetectLock(String Base64, Callback successCallback, Callback errorCallback) {
        String base64InputImage =  Base64; //"<Your Base64 Image String>";
//        Log.d("detectedObject", "DetectLock");

        try {
            // Call the processImage method from Locked_Detection class (from jar)
            List<Map<String, Object>> detectedObjects = Locked_Detection.processImage(base64InputImage);

            // Print the detected objects (if any)
            if (detectedObjects != null && !detectedObjects.isEmpty()) {
//                System.out.println("Detected objects:");
//                    Log.d("detectedObject", String.valueOf(detectedObjects));
//                for (Map<String, Object> detectedObject : detectedObjects) {
////                    System.out.println(detectedObject);
////                    Log.d("detectedObject", String.valueOf(detectedObject));
//                }
                Gson gson = new Gson();
                String detectedObjectsJson = gson.toJson(detectedObjects);
                successCallback.invoke(detectedObjectsJson);
            } else {
                errorCallback.invoke("No objects detected.");
//                System.out.println("No objects detected.");
            }
        } catch (Exception e) {
            // Handle any errors that occur during the image processing
//            System.err.println("Error during image processing: " + e.getMessage());
            errorCallback.invoke(e.getMessage());
            e.printStackTrace();
        }
    }



}


