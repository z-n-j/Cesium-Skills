/**
 * Modernized from Cesium-Examples: examples/cesiumEx/4.1.7、方量分析.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./turf.min.js
 *   - ./measureVolume.js
 *   - ./jquery-1.8.3.min.js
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
        // 深度监测
        viewer.scene.globe.depthTestAgainstTerrain = true;

        // 加载默认地形
          viewer.terrainProvider = await Cesium.CesiumTerrainProvider.fromUrl('//data.mars3d.cn/terrain');

        viewer.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(115.15, 27.15, 50000.0)
        });
        var measureVolume = new MeasureVolume(viewer);

        function load() {
            // 挖填方返回的数据
            measureVolume.initMeasureVolume((data) => {
                $('#txtHeight').val(data.planeHeight.toFixed(1));
                $('#txtMinHeight').val(data.wallMinHeight.toFixed(1));
                $('#txtMaxHeight').val(data.wallMaxHeight.toFixed(1));
            });
        }

        function clears() {
            measureVolume.clear();
        }

        function tz() {
            measureVolume.setParameters({
                planeHeight: Number($('#txtHeight').val()), //基准面高
                wallMinHeight: Number($('#txtMinHeight').val()), //围墙底高
                wallMaxHeight: Number($('#txtMaxHeight').val()), //围墙顶高 围墙顶高只是展示效果，与计算结果无关。
            }, (data) => {
                console.log(data)
            })
        }
})().catch(function (err) {
  console.error(err);
});
