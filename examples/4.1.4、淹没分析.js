/**
 * Modernized from Cesium-Examples: examples/cesiumEx/4.1.4、淹没分析.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./util.js
 *   - ./SubmergenceAnalysis.js
 */
'use strict';

(async function () {
let aaa
        const viewer = new Cesium.Viewer('map', {
            baseLayer: false,
            baseLayerPicker: false,
        });

        var xyz = new Cesium.UrlTemplateImageryProvider({
            "url": 'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN'
        })
        viewer.imageryLayers.addImageryProvider(xyz)
        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;
        // 加载默认地形
          viewer.terrainProvider = await Cesium.CesiumTerrainProvider.fromUrl('//data.mars3d.cn/terrain');
        // 深度监测
        viewer.scene.globe.depthTestAgainstTerrain = true;
        function fly() {
            viewer.camera.setView({
                destination: Cesium.Cartesian3.fromDegrees(98.71707797694049, 27.677299704639537, 50000.0)
            });
        }
        function star() {
            aaa = new SubmergenceAnalysis({
                viewer: viewer,
                targetHeight: parseFloat(document.getElementById("mb").value),
                startHeight: parseFloat(document.getElementById("ks").value),
                adapCoordi: [
                    98.676842346815, 27.571578111198868,
                    98.86252156624968, 27.77444519911974,
                    98.76756234288729, 27.800244194152533,
                    98.57088699052892, 27.72492584876768,
                    98.676842346815, 27.571578111198868,
                ],
                speed: Number(document.getElementById("speed").value),
                changetype: "up",
                speedCallback: function (h) {
                    document.getElementById("dq").value = h;
                }
            });
            aaa.start()
        }
        function clea() {
            aaa.clear()
        }
})().catch(function (err) {
  console.error(err);
});
