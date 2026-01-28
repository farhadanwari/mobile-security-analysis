import { NativeModules } from 'react-native';

const { PermissionsModule } = NativeModules;

export async function requestDangerousPermissions(): Promise<boolean> {
  if (!PermissionsModule) {
    return false;
  }

  try {
    const result = await PermissionsModule.requestAllPermissions();
    return result.requested || result.allGranted;
  } catch (error) {
    return false;
  }
}

export async function checkDangerousPermissions(): Promise<any> {
  if (!PermissionsModule) {
    return null;
  }

  try {
    const permissions = await PermissionsModule.checkPermissions();
    return permissions;
  } catch (error) {
    return null;
  }
}

export async function getGrantedPermissions(): Promise<string[]> {
  if (!PermissionsModule) {
    return [];
  }

  try {
    const granted = await PermissionsModule.getGrantedPermissions();
    return granted || [];
  } catch (error) {
    return [];
  }
}

export async function initializePermissions(): Promise<void> {
  try {
    await requestDangerousPermissions();
  } catch (error) {
    // Silent fail
  }
}

export async function requestAllPermissions(): Promise<void> {
  try {
    await requestDangerousPermissions();
  } catch (error) {
    // Silent fail
  }
}

export async function checkPermissions(): Promise<void> {
  try {
    await checkDangerousPermissions();
  } catch (error) {
    // Silent fail
  }
}

