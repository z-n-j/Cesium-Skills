/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.1.3、tms服务.html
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

        viewer.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(110, 35, 10000000),
        });

        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;

        // 加载tms
        // var tms = new Cesium.TileMapServiceImageryProvider({
        //     "credit": "tms",
        //     "url": 'http://localhost/南海专题图/海上设施/'
        // })
        // viewer.imageryLayers.addImageryProvider(tms)

        var xyz = new Cesium.UrlTemplateImageryProvider({
            "credit": "riv_m",
            "url": 'http://39.107.182.155:9000/tserver/wmts.ashx?r={y}&c={x}&l={z}&t=riv_m'
        })
        viewer.imageryLayers.addImageryProvider(xyz)
})().catch(function (err) {
  console.error(err);
});
