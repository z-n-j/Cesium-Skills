/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.1.12、高德、百度等并纠偏.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./cesium.map.min.js
 */
'use strict';

(async function () {
const viewer = new Cesium.Viewer("map", {
                        baseLayer: false,
            baseLayerPicker: false,
        });

        // 清除默认底图 
        //viewer.imageryLayers.remove(viewer.imageryLayers.get(0));

        // 用法
        // https://github.com/jiawanlong/cesium-map
        var options = {
            style: "elec", // style: img、elec、cva
            crs: "WGS84", // 使用84坐标系，默认为：GCJ02
        };
        viewer.imageryLayers.add(
            new Cesium.ImageryLayer(new Cesium.AMapImageryProvider(options))
        );
})().catch(function (err) {
  console.error(err);
});
