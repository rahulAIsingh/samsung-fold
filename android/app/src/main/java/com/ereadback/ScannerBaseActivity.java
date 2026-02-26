package com.ereadback;

import android.media.AudioManager;
import android.media.ToneGenerator;
import android.os.Build;
import android.os.Handler;
import android.os.Vibrator;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;

/**
 * Created by mars on 24/02/18.
 */
public abstract class ScannerBaseActivity extends AppCompatActivity implements IOnScannerEvent {

    public static final String TAG = "ScannerBaseActivity";
    boolean isEnable = false;
    protected ToneGenerator toneGenerator;
    protected static long[] pattern = {60, 120, 180, 240, 300, 360, 420, 480};
    protected static Vibrator vibrator;

    @Override
    protected void onResume() {
        super.onResume();
        isEnable =  true;
        if(Build.MANUFACTURER.equalsIgnoreCase("Zebra Technologies") || Build.MANUFACTURER.equalsIgnoreCase("Motorola Solutions") ){
            BarcodeScanner.getInstance(this);
            BarcodeScanner.registerUIobject(this);
        }

    }

    @Override
    public void onPause() {
        super.onPause();
        if(Build.MANUFACTURER.equalsIgnoreCase("Zebra Technologies") || Build.MANUFACTURER.equalsIgnoreCase("Motorola Solutions") ){
            BarcodeScanner.unregisterUIobject();
        }
        isEnable =  false;
    }

    @Override
    public void onDataScanned(String scanData) {
        onScannedData(scanData);
    }

    @Override
    public void onStatusUpdate(String scanStatus) {
        scannerStatus(scanStatus);
    }

    @Override
    public void onError() {
        System.out.println(TAG + "onError() ");
    }

    @Override
    public void onStop() {
        super.onStop();
        if(Build.MANUFACTURER.equalsIgnoreCase("Zebra Technologies") || Build.MANUFACTURER.equalsIgnoreCase("Motorola Solutions") ){
            BarcodeScanner.deInitScanner();
            //resuming from a screen suspend event the onDestroy method doesn't trigger, therefore releasing EMDK here
            BarcodeScanner.releaseEmdk();
        }
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
        //Given EMDK is already released from the onStop method, this isn't necessary
        if(Build.MANUFACTURER.equalsIgnoreCase("Zebra Technologies") || Build.MANUFACTURER.equalsIgnoreCase("Motorola Solutions") )
            BarcodeScanner.releaseEmdk();
    }

    public abstract void onScannedData(String data);


    public void scannerStatus(String statusData){

    }
    public static void stopVibrate() {
        try {
            if (vibrator.hasVibrator()) vibrator.cancel();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    public void enableScan() {
        isEnable = true;
        if(Build.MANUFACTURER.equalsIgnoreCase("Zebra Technologies") || Build.MANUFACTURER.equalsIgnoreCase("Motorola Solutions") ){
            BarcodeScanner.getInstance(this);
            BarcodeScanner.registerUIobject(this); } }

    public void disableScan() {
        isEnable = false;
        // BarcodeScanner.unregisterUIobject();
        if(Build.MANUFACTURER.equalsIgnoreCase("Zebra Technologies") || Build.MANUFACTURER.equalsIgnoreCase("Motorola Solutions") ){
            BarcodeScanner.deInitScanner();
            //resuming from a screen suspend event the onDestroy method doesn't trigger, therefore releasing EMDK here
            BarcodeScanner.releaseEmdk();
        }
    }

    public void startScan(){
        try {
            if(Build.MANUFACTURER.equalsIgnoreCase("Zebra Technologies") || Build.MANUFACTURER.equalsIgnoreCase("Motorola Solutions") ){
                BarcodeScanner.softScan();
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    public void scan() {
        try {
            if(Build.MANUFACTURER.equalsIgnoreCase("Zebra Technologies") || Build.MANUFACTURER.equalsIgnoreCase("Motorola Solutions") ){
                BarcodeScanner.softScan();
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void showToast(String msg,boolean isError){
        //`disableScan();
        Toast.makeText(getApplicationContext(), msg, Toast.LENGTH_SHORT).show();
        //Toast toast = Toast.makeText(this,msg, Toast.LENGTH_LONG).show();
    }

    public void playAlert() {
        try {
            toneGenerator = new ToneGenerator(AudioManager.STREAM_NOTIFICATION, 500);
            toneGenerator.startTone(ToneGenerator.TONE_CDMA_ALERT_CALL_GUARD);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    public static void startVibrate() {
        try {
            if (vibrator.hasVibrator()) vibrator.vibrate(pattern, 1);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    public void error() {
        try {
            toneGenerator = new ToneGenerator(AudioManager.STREAM_NOTIFICATION, 500);
            toneGenerator.startTone(ToneGenerator.TONE_CDMA_SOFT_ERROR_LITE);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    public boolean isFeatureAvailable(String feature) {
        return true;
    }
    public void delay(){
        try {
            new Handler().postDelayed(new Runnable() {
                @Override
                public void run() {
                    disableScan();
                    enableScan();
                }
            },2000);
        } catch (Exception e) {
            e.printStackTrace();
        }

    }
}