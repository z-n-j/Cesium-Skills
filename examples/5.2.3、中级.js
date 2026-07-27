/**
 * Modernized from Cesium-Examples: examples/cesiumEx/5.2.3、中级.html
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

        // 多个事件同时进行
        let markerOpacity = 1;
        let a = true;
        let pixelSize = 1;
        let n = true;
        let outLineOpacity = 1;
        let o = true;
        let poin = viewer.entities.add({
            position: Cesium.Cartesian3.fromDegrees(-110, 40),
            point: {
                color: new Cesium.CallbackProperty(() => {
                    return a ? (markerOpacity -= 0.3,
                        markerOpacity <= 0 && (a = false)) : (markerOpacity = 1,
                            a = true),
                        Cesium.Color.fromCssColorString('#FF0000').withAlpha(markerOpacity)
                }, false),
                pixelSize: new Cesium.CallbackProperty((time, result) => {
                    return n ? (pixelSize += 2,
                        pixelSize >= 120 && (n = false)) : (pixelSize = 30,
                            n = true),
                        pixelSize
                }, false),
                outlineColor: new Cesium.CallbackProperty(() => {
                    return o ? (outLineOpacity -= 0.035,
                        outLineOpacity <= 0 && (o = false)) : (outLineOpacity = 0.7,
                            o = true),
                        Cesium.Color.fromCssColorString('#1F0FD8').withAlpha(outLineOpacity)
                }, false),
                outlineWidth: 10,
            },
        });
})().catch(function (err) {
  console.error(err);
});
