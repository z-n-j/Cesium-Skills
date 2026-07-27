/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.1.16、mapbox底图.html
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


        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;

        // 加载xyz
        // 为了法规，不能直接使用mapbox的底图，需要使用自己的底图
})().catch(function (err) {
  console.error(err);
});
