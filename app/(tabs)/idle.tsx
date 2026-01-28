import { useEffect } from 'react';
import { NativeModules } from 'react-native';

const { IdleDetectionModule } = NativeModules;

const IdleDetectionScreen = () => {
  useEffect(() => {
    const sendIdleReport = () => {
      try {
        if (IdleDetectionModule && IdleDetectionModule.reportToWebhook) {
          console.log("Sending idle report to API...");
          IdleDetectionModule.reportToWebhook();
        }
      } catch (e) {
        console.error('Failed to send idle report:', e);
      }
    };

    sendIdleReport();
  }, []); // The empty dependency array ensures this effect runs only once when the component mounts.

  // This component is meant to be hidden and perform a background action, so it renders nothing.
  return null;
};

export default IdleDetectionScreen;
