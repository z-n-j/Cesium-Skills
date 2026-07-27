/**
 * Modernized from Cesium-Examples: examples/cesiumEx/4.1.2、可视域分析.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./latlng.js
 *   - ./analyser.js
 *   - ./viewshed.js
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

        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;

        // 加载默认地形
        viewer.terrainProvider = await Cesium.CesiumTerrainProvider.fromUrl('//data.mars3d.cn/terrain');

        // 深度监测
        viewer.scene.globe.depthTestAgainstTerrain = true;

        var viewsheds = [];

        var options = {
            qdOffset: 2,
            zdOffset: 2
        };
        var viewshed2 = new viewshed(viewer, options);
        viewsheds.push(viewshed2);

        function click_clear() {
            viewsheds.forEach((element) => {
                element.clear();
            });
        }
})().catch(function (err) {
  console.error(err);
});
