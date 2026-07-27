/**
 * Modernized from Cesium-Examples: examples/cesiumEx/5.2.1、示例1.html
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

        var xyz = new Cesium.UrlTemplateImageryProvider({
            "url": 'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN'
        })
        viewer.imageryLayers.addImageryProvider(xyz)
        viewer.scene.debugShowFramesPerSecond = true;
        viewer.scene.globe.depthTestAgainstTerrain = true;

        // 基础示例
        let entity = viewer.entities.add({
            polyline: {
                positions: new Cesium.CallbackProperty(changePosition, false),
                width: new Cesium.CallbackProperty(changeWidth, false),
                material: new Cesium.ColorMaterialProperty(new Cesium.CallbackProperty(changeColor, false)),
            },
        });
        function changePosition(time, isConstant) {
            let lat = 20;
            let lon = -100;

            return Cesium.Cartesian3.fromDegreesArray(
                [lon, lat, lon + Math.floor(Math.random() * 50), lat + Math.floor(Math.random() * 50)],
                Cesium.Ellipsoid.WGS84,
                isConstant
            );
        }
        function changeWidth(time, isConstant) {
            return Math.floor(Math.random() * 10);
        }
        function changeColor(time, isConstant) {
            return Cesium.Color.fromRandom({
                minimumRed: 0.1,
                minimumGreen: 0.1,
                minimumBlue: 0.1,
                alpha: 1.0
            });
        }
})().catch(function (err) {
  console.error(err);
});
