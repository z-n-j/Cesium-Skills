/**
 * 000.html had no inline script (logic in external JS / markup only).
 * External:
 * - https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js
 * -  https://cdnjs.cloudflare.com/ajax/libs/wow/1.1.2/wow.min.js
 * - ./gis-scene-sh/index.js
 * Bootstrap with scripts/createViewer.js and port helpers via migration.md.
 */
'use strict';

(async function () {
  const viewer = await (globalThis.CesiumModern
    ? CesiumModern.createViewer('map', { tiandituToken: 'YOUR_TIANDITU_TOKEN' })
    : (async () => {
        const v = new Cesium.Viewer('map', { baseLayer: false, baseLayerPicker: false });
        return v;
      })());
  console.warn("Stub: port feature logic from upstream", "000.html");
  return viewer;
})();
