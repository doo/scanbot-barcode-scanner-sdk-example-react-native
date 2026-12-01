// @Tag("Place the camera view in a layout")
import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { BarcodeItem, ScanbotBarcodeCameraView } from 'react-native-scanbot-barcode-scanner-sdk';

export default function BarcodeScanner() {
  const [lastBarcode, setLastBarcode] = useState('Nothing scanned yet');

  return (
    <View style={{ flex: 1, padding: 16, gap: 16 }}>
      <Text>Scan the code on the package</Text>
      <ScanbotBarcodeCameraView
        // The component sets flex: 1. flex: 0 lets the height apply.
        style={{ flex: 0, height: 260 }}
        onBarcodeScannerResult={(result: BarcodeItem[]) => {
          if (result.length > 0) {
            setLastBarcode(result[0].text);
          }
        }}
      />
      <Text>{lastBarcode}</Text>
    </View>
  );
}
// @EndTag("Place the camera view in a layout")
