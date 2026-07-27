/**
 * Modernized from Cesium-Examples: examples/cesiumEx/7.1.3、雷达扫描.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./CircleScanSystem.js
 */
'use strict';

(async function () {
Cesium.Ion.defaultAccessToken =
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJjOWM5N2FlYy0wNTIyLTRhZDAtYTM2Yi04ZGEzYzMzNTRjYmQiLCJpZCI6NTcwNzEsImlhdCI6MTYyMjAxMjY3MH0.IRCEryIGGPZeCGqJ8lpMESuZO9DTIlLnF-WS-w9YYzc";
        const viewer = new Cesium.Viewer("map", {
                   baseLayer: false,
            baseLayerPicker: false,
            
        });
          var xyz = new Cesium.UrlTemplateImageryProvider({
            "url": 'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN'
        })
        viewer.imageryLayers.addImageryProvider(xyz)
        viewer.scene.debugShowFramesPerSecond = true;
        viewer.scene.globe.depthTestAgainstTerrain = true;

        viewer.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(116.36485552299206, 39.99754814959118, 5000.0)
        });
        var circleScanSystem = new CircleScanSystem(viewer, {
            type: 'Circle',
            lon: '116.34485552299206',
            lat: '39.99754814959118'
        });
        var circleScanSystem1 = new CircleScanSystem(viewer, {
            type: 'Radar',
            lon: '116.37986552299206',
            lat: '39.99754814959118'
        });
        var circleScanSystem2 = new CircleScanSystem(viewer, {
            type: 'Radar',
            lon: '116.34485552299206',
            lat: '39.97954814959118'
        });
})().catch(function (err) {
  console.error(err);
});
