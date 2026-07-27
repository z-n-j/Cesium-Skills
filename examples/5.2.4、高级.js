/**
 * Modernized from Cesium-Examples: examples/cesiumEx/5.2.4、高级.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 *
 */
'use strict';

(async function () {
const viewer = new Cesium.Viewer('map', {
            baseLayer: false,
            baseLayerPicker: false,
        });
        var imageryProvider = new Cesium.SingleTileImageryProvider({
            "url": "./world_b.jpg",
            id: '1'
        })
        viewer.imageryLayers.addImageryProvider(imageryProvider)
})().catch(function (err) {
  console.error(err);
});
