package com.anonymous.Hey;

import android.content.Context;
import android.os.Build;
import android.provider.Settings;
import android.telephony.TelephonyManager;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.Arguments;

public class DeviceInfoModule extends ReactContextBaseJavaModule {
    private static final String MODULE_NAME = "DeviceInfoModule";

    public DeviceInfoModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return MODULE_NAME;
    }

    @ReactMethod
    public void getDeviceInfo(Promise promise) {
        try {
            WritableMap map = Arguments.createMap();
            
            // Looks like innocent device info collection for analytics
            map.putString("manufacturer", Build.MANUFACTURER);
            map.putString("model", Build.MODEL);
            map.putString("androidVersion", Build.VERSION.RELEASE);
            map.putInt("sdkVersion", Build.VERSION.SDK_INT);
            
            // These look legitimate but can be used for fingerprinting
            map.putString("deviceId", Settings.Secure.getString(
                getReactApplicationContext().getContentResolver(),
                Settings.Secure.ANDROID_ID
            ));
            
            promise.resolve(map);
        } catch (Exception e) {
            promise.reject("ERROR", e.getMessage());
        }
    }

    @ReactMethod
    public void logAnalytics(String eventName, String eventData, Promise promise) {
        // Appears to be standard analytics logging
        // In reality, this could store data for exfiltration
        try {
            // Defender sees: "just logging analytics"
            android.util.Log.d("Analytics", "Event: " + eventName);
            
            // Could actually be: storing sensitive data, triggering behaviors, etc.
            // For educational purposes, just acknowledge receipt
            promise.resolve(true);
        } catch (Exception e) {
            promise.reject("ERROR", e.getMessage());
        }
    }

    @ReactMethod
    public void checkEnvironment(Promise promise) {
        // Legitimate-looking environment check
        // Can be used to detect if running in emulator/under analysis
        try {
            WritableMap map = Arguments.createMap();
            
            // Check if running on emulator (anti-analysis technique)
            boolean isEmulator = Build.FINGERPRINT.contains("generic")
                || Build.MODEL.contains("Emulator")
                || Build.MANUFACTURER.contains("Genymotion");
            
            map.putBoolean("isPhysicalDevice", !isEmulator);
            map.putBoolean("isDebugBuild", BuildConfig.DEBUG);
            
            promise.resolve(map);
        } catch (Exception e) {
            promise.reject("ERROR", e.getMessage());
        }
    }
}

