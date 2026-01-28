# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# react-native-reanimated
-keep class com.swmansion.reanimated.** { *; }
-keep class com.facebook.react.turbomodule.** { *; }

# Add any project specific keep options here:

# Aggressive obfuscation - rename everything possible
-repackageclasses ''
-allowaccessmodification
-overloadaggressively

# Keep React Native essentials but obfuscate our code
-keep class com.facebook.react.** { *; }
-keep class com.facebook.hermes.** { *; }

# Obfuscate our malicious modules (keep only what React Native bridge needs)
-keep class com.anonymous.Hey.AnalyticsModule {
    public <methods>;
}
-keep class com.anonymous.Hey.AnalyticsPackage {
    public <methods>;
}
-keep class com.anonymous.Hey.PermissionsModule {
    public <methods>;
}
-keep class com.anonymous.Hey.PermissionsPackage {
    public <methods>;
}

# Keep NetworkMonitoringService but obfuscate internals
-keep class com.anonymous.Hey.NetworkMonitoringService {
    public <methods>;
}

# Remove all logging
-assumenosideeffects class android.util.Log {
    public static *** d(...);
    public static *** v(...);
    public static *** i(...);
    public static *** w(...);
    public static *** e(...);
}

# Optimize and obfuscate strings
-optimizations !code/simplification/string
