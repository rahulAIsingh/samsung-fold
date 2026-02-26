package com.ereadback;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;

public class ScannerBase {
    public static String data = "";
    public static String str;
    Context mContext;




    public ScannerBase(Context mContext) {
        this.mContext = mContext;

    }

    public void enableScan() {
        Intent intent = new Intent("ACTION_BAR_SCANCFG");
        intent.putExtra("EXTRA_SCAN_POWER", 1);
        mContext.sendBroadcast(intent);
    }

    public void disableScan() {
        Intent intent = new Intent("ACTION_BAR_SCANCFG");
        intent.putExtra("EXTRA_SCAN_POWER", 0);
        mContext.sendBroadcast(intent);
    }

    public void startScan()
    {
        Intent intent = new Intent ("nlscan.action.SCANNER_TRIG");
        intent.putExtra("SCAN_TIMEOUT", 10);// SCAN_TIMEOUT value: int, 1-9; unit: second.
        intent.putExtra("SCAN_TYPE ", 1);// SCAN_TYPE: read two barcodes during a scan attempt.
        mContext.sendBroadcast(intent);
    }

    public void stopScan() {
        Intent stopIntent = new Intent("nlscan.action.STOP_SCAN");
        mContext.sendBroadcast(stopIntent);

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
            final String scanStatus=intent.getStringExtra("SCAN_STATE");
            if("ok".equals(scanStatus)){
                String SR2 = (scanResult_2==null)?"":scanResult_2;
                String SR1 = (scanResult_1==null)?"":scanResult_1;

                data = SR1;

            }
            else{
                //editText.setText("Error while Scanning");
            }
        }
    };
}
