package com.ereadback;

import android.app.AlertDialog;
import android.content.BroadcastReceiver;
import android.content.Context;

import android.content.Intent;
import android.content.IntentFilter;
import android.os.Bundle;
import androidx.annotation.Nullable;
import androidx.appcompat.app.AppCompatActivity;

import android.view.KeyEvent;
import android.view.LayoutInflater;
import android.view.View;
import android.view.WindowManager;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputMethodManager;
import android.widget.Button;
import android.widget.EditText;
import android.widget.TextView;
import android.widget.Toast;


import java.util.ArrayList;
import java.util.List;

/**
 * Created eshu.
 */

public class RollPalletDetailsActivity extends AppCompatActivity {
    public static String sdata = "";
    public static String str;
    Context mContext;
    ScannerBase scannerBase;

//    Newland

    @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        try{
            mContext = getApplicationContext();
            scannerBase = new ScannerBase(mContext);
            scannerBase.disableScan();

        }
        catch(Exception e){

        }

    }

//    @Override
//    public void onScannedData(String data) {
//        try {
//            if(data.trim().length()>0) {
////                binding.rollpallet.setText("");
////                GetPalletCurrentDetail(data);
//
//            }
//            else{
////                DialogUtils.alertMessage(RollPalletDetailsActivity.this,"Invalid Barcode.");
//
//            }
//        } catch (Exception e) {
//            e.printStackTrace();
//        }
//    }

    @Override
    protected void onResume() {
        super.onResume();
      //  scannerBase.enableScan();
        registerReceiver();

    }
    @Override
    public void onPause() {
        super.onPause();
        //handlers.removeCallbacks(runnable);

        try {
            unRegisterReceiver();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    @Override
    public void onStop() {

        super.onStop();
        try{
            scannerBase.disableScan();
        }catch(Exception ex){}
    }

    public void registerReceiver() {
        IntentFilter mFilter = new IntentFilter("nlscan.action.SCANNER_RESULT");
        mContext.registerReceiver(RollPalletDetailsActivity.this.mResultReceiver, mFilter);
    }

    public void unRegisterReceiver() {
        mContext.unregisterReceiver(RollPalletDetailsActivity.this.mResultReceiver);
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

                if(sdata!=null&&!sdata.equalsIgnoreCase(""));
//                    Validate(sdata);
            }
            else{
                //editText.setText("Error while Scanning");
            }
        }
    };

//    private void Validate(String sdata) {
//        try {
//            if(sdata.trim().length()>0) {
////                binding.rollpallet.setText("");
////                GetPalletCurrentDetail(sdata);
//
//            }
//            else{
////                DialogUtils.alertMessage(RollPalletDetailsActivity.this,"Invalid Barcode.");
//
//            }
//        } catch (Exception e) {
//            e.printStackTrace();
//        }
//    }
}
