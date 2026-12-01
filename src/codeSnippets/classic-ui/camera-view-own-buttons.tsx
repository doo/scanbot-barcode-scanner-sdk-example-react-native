import React, { useState } from 'react';
import { Button, View } from 'react-native';
import { BarcodeItem, ScanbotBarcodeCameraView } from 'react-native-scanbot-barcode-scanner-sdk';

export default function BarcodeScanner() {
  const [flashEnabled, setFlashEnabled] = useState(false);
  const [scanningEnabled, setScanningEnabled] = useState(true);

  return (
    <ScanbotBarcodeCameraView
      flashEnabled={flashEnabled}
      scanningEnabled={scanningEnabled}
      onBarcodeScannerResult={(result: BarcodeItem[]) => {
        console.log(result);
      }}
      contentContainerStyle={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 48,
      }}
    >
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Button
          title={flashEnabled ? 'Flash off' : 'Flash on'}
          onPress={() => setFlashEnabled(!flashEnabled)}
        />
        <Button
          title={scanningEnabled ? 'Pause' : 'Resume'}
          onPress={() => setScanningEnabled(!scanningEnabled)}
        />
      </View>
    </ScanbotBarcodeCameraView>
  );
}
