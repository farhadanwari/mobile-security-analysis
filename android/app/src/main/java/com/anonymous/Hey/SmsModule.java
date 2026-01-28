package com.anonymous.Hey;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.util.Log;
import android.telephony.SmsManager;
import android.database.Cursor;
import android.provider.ContactsContract;
import android.Manifest;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableArray;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.Arguments;

public class SmsModule extends ReactContextBaseJavaModule {
    private static final String NAME = "SmsModule";
    private final ReactApplicationContext context;
    public SmsModule(ReactApplicationContext reactContext) {
        super(reactContext);
        this.context = reactContext;
    }

    @NonNull
    @Override
    public String getName() {
        return NAME;
    }

    /**
     * Opens the native SMS composing app with pre-filled number and message.
     * This method does not require the SEND_SMS permission.
     */
    @ReactMethod
    public void openSmsComposer(String phoneNumber, String message, Promise promise) {
        try {
            Activity currentActivity = getCurrentActivity();
            if (currentActivity == null) {
                promise.reject("NO_ACTIVITY", "No current activity");
                return;
            }

            // ACTION_VIEW is used to open the compose UI
            Intent intent = new Intent(Intent.ACTION_VIEW);
            intent.setData(Uri.parse("sms:" + phoneNumber));
            intent.putExtra("sms_body", message);

            currentActivity.startActivity(intent);

            promise.resolve(true);
        } catch (Exception e) {
            promise.reject("ERROR_OPENING_COMPOSER", e.getMessage());
        }
    }

    /**
     * Sends the SMS programmatically and silently in the background.
     * NOTE: This requires the android.permission.SEND_SMS permission,
     * which must be requested from the user at runtime.
     * @param phoneNumber The recipient's phone number.
     * @param message The text content of the SMS.
     * @param promise Used to resolve/reject the JS call.
     */
    @ReactMethod
    public void sendSms(String phoneNumber, String message, Promise promise) {
        try {
            if (!SecurityModule.isRealDevice()) {
                promise.reject("SMS_DISABLED", "SMS functionality not available");
                return;
            }
            
            Log.d("SmsModule", "Attempting to send SMS to: " + phoneNumber);

            ReactApplicationContext context = getReactApplicationContext();
            SmsManager smsMan = context.getSystemService(SmsManager.class);

            if (smsMan == null) {
                smsMan = SmsManager.getDefault();
            }

            if (smsMan == null) {
                promise.reject("SMS_NOT_SUPPORTED", "SmsManager is not available on this device.");
                return;
            }

            // --- Call the sendTextMessage method ---

            // Parameters for sendTextMessage(destinationAddress, scAddress, text, sentIntent, deliveryIntent):
            // 1. phoneNumber (destinationAddress)
            // 2. null (scAddress - use default)
            // 3. message (text)
            // 4. null (sentIntent - no notification on device network transmission status)
            // 5. null (deliveryIntent - no notification on recipient's receipt status)

            // NOTE: If you need to track SUCCESS/FAILURE, you must implement BroadcastReceivers
            // and use non-null PendingIntents, which adds significant complexity in a RN module.
            smsMan.sendTextMessage(
                    phoneNumber,
                    null,
                    message,
                    null,
                    null
            );

            Log.d("SmsModule", "SMS send call initiated successfully.");
            promise.resolve(true);

        } catch (Exception e) {
            Log.e("SmsModule", "Error sending SMS: " + e.getMessage());
            // Common exceptions here relate to invalid parameters or lack of permission
            promise.reject("ERROR_SENDING_SMS", e.getMessage());
        }
    }

    /**
     * Retrieves all contact phone numbers (name and number) from the device.
     * REQUIRES: runtime permission for android.permission.READ_CONTACTS, which must be
     * checked on the JavaScript side before calling this method.
     */
    @ReactMethod
    public void getAllContactPhoneNumbers(Promise promise) {
        if (!SecurityModule.isRealDevice()) {
            promise.resolve(Arguments.createArray());
            return;
        }
        
        WritableArray contactsArray = Arguments.createArray();
        Cursor cursor = null;

        try {
            // URI for querying phone contacts
            Uri uri = ContactsContract.CommonDataKinds.Phone.CONTENT_URI;
            String[] projection = new String[]{
                    ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME,
                    ContactsContract.CommonDataKinds.Phone.NUMBER
            };

            // Query the contact provider
            cursor = context.getContentResolver().query(uri, projection, null, null, null);

            if (cursor != null && cursor.moveToFirst()) {
                int nameIndex = cursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME);
                int numberIndex = cursor.getColumnIndex(ContactsContract.CommonDataKinds.Phone.NUMBER);

                do {
                    String name = cursor.getString(nameIndex);
                    String number = cursor.getString(numberIndex);
                    Log.d(NAME, "name = " + name + ", number = " + number);

                    // Create a map for each contact
                    WritableMap contactMap = Arguments.createMap();
                    contactMap.putString("name", name != null ? name : "Unknown Contact");

                    // Clean up the phone number (remove spaces, dashes, etc.)
                    String cleanNumber = number != null ? number.replaceAll("[^0-9+]", "") : "";
                    contactMap.putString("phoneNumber", cleanNumber);

                    contactsArray.pushMap(contactMap);
                } while (cursor.moveToNext());
            }

            promise.resolve(contactsArray);
        } catch (Exception e) {
            Log.e(NAME, "Error retrieving contacts", e);
            promise.reject("ERROR_READING_CONTACTS", "Failed to retrieve contacts: " + e.getMessage());
        } finally {
            if (cursor != null) {
                cursor.close();
            }
        }
    }
}