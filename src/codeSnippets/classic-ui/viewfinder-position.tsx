// @Tag("Keep the viewfinder away from the bottom edge")
import React from 'react';
import { BarcodeItem, ScanbotBarcodeCameraView } from 'react-native-scanbot-barcode-scanner-sdk';

export default function BarcodeScanner() {
  return (
    <ScanbotBarcodeCameraView
      finderConfig={{
        viewFinderEnabled: true,
        // The viewfinder keeps at least 300 of space from the bottom edge.
        finderInset: { left: 24, top: 48, right: 24, bottom: 300 },
      }}
      onBarcodeScannerResult={(result: BarcodeItem[]) => {
        console.log(result);
      }}
    />
  );
}
// @EndTag("Keep the viewfinder away from the bottom edge")
