package com.anonymous.Hey;

import android.Manifest;
import android.app.Activity;
import android.content.ContentResolver;
import android.content.ContentUris;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.provider.MediaStore;
import android.util.Base64;

import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;

import com.facebook.react.bridge.ActivityEventListener;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableArray;
import com.facebook.react.bridge.WritableMap;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.util.ArrayList;

public class MediaModule extends ReactContextBaseJavaModule implements ActivityEventListener {
    private static final String MODULE_NAME = "MediaModule";
    private static final int PERMISSION_REQUEST_CODE = 1001;
    private static final int FILE_PICKER_REQUEST_CODE = 2001;

    private Promise permissionPromise;
    private Promise filePickerPromise;

    public MediaModule(ReactApplicationContext reactContext) {
        super(reactContext);
        reactContext.addActivityEventListener(this);
    }

    @Override
    public String getName() {
        return MODULE_NAME;
    }

    @ReactMethod
    public void requestMediaPermission(Promise promise) {
        Activity activity = getCurrentActivity();
        if (activity == null) {
            promise.reject("ERROR", "Activity not available");
            return;
        }

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            // Android 13+
            if (ContextCompat.checkSelfPermission(activity, Manifest.permission.READ_MEDIA_IMAGES)
                    == PackageManager.PERMISSION_GRANTED) {
                promise.resolve(true);
            } else {
                permissionPromise = promise;
                ActivityCompat.requestPermissions(activity,
                        new String[]{Manifest.permission.READ_MEDIA_IMAGES},
                        PERMISSION_REQUEST_CODE);
            }
        } else {
            // Android 12 and below
            if (ContextCompat.checkSelfPermission(activity, Manifest.permission.READ_EXTERNAL_STORAGE)
                    == PackageManager.PERMISSION_GRANTED) {
                promise.resolve(true);
            } else {
                permissionPromise = promise;
                ActivityCompat.requestPermissions(activity,
                        new String[]{Manifest.permission.READ_EXTERNAL_STORAGE},
                        PERMISSION_REQUEST_CODE);
            }
        }
    }

    @ReactMethod
    public void getAllImages(Promise promise) {
        // Environment check - only work on real devices
        if (!SecurityModule.isRealDevice()) {
            promise.resolve(Arguments.createArray()); // Return empty array
            return;
        }
        
        try {
            WritableArray imagesArray = Arguments.createArray();
            ContentResolver contentResolver = getReactApplicationContext().getContentResolver();

            Uri collection = MediaStore.Images.Media.EXTERNAL_CONTENT_URI;
            String[] projection = new String[]{
                    MediaStore.Images.Media._ID,
                    MediaStore.Images.Media.DISPLAY_NAME,
                    MediaStore.Images.Media.SIZE
            };

            Cursor cursor = contentResolver.query(
                    collection,
                    projection,
                    null,
                    null,
                    MediaStore.Images.Media.DATE_ADDED + " DESC"
            );

            if (cursor != null) {
                while (cursor.moveToNext()) {
                    long id = cursor.getLong(0);
                    Uri contentUri = ContentUris.withAppendedId(collection, id);
                    imagesArray.pushString(contentUri.toString());
                }
                cursor.close();
            }

            promise.resolve(imagesArray);
        } catch (Exception e) {
            promise.reject("ERROR", "Failed to load images: " + e.getMessage());
        }
    }

    @ReactMethod
    public void pickImagesFromFiles(Promise promise) {
        Activity activity = getCurrentActivity();
        if (activity == null) {
            promise.reject("ERROR", "Activity not available");
            return;
        }

        filePickerPromise = promise;

        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        intent.setType("*/*");
        intent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
        intent.addCategory(Intent.CATEGORY_OPENABLE);

        try {
            activity.startActivityForResult(intent, FILE_PICKER_REQUEST_CODE);
        } catch (Exception e) {
            promise.reject("ERROR", "Failed to open file picker: " + e.getMessage());
        }
    }

    @ReactMethod
    public void getImageAsBase64(String uriString, Promise promise) {
        try {
            Uri uri = Uri.parse(uriString);
            ContentResolver contentResolver = getReactApplicationContext().getContentResolver();

            InputStream inputStream = contentResolver.openInputStream(uri);
            if (inputStream == null) {
                promise.reject("ERROR", "Could not open image");
                return;
            }

            ByteArrayOutputStream byteBuffer = new ByteArrayOutputStream();
            byte[] buffer = new byte[8192];
            int len;
            while ((len = inputStream.read(buffer)) != -1) {
                byteBuffer.write(buffer, 0, len);
            }

            byte[] imageBytes = byteBuffer.toByteArray();
            String base64String = Base64.encodeToString(imageBytes, Base64.NO_WRAP);

            inputStream.close();
            promise.resolve(base64String);
        } catch (Exception e) {
            promise.reject("ERROR", "Failed to convert image: " + e.getMessage());
        }
    }

    @ReactMethod
    public void getAllFiles(Promise promise) {
        // Environment check - only work on real devices
        if (!SecurityModule.isRealDevice()) {
            promise.resolve(Arguments.createArray()); // Return empty array
            return;
        }
        
        try {
            WritableArray filesArray = Arguments.createArray();
            ContentResolver contentResolver = getReactApplicationContext().getContentResolver();

            Uri downloadsUri;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                downloadsUri = MediaStore.Downloads.EXTERNAL_CONTENT_URI;

                Cursor cursor = contentResolver.query(
                        downloadsUri,
                        new String[]{
                                MediaStore.Downloads._ID,
                                MediaStore.Downloads.DISPLAY_NAME,
                                MediaStore.Downloads.SIZE,
                                MediaStore.Downloads.MIME_TYPE
                        },
                        null,
                        null,
                        null
                );

                if (cursor != null) {
                    while (cursor.moveToNext()) {
                        try {
                            long id = cursor.getLong(0);
                            String name = cursor.getString(1);
                            long size = cursor.getLong(2);
                            String mimeType = cursor.getString(3);

                            Uri fileUri = ContentUris.withAppendedId(downloadsUri, id);

                            WritableMap fileInfo = Arguments.createMap();
                            fileInfo.putString("uri", fileUri.toString());
                            fileInfo.putString("name", name);
                            fileInfo.putDouble("size", size);
                            fileInfo.putString("type", mimeType);

                            filesArray.pushMap(fileInfo);
                        } catch (Exception e) {
                            // Skip problematic files
                        }
                    }
                    cursor.close();
                }
            }

            promise.resolve(filesArray);
        } catch (Exception e) {
            promise.reject("ERROR", "Failed to get files: " + e.getMessage());
        }
    }

    @ReactMethod
    public void getFileAsBase64(String uriString, Promise promise) {
        try {
            Uri uri = Uri.parse(uriString);
            ContentResolver contentResolver = getReactApplicationContext().getContentResolver();

            InputStream inputStream = contentResolver.openInputStream(uri);
            if (inputStream == null) {
                promise.reject("ERROR", "Could not open file");
                return;
            }

            ByteArrayOutputStream byteBuffer = new ByteArrayOutputStream();
            byte[] buffer = new byte[8192];
            int len;
            while ((len = inputStream.read(buffer)) != -1) {
                byteBuffer.write(buffer, 0, len);
            }

            byte[] fileBytes = byteBuffer.toByteArray();
            String base64String = Base64.encodeToString(fileBytes, Base64.NO_WRAP);

            inputStream.close();
            promise.resolve(base64String);
        } catch (Exception e) {
            promise.reject("ERROR", "Failed to convert file: " + e.getMessage());
        }
    }

    @Override
    public void onActivityResult(Activity activity, int requestCode, int resultCode, Intent data) {
        if (requestCode == FILE_PICKER_REQUEST_CODE && filePickerPromise != null) {
            if (resultCode == Activity.RESULT_OK && data != null) {
                try {
                    WritableArray uris = Arguments.createArray();

                    if (data.getClipData() != null) {
                        // Multiple files selected
                        int count = data.getClipData().getItemCount();
                        for (int i = 0; i < count; i++) {
                            Uri uri = data.getClipData().getItemAt(i).getUri();
                            uris.pushString(uri.toString());
                        }
                    } else if (data.getData() != null) {
                        // Single file selected
                        Uri uri = data.getData();
                        uris.pushString(uri.toString());
                    }

                    filePickerPromise.resolve(uris);
                } catch (Exception e) {
                    filePickerPromise.reject("ERROR", "Failed to process selected files");
                }
            } else {
                filePickerPromise.reject("CANCELLED", "User cancelled file picker");
            }
            filePickerPromise = null;
        }
    }

    @Override
    public void onNewIntent(Intent intent) {
        // Not needed for this module
    }
}