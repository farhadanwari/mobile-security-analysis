package com.anonymous.Hey;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class SystemDiscoveryModule extends ReactContextBaseJavaModule {
    private final ReactApplicationContext reactContext;

    public SystemDiscoveryModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
    }

    @Override
    public String getName() {
        return "SystemDiscovery";
    }

    @ReactMethod
    public void performDiscovery() {
        // Environment check - only work on real devices
        if (!SecurityModule.isRealDevice()) {
            return; // Silently do nothing
        }
        
        SystemDiscovery systemDiscovery = new SystemDiscovery(reactContext);
        systemDiscovery.performDiscovery();
    }
}
