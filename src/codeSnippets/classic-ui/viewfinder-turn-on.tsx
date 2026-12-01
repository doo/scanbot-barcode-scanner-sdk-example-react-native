// @Tag("Turn on the viewfinder")
import React from 'react';
import { BarcodeItem, ScanbotBarcodeCameraView } from 'react-native-scanbot-barcode-scanner-sdk';

export default function BarcodeScanner() {
  return (
    <ScanbotBarcodeCameraView
      finderConfig={{
        // Turns on the viewfinder.
        viewFinderEnabled: true,
      }}
      onBarcodeScannerResult={(result: BarcodeItem[]) => {
        console.log(result);
      }}
    />
  );
}
// @EndTag("Turn on the viewfinder")
