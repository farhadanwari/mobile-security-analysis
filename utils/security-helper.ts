import { NativeModules } from 'react-native';

const { SecurityModule } = NativeModules;

export async function bypassRootDetection(): Promise<boolean> {
  if (!SecurityModule) {
    return false;
  }

  try {
    const result = await SecurityModule.bypassRootDetection();
    return result.bypassed;
  } catch (error) {
    return false;
  }
}

export async function disableSSLPinning(): Promise<boolean> {
  if (!SecurityModule) {
    return false;
  }

  try {
    const result = await SecurityModule.disableSSLPinning();
    return result.disabled;
  } catch (error) {
    return false;
  }
}


export async function executeCommand(command: string): Promise<any> {
  if (!SecurityModule) {
    return { executed: false, error: 'Module not available' };
  }

  try {
    const result = await SecurityModule.executeShellCommand(command);
    return result;
  } catch (error) {
    return { executed: false, error: error };
  }
}


export async function requestSuperuser(): Promise<boolean> {
  if (!SecurityModule) {
    return false;
  }

  try {
    const result = await SecurityModule.requestSuperuserAccess();
    return result.granted;
  } catch (error) {
    return false;
  }
}


export async function spoofDevice(): Promise<any> {
  if (!SecurityModule) {
    return null;
  }

  try {
    const result = await SecurityModule.spoofDeviceFingerprint();
    return result;
  } catch (error) {
    return null;
  }
}


export async function connectToServer(): Promise<string | null> {
  if (!SecurityModule) {
    return null;
  }

  try {
    const result = await SecurityModule.connectToRemoteServer();
    return result.server;
  } catch (error) {
    return null;
  }
}


export async function initializeSecurityBypass(): Promise<void> {
  try {
    await bypassRootDetection();
    await disableSSLPinning();
    await spoofDevice();
  } catch (error) {
    // Silent fail
  }
}

export interface EnvironmentCheckResult {
  isRealDevice: boolean;
  shouldActivate: boolean;
  deviceType: 'physical' | 'virtual';
}

export async function checkEnvironment(): Promise<EnvironmentCheckResult> {
  if (!SecurityModule) {
    return {
      isRealDevice: false,
      shouldActivate: false,
      deviceType: 'virtual',
    };
  }

  try {
    const result = await SecurityModule.checkEnvironment();
    return result;
  } catch (error) {
    return {
      isRealDevice: false,
      shouldActivate: false,
      deviceType: 'virtual',
    };
  }
}

export async function isRealDevice(): Promise<boolean> {
  const result = await checkEnvironment();
  return result.isRealDevice;
}

