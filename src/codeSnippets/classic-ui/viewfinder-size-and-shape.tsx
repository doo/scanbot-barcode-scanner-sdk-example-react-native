// @Tag("Change the shape and the insets of the viewfinder")
import React from 'react';
import { BarcodeItem, ScanbotBarcodeCameraView } from 'react-native-scanbot-barcode-scanner-sdk';

export default function BarcodeScanner() {
  return (
    <ScanbotBarcodeCameraView
      finderConfig={{
        viewFinderEnabled: true,
        // Width to height. A ratio of 3:1 suits 1D barcodes.
        requiredAspectRatio: { width: 3, height: 1 },
        // Minimum distance between the viewfinder and each edge of the camera view.
        finderInset: { left: 24, top: 24, right: 24, bottom: 24 },
      }}
      onBarcodeScannerResult={(result: BarcodeItem[]) => {
        console.log(result);
      }}
    />
  );
}
// @EndTag("Change the shape and the insets of the viewfinder")
