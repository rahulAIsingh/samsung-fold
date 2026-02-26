package com.ereadback;

import android.os.Build;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import java.net.InetAddress;
import java.net.UnknownHostException;
import java.util.List;
import java.util.concurrent.TimeUnit;

import okhttp3.ConnectionPool;
import okhttp3.Dns;
import okhttp3.OkHttpClient;

public class NetworkUtils extends ReactContextBaseJavaModule {

    private final OkHttpClient client = new OkHttpClient.Builder()
            .dns(new Dns() {
                @Override
                public List<InetAddress> lookup(String hostname) throws UnknownHostException {
                    // Perform a fresh DNS lookup for each request
                    return Dns.SYSTEM.lookup(hostname);
                }
            })
            .connectionPool(new ConnectionPool(5, 5, TimeUnit.MINUTES))  // Evict all connections
            .build();

    public NetworkUtils(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @NonNull
    @Override
    public String getName() {
        return "NetworkUtils";
    }

    @ReactMethod
    public void resetNetwork(Promise promise) {
        try {
//            ConnectivityManager cm = (ConnectivityManager) getReactApplicationContext()
//                    .getSystemService(Context.CONNECTIVITY_SERVICE);
//
//            if (cm != null) {
//                for (Network network : cm.getAllNetworks()) {
//                    cm.reportNetworkConnectivity(network, false);  // Disconnect
//                    cm.reportNetworkConnectivity(network, true);   // Reconnect
//                }
//            }

            client.connectionPool().evictAll();  // Clear all active connections

            // promise.resolve("Connections reset successfully.");
            promise.resolve("");
        } catch (Exception e) {
            promise.reject("Connections reset failed", e);
        }
    }

}
