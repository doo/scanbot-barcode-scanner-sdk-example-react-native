import {
  BarcodeScannerScreenConfiguration,
  MultipleScanningMode,
} from 'react-native-scanbot-barcode-scanner-sdk';

// @Tag("Configuring RTU UI v2 accessibility snippet")
function accessibilityConfigSnippet() {
  const config = new BarcodeScannerScreenConfiguration();

  config.actionBar.flipCameraButton.title.visible = true;
  config.actionBar.torchButton.title.visible = true;
  config.actionBar.zoomButton.title.visible = true;
}
// @EndTag("Configuring RTU UI v2 accessibility snippet")

function accessibilityArOverlayOutline() {
  // @Tag("Configuring RTU UI v2 AR overlay outline mode")
  const config = new BarcodeScannerScreenConfiguration();

  const useCase = new MultipleScanningMode();
  useCase.arOverlay.visible = true;
  useCase.arOverlay.polygon.outlineMode = 'STROKE';

  config.useCase = useCase;
  // @EndTag("Configuring RTU UI v2 AR overlay outline mode")
}