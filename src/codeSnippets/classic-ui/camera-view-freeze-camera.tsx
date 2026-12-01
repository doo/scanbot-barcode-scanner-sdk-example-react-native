// @Tag("Freeze the camera image")
import React, { useRef, useState } from 'react';
import { Button } from 'react-native';
import {
  BarcodeItem,
  ScanbotBarcodeCameraView,
  ScanbotBarcodeCameraViewHandle,
} from 'react-native-scanbot-barcode-scanner-sdk';

export default function BarcodeScanner() {
  const cameraViewRef = useRef<ScanbotBarcodeCameraViewHandle>(null);
  const [frozen, setFrozen] = useState(false);

  const toggleFreeze = () => {
    if (frozen) {
      cameraViewRef.current?.unfreezeCamera();
    } else {
      cameraViewRef.current?.freezeCamera();
    }
    setFrozen(!frozen);
  };

  return (
    <ScanbotBarcodeCameraView
      ref={cameraViewRef}
      onBarcodeScannerResult={(result: BarcodeItem[]) => {
        console.log(result);
      }}
      contentContainerStyle={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 48 }}>
      <Button title={frozen ? 'Unfreeze' : 'Freeze'} onPress={toggleFreeze} />
    </ScanbotBarcodeCameraView>
  );
}
// @EndTag("Freeze the camera image")
