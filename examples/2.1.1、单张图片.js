/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.1.1、单张图片.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 *
 */
'use strict';

(async function () {
const viewer = new Cesium.Viewer('map', {
            // 添加这两行，就不会找烦人的defaultAccessToken了
            baseLayer: false,
            baseLayerPicker: false,
        });

        // 加载单张图片
        var imageryProvider = new Cesium.SingleTileImageryProvider({
            "url": "./world_b.jpg",
            id: '1'
        })
        viewer.imageryLayers.addImageryProvider(imageryProvider)
})().catch(function (err) {
  console.error(err);
});
