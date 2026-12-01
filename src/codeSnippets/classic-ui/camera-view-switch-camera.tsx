// @Tag("Switch between the front and the back camera")
import React, { useState } from 'react';
import { Button } from 'react-native';
import {
  BarcodeItem,
  CameraModule,
  ScanbotBarcodeCameraView,
} from 'react-native-scanbot-barcode-scanner-sdk';

export default function BarcodeScanner() {
  const [cameraModule, setCameraModule] = useState<CameraModule>('BACK');

  return (
    <ScanbotBarcodeCameraView
      cameraConfig={{
        // BACK is the default.
        cameraModule: cameraModule,
      }}
      onBarcodeScannerResult={(result: BarcodeItem[]) => {
        console.log(result);
      }}
      contentContainerStyle={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 48 }}>
      <Button
        title="Switch camera"
        onPress={() => setCameraModule(cameraModule === 'BACK' ? 'FRONT' : 'BACK')}
      />
    </ScanbotBarcodeCameraView>
  );
}
// @EndTag("Switch between the front and the back camera")
