// @Tag("Switch the viewfinder and the barcode formats")
import React, { useMemo, useState } from 'react';
import { Button } from 'react-native';
import {
  BarcodeFormatCommonConfiguration,
  BarcodeItem,
  BarcodeScannerConfiguration,
  ScanbotBarcodeCameraView,
} from 'react-native-scanbot-barcode-scanner-sdk';

export default function BarcodeScanner() {
  const [twoD, setTwoD] = useState(false);
  // Creates a new configuration only when the barcode type changes.
  const barcodeScannerConfiguration = useMemo(
    () =>
      new BarcodeScannerConfiguration({
        barcodeFormatConfigurations: [
          new BarcodeFormatCommonConfiguration({
            formats: twoD ? ['QR_CODE'] : ['EAN_13'],
          }),
        ],
      }),
    [twoD],
  );

  return (
    <ScanbotBarcodeCameraView
      finderConfig={{
        viewFinderEnabled: true,
        // Square for QR codes, wide and flat for EAN-13 barcodes.
        requiredAspectRatio: twoD ? { width: 1, height: 1 } : { width: 3, height: 1 },
      }}
      barcodeScannerConfiguration={barcodeScannerConfiguration}
      onBarcodeScannerResult={(result: BarcodeItem[]) => {
        console.log(result);
      }}
      contentContainerStyle={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 48 }}>
      <Button title={twoD ? 'Scan EAN-13' : 'Scan QR codes'} onPress={() => setTwoD(!twoD)} />
    </ScanbotBarcodeCameraView>
  );
}
// @EndTag("Switch the viewfinder and the barcode formats")
