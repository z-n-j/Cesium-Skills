/**
 * Modernized from Cesium-Examples: examples/cesiumEx/4.1.1、地形开挖.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./excavateTerrain.js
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

        viewer.camera.setView({
            destination: new Cesium.Cartesian3(-2409728.6420393116, 4694838.793290997, 3570221.295666795)
        });

        var mr = [{
            x: -2409728.6420393116,
            y: 4694838.793290997,
            z: 3570221.295666795
        },
        {
            x: -2409788.2788523836,
            y: 4694808.716559992,
            z: 3570220.598452356
        },
        {
            x: -2409813.389689466,
            y: 4694859.279606352,
            z: 3570137.7191554685
        },
        {
            x: -2409755.7791936737,
            y: 4694886.737790491,
            z: 3570140.4776008143
        }
        ];

        new excavateTerrain(viewer, {
            positions: mr,
            height: 30,
            bottom: "./ter_analysis/excavationregion_side.jpg",
            side: "./ter_analysis/excavationregion_top.jpg",
        })
})().catch(function (err) {
  console.error(err);
});
