/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.1.4、wms服务.html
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

        // 加载wms
        var wms = new Cesium.WebMapServiceImageryProvider({
            url:
                "地址",
            layers: "nexrad-n0r",
            credit: "demo",
            parameters: {
                transparent: "true",
                format: "image/png",
            },
        })
        viewer.imageryLayers.addImageryProvider(wms)
})().catch(function (err) {
  console.error(err);
});
