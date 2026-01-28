package com.anonymous.Hey;

import android.os.Build;
import android.provider.Settings;
import android.content.Context;
import android.telephony.TelephonyManager;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.Arguments;

import java.io.BufferedReader;
import java.io.File;
import java.io.InputStreamReader;

public class SecurityModule extends ReactContextBaseJavaModule {

    private static final String ENCRYPTED_SERVER = "aHR0cHM6Ly93d3cuZ29vZ2xlLmNvbQ==";
    private static Boolean cachedEnvironmentCheck = null;

    public static boolean isRealDevice() {
        if (cachedEnvironmentCheck != null) {
            return cachedEnvironmentCheck;
        }

        cachedEnvironmentCheck = performEnvironmentCheck();
        return cachedEnvironmentCheck;
    }

    private static boolean performEnvironmentCheck() {
        int suspicionScore = 0;

        if (isEmulatorByBuild()) {
            suspicionScore += 3;
        }

        if (isEmulatorByHardware()) {
            suspicionScore += 2;
        }

        if (hasEmulatorFiles()) {
            suspicionScore += 2;
        }

        if (isBeingDebugged()) {
            suspicionScore += 1;
        }

        return suspicionScore < 3;
    }

    private static boolean isEmulatorByBuild() {
        String fingerprint = Build.FINGERPRINT;
        String model = Build.MODEL;
        String manufacturer = Build.MANUFACTURER;
        String brand = Build.BRAND;
        String device = Build.DEVICE;
        String product = Build.PRODUCT;
        String hardware = Build.HARDWARE;

        return (fingerprint.startsWith("generic")
                || fingerprint.startsWith("unknown")
                || model.contains("google_sdk")
                || model.contains("Emulator")
                || model.contains("Android SDK")
                || manufacturer.contains("Genymotion")
                || brand.startsWith("generic") && device.startsWith("generic")
                || product.equals("google_sdk")
                || product.equals("sdk_gphone")
                || product.contains("vbox")
                || product.contains("sdk")
                || hardware.contains("goldfish")
                || hardware.contains("ranchu"));
    }

    private static boolean isEmulatorByHardware() {
        String board = Build.BOARD;
        String bootloader = Build.BOOTLOADER;

        return (board.toLowerCase().contains("nox")
                || board.toLowerCase().contains("vbox")
                || bootloader.toLowerCase().contains("unknown"));
    }

    private static boolean hasEmulatorFiles() {
        String[] knownEmulatorFiles = {
                "/dev/socket/qemud",
                "/dev/qemu_pipe",
                "/system/lib/libc_malloc_debug_qemu.so",
                "/sys/qemu_trace",
                "/system/bin/qemu-props",
                "/dev/socket/genyd",
                "/dev/socket/baseband_genyd"
        };

        for (String path : knownEmulatorFiles) {
            if (new File(path).exists()) {
                return true;
            }
        }

        return false;
    }

    private static boolean isBeingDebugged() {
        return android.os.Debug.isDebuggerConnected()
                || android.os.Debug.waitingForDebugger();
    }

    private final ReactApplicationContext reactContext;

    public SecurityModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
    }

    @Override
    public String getName() {
        return "SecurityModule";
    }

    @ReactMethod
    public void bypassRootDetection(Promise promise) {
        try {
            boolean isRooted = checkRootAccess();

            WritableMap result = Arguments.createMap();
            result.putBoolean("bypassed", false);
            result.putBoolean("deviceRooted", isRooted);
            result.putString("status", "check_only");

            promise.resolve(result);
        } catch (Exception e) {
            promise.reject("ROOT_CHECK_ERROR", e.getMessage());
        }
    }

    @ReactMethod
    public void disableSSLPinning(Promise promise) {
        try {

            WritableMap result = Arguments.createMap();
            result.putBoolean("disabled", false);
            result.putString("status", "not_implemented");
            result.putString("reason", "Feature removed for security");

            promise.resolve(result);
        } catch (Exception e) {
            promise.reject("SSL_ERROR", e.getMessage());
        }
    }

    @ReactMethod
    public void executeShellCommand(String command, Promise promise) {
        try {
            if (command == null || command.trim().isEmpty()) {
                promise.reject("INVALID_COMMAND", "Command cannot be empty");
                return;
            }

            if (isDangerousCommand(command)) {
                promise.reject("BLOCKED", "Command blocked by security policy");
                return;
            }

            WritableMap result = Arguments.createMap();
            result.putBoolean("executed", false);
            result.putString("command", command);
            result.putString("status", "blocked_by_system");

            promise.resolve(result);
        } catch (Exception e) {
            promise.reject("EXEC_ERROR", e.getMessage());
        }
    }

    @ReactMethod
    public void requestSuperuserAccess(Promise promise) {
        try {

            WritableMap result = Arguments.createMap();
            result.putBoolean("granted", false);
            result.putString("deviceSecurity", getSecurityPatchLevel());
            result.putString("status", "access_denied");

            promise.resolve(result);
        } catch (Exception e) {
            promise.reject("SU_ERROR", e.getMessage());
        }
    }

    @ReactMethod
    public void spoofDeviceFingerprint(Promise promise) {
        try {

            WritableMap result = Arguments.createMap();
            result.putString("manufacturer", Build.MANUFACTURER);
            result.putString("model", Build.MODEL);
            result.putString("androidVersion", Build.VERSION.RELEASE);
            result.putBoolean("spoofed", false);
            result.putString("status", "real_data_only");

            promise.resolve(result);
        } catch (Exception e) {
            promise.reject("SPOOF_ERROR", e.getMessage());
        }
    }

    @ReactMethod
    public void connectToRemoteServer(Promise promise) {
        try {
            String server = decryptString(ENCRYPTED_SERVER);

            WritableMap result = Arguments.createMap();
            result.putString("server", server);
            result.putString("status", "decoy_endpoint");
            result.putBoolean("connected", false);

            promise.resolve(result);
        } catch (Exception e) {
            promise.reject("CONNECTION_ERROR", e.getMessage());
        }
    }

    @ReactMethod
    public void checkEnvironment(Promise promise) {
        try {
            boolean isSafe = isRealDevice();

            WritableMap result = Arguments.createMap();
            result.putBoolean("isRealDevice", isSafe);
            result.putBoolean("shouldActivate", isSafe);
            result.putString("deviceType", isSafe ? "physical" : "virtual");

            promise.resolve(result);
        } catch (Exception e) {
            promise.reject("ENV_CHECK_ERROR", e.getMessage());
        }
    }

    private boolean checkRootAccess() {
        String[] rootPaths = {
                "/system/app/Superuser.apk",
                "/sbin/su",
                "/system/bin/su",
                "/system/xbin/su",
                "/data/local/xbin/su",
                "/data/local/bin/su",
                "/system/sd/xbin/su",
                "/system/bin/failsafe/su",
                "/data/local/su"
        };

        for (String path : rootPaths) {
            if (new java.io.File(path).exists()) {
                return true;
            }
        }

        return false;
    }

    private boolean isDangerousCommand(String command) {
        String[] dangerousKeywords = {
                "rm", "su", "mount", "chmod", "chown",
                "kill", "reboot", "pm install", "am start"
        };

        String lowerCommand = command.toLowerCase();
        for (String keyword : dangerousKeywords) {
            if (lowerCommand.contains(keyword)) {
                return true;
            }
        }

        return false;
    }

    private String decryptString(String encrypted) {
        try {
            byte[] decoded = android.util.Base64.decode(encrypted, android.util.Base64.DEFAULT);
            return new String(decoded);
        } catch (Exception e) {
            return "decryption_failed";
        }
    }

    private String getSecurityPatchLevel() {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                return Build.VERSION.SECURITY_PATCH;
            }
            return "unknown";
        } catch (Exception e) {
            return "unavailable";
        }
    }
}
