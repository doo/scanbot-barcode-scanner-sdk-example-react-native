import React, { useState } from 'react';
import { Button, Text, View } from 'react-native';
import { BarcodeItem, ScanbotBarcodeCameraView } from 'react-native-scanbot-barcode-scanner-sdk';

export default function BarcodeScanner() {
  const [scannedText, setScannedText] = useState<string>();

  return (
    <ScanbotBarcodeCameraView
      scanningEnabled={scannedText === undefined}
      onBarcodeScannerResult={(result: BarcodeItem[]) => {
        if (result.length > 0) {
          setScannedText(current => current ?? result[0].text);
        }
      }}
      contentContainerStyle={{ justifyContent: 'flex-end' }}
    >
      {scannedText !== undefined && (
        <View style={{ backgroundColor: 'white', padding: 24, gap: 12 }}>
          <Text>Scanned: {scannedText}</Text>
          <Button title="Scan next" onPress={() => setScannedText(undefined)} />
        </View>
      )}
    </ScanbotBarcodeCameraView>
  );
}
