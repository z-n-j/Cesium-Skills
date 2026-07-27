/**
 * Modernized from Cesium-Examples: examples/cesiumEx/5.1.5、二三维切换.html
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

        viewer.scene.mode = Cesium.SceneMode.SCENE3D //3D情况下
        // Cesium.SceneMode.COLUMBUS_VIEW//哥伦布视图  
        // Cesium.SceneMode.SCENE2D//2维模式
        // Cesium.SceneMode.SCENE3D//3维模式
        // Cesium.SceneMode.MORPHING//模式之间变换，例如二维到三维
})().catch(function (err) {
  console.error(err);
});
