// @Tag("Change the colors of the viewfinder")
import React from 'react';
import { BarcodeItem, ScanbotBarcodeCameraView } from 'react-native-scanbot-barcode-scanner-sdk';

export default function BarcodeScanner() {
  return (
    <ScanbotBarcodeCameraView
      finderConfig={{
        viewFinderEnabled: true,
        // Area around the viewfinder. The last two digits set the transparency.
        overlayColor: '#1A237E99',
        // Outline of the viewfinder.
        finderLineColor: '#FFC107',
        finderLineWidth: 4,
      }}
      onBarcodeScannerResult={(result: BarcodeItem[]) => {
        console.log(result);
      }}
    />
  );
}
// @EndTag("Change the colors of the viewfinder")
