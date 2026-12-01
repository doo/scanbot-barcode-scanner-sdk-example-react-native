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
        requiredAspectRatio: twoD ? { width: 1, height: 1 } : { width: 3, height: 1 },
      }}
      barcodeScannerConfiguration={barcodeScannerConfiguration}
      onBarcodeScannerResult={(result: BarcodeItem[]) => {
        console.log(result);
      }}
      contentContainerStyle={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 48,
      }}
    >
      <Button title={twoD ? 'Scan EAN-13' : 'Scan QR codes'} onPress={() => setTwoD(!twoD)} />
    </ScanbotBarcodeCameraView>
  );
}
