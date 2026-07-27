/**
 * Modernized from Cesium-Examples: examples/cesiumEx/00.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 *
 */
'use strict';

(async function () {
// -----------------------重要---------------------
        // 截至2024，官方底图时长会加载不出来，导致底图卡顿，影像操作。
        // 所以需要绕过defaultAccessToken，避免勇官网底图。

        const viewer = new Cesium.Viewer('map', {
            // 添加这两行，就不会找烦人的defaultAccessToken了，也不会找在线底图了
            baseLayer: false,
            baseLayerPicker: false,
        });

        viewer.scene.primitives.add(new Cesium.DebugModelMatrixPrimitive({
            length: 16668666.8,
            width: 2
        }))

        // 自定义底图
        var imageryProvider = new Cesium.SingleTileImageryProvider({
             "url": "./word.jpg",
        })
        viewer.imageryLayers.addImageryProvider(imageryProvider)
})().catch(function (err) {
  console.error(err);
});
