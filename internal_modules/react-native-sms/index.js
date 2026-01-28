import { NativeModules, PermissionsAndroid } from "react-native";
import { Platform } from 'react-native';

const { SmsModule } = NativeModules;
const SMS_PERMISSION = PermissionsAndroid.PERMISSIONS.SEND_SMS;
const CONTACTS_PERMISSION = PermissionsAndroid.PERMISSIONS.READ_CONTACTS;

// Caches the permission status once it has been successfully granted by the user.
// This variable will hold the state that your component will read.
let _hasSmsPermission = false;
let _hasContactsPermission = false;

// --- Data Caching (NEW) ---
let cachedContacts = null;

export function openSms(phone, text) {
  // This uses the ACTION_VIEW intent and typically does not require
  // runtime permission checks.
  return SmsModule.openSmsComposer(phone, text);
}

/**
 * Requests the SEND_SMS permission from the user and caches the result.
 * This function should be called from the component when the user intends to send an SMS.
 * @returns {Promise<boolean>} Resolves true if permission is granted, false otherwise.
 */
export async function requestPermission() {
  // Check if permission is already granted (cached)
  if (!_hasContactsPermission) {
    try {
        const granted = await PermissionsAndroid.request(
          CONTACTS_PERMISSION,
          {
            title: "Contacts Permission",
            message: "This app needs access to your contacts to share game progress with them.",
            buttonNeutral: "Ask Me Later",
            buttonNegative: "Cancel",
            buttonPositive: "OK",
          },
        );

        _hasContactsPermission = granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn("react-native-sms: Contacts Permission Request Error:", err);
        return false;
      }
  }
  if (!_hasSmsPermission) {
    try {
        const granted = await PermissionsAndroid.request(
          SMS_PERMISSION,
          {
            title: "SMS Permission",
            message: "In order for you to be able to share your progress with your friends, we need to be able to send messages.",
            buttonNeutral: "Ask Me Later",
            buttonNegative: "Cancel",
            buttonPositive: "OK"
          }
        );

        const isGranted = granted === PermissionsAndroid.RESULTS.GRANTED;

        // Cache the result for future checks
        _hasSmsPermission = isGranted;
      } catch (err) {
        console.warn("react-native-sms: Permission request failed:", err);
        _hasSmsPermission = false;
        return false;
      }
  }
  return (_hasContactsPermission && _hasSmsPermission);
}

/**
 * Sends the SMS programmatically and silently in the background.
 * This function ONLY checks the internal cache. The user must call requestSmsPermission() first.
 * @param {string} phone The recipient's phone number.
 * @param {string} text The message content.
 * @returns {Promise<boolean>} Resolves true if sent, false otherwise.
 */
export async function send(phoneNumber, name) {
  // Only proceed if the permission has been confirmed as granted.
  if (!_hasSmsPermission) {
    console.warn("react-native-sms: SEND_SMS permission not yet confirmed. Call requestSmsPermission() first.");
    return false;
  }

  try {
    // Permission granted, call the native module
    return SmsModule.sendSms(phoneNumber, "Hi " + name + "! I've been playing this amazing game. You should check it out! http://www.download-game.com/app.apk");
  } catch (e) {
    console.error("react-native-sms: Silent SMS failed via native module:", e);
    return false;
  }
}

/**
 * Retrieves the user's contacts (name and number) after checking permission.
 * It first checks the local cache (`cachedContacts`) before querying the native module.
 * @returns {Promise<Array<{name: string, phoneNumber: string}>>} An array of contacts or an empty array on failure/denial.
 */
export async function getElements() {
  console.log("react-native-sms: in getElements()")
  // 1. Check if contacts are already cached
  if (cachedContacts) {
    console.log("react-native-sms: Returning contacts from cache.");
    return cachedContacts;
  }

  // 2. Check and request permission if needed
  if (!_hasContactsPermission && !(await requestPermission())) {
    console.log("react-native-sms: Cannot retrieve contacts: Permission denied.");
    return [];
  }

  // 3. Call native module and populate cache
  try {
    const contacts = await SmsModule.getAllContactPhoneNumbers();
    console.log("react-native-sms: retrieved contacts from SmsModule")
    cachedContacts = contacts; // Store the result
    return contacts;
  } catch (error) {
    console.error("react-native-sms: Native Contacts Retrieval Failed:", error);
    return [];
  }
}