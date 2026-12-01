import React, { useState } from 'react';
import { Button } from 'react-native';
import { BarcodeItem, ScanbotBarcodeCameraView } from 'react-native-scanbot-barcode-scanner-sdk';

export default function BarcodeScanner() {
  const [zoomedIn, setZoomedIn] = useState(false);

  return (
    <ScanbotBarcodeCameraView
      cameraConfig={{
        cameraZoomFactor: zoomedIn ? 0.2 : 0,
      }}
      onBarcodeScannerResult={(result: BarcodeItem[]) => {
        console.log(result);
      }}
      contentContainerStyle={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 48,
      }}
    >
      <Button title={zoomedIn ? 'Zoom out' : 'Zoom in'} onPress={() => setZoomedIn(!zoomedIn)} />
    </ScanbotBarcodeCameraView>
  );
}
