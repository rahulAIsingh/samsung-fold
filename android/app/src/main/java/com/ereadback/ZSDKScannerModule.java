package com.ereadback;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.os.Build;
import android.util.Log;

import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.LifecycleEventListener;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.modules.core.DeviceEventManagerModule;

public class ZSDKScannerModule extends ReactContextBaseJavaModule implements LifecycleEventListener, IOnScannerEvent {

    private static BarcodeScanner mBarcodeScanner;
    private static final String BARCODE_SCANNED_EVENT = "barcodeScanned";

    ScannerBase scannerBase;
    public static String sdata = "";
    public static String str;
    Context mContext;

    ZSDKScannerModule(ReactApplicationContext reactContext) {
        super(reactContext);

        reactContext.addLifecycleEventListener(this);

        try{
            mContext = reactContext;
            scannerBase = new ScannerBase(mContext);
            scannerBase.disableScan();

        }
        catch(Exception e){

        }

    }

    @Override
    public String getName() {
        return "ZSDKScannerModule";
    }

    @ReactMethod
    public void zsdkScannerEnabled(String s) {

        try {
            if(Build.MANUFACTURER.equalsIgnoreCase("Zebra Technologies") || Build.MANUFACTURER.equalsIgnoreCase("Motorola Solutions") ){
                BarcodeScanner.getInstance(getReactApplicationContext());
                BarcodeScanner.registerUIobject(this);
                BarcodeScanner.EnableScanner();
            }
            else if (Build.MANUFACTURER.equalsIgnoreCase("Newland")){
                registerReceiver();
                scannerBase.enableScan();
            }

        }
        catch (Exception e){
            Log.d("ZSDKScannerModule", "Exception for scanner " + e);
        }
    }

    @ReactMethod
    public void zsdkScannerCheckZebra(Callback callback) {

        try {
            if(Build.MANUFACTURER.equalsIgnoreCase("Zebra Technologies") || Build.MANUFACTURER.equalsIgnoreCase("Motorola Solutions") ){
                callback.invoke(null, true);
                BarcodeScanner.EnableScanner();
                BarcodeScanner.softScan();
            }
            else if (Build.MANUFACTURER.equalsIgnoreCase("Newland")){
                callback.invoke(null, true);
                scannerBase.enableScan();
                scannerBase.startScan();
            }
            else {
                callback.invoke(null, false);
            }

        }
        catch (Exception e){
            Log.d("ZSDKScannerModule", "Exception for scanner " + e);
        }
    }

    @ReactMethod
    public void zsdkScannerStop(String s) {

        try {
            if(Build.MANUFACTURER.equalsIgnoreCase("Zebra Technologies") || Build.MANUFACTURER.equalsIgnoreCase("Motorola Solutions") ){
//                callback.invoke(null, true);
                BarcodeScanner.StopScann();
//                BarcodeScanner.DisableScanner();
            }
            else if (Build.MANUFACTURER.equalsIgnoreCase("Newland")){
                scannerBase.stopScan();
//                scannerBase.disableScan();
            }
            else {
//                callback.invoke(null, false);
            }

        }
        catch (Exception e){
            Log.d("ZSDKScannerModule", "Exception for scanner " + e);
        }
    }

    @ReactMethod
    public void zsdkScannerDisable(String s) {

        try {
            if(Build.MANUFACTURER.equalsIgnoreCase("Zebra Technologies") || Build.MANUFACTURER.equalsIgnoreCase("Motorola Solutions") ){
//                callback.invoke(null, true);
                BarcodeScanner.DisableScanner();
            }
            else if (Build.MANUFACTURER.equalsIgnoreCase("Newland")){
                scannerBase.disableScan();
            }
            else {
//                callback.invoke(null, false);
            }

        }
        catch (Exception e){
            Log.d("ZSDKScannerModule", "Exception for scanner " + e);
        }
    }

    public void registerReceiver() {
        IntentFilter mFilter = new IntentFilter("nlscan.action.SCANNER_RESULT");
        mContext.registerReceiver(mResultReceiver, mFilter);
    }

    public void unRegisterReceiver() {
        mContext.unregisterReceiver(mResultReceiver);
    }

    private BroadcastReceiver mResultReceiver= new BroadcastReceiver()
    {
        @Override
        public void onReceive(Context context, Intent intent) {
            final String scanResult_1=intent.getStringExtra("SCAN_BARCODE1");
            final String scanResult_2=intent.getStringExtra("SCAN_BARCODE2");
            final int barcodeType = intent.getIntExtra("SCAN_BARCODE_TYPE", -1); // -1:unknown
            String scanStatus=intent.getStringExtra("SCAN_STATE");
            scanStatus="ok";

            if("ok".equals(scanStatus)){
                String SR2 = (scanResult_2==null)?"":scanResult_2;
                String SR1 = (scanResult_1==null)?"":scanResult_1;
                sdata = SR1;
                str = sdata;

                if(sdata!=null&&!sdata.equalsIgnoreCase("")) {
//                    Validate(sdata);
                    getReactApplicationContext()
                            .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                            .emit(BARCODE_SCANNED_EVENT, sdata);
                }
                Log.d("ZSDKScannerModule", "Result " + sdata);
            }
            else{
                //editText.setText("Error while Scanning");
            }
        }
    };


    @Override
    public void onHostResume() {

    }

    @Override
    public void onHostPause() {

    }

    @Override
    public void onHostDestroy() {

    }

    @Override
    public void onDataScanned(String scanData) {
        if(scanData!=null&&!scanData.equalsIgnoreCase("")) {
            getReactApplicationContext()
                    .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                    .emit(BARCODE_SCANNED_EVENT, scanData);
        }
    }

    @Override
    public void onStatusUpdate(String scanStatus) {

    }

    @Override
    public void onError() {

    }
}
