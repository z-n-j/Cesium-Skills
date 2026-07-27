/**
 * Modernized from Cesium-Examples: examples/cesiumEx/1.22、根据点获取高度.html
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

        // 加载地形
        viewer.terrainProvider = await Cesium.CesiumTerrainProvider.fromUrl('//data.mars3d.cn/terrain');

        // 监听地形提供者的ready事件
        
            console.log('地形已加载完成.');
            getHeight()
        })


        function getHeight() {
            var positions = [
                Cesium.Cartographic.fromDegrees(120.925145, 27.988257),
                Cesium.Cartographic.fromDegrees(87.0, 28.0)
            ];

            // 粗略获取高度
            var promise = Cesium.sampleTerrain(viewer.terrainProvider, 11, positions);
            promise.then(function (updatedPositions) {
                console.log('sampleTerrain')
                console.log(updatedPositions)


            // 精确获取高度
            var promise2 = Cesium.sampleTerrainMostDetailed(viewer.terrainProvider, positions);
            promise2.then(function (updatedPositions) {
                console.log('sampleTerrainMostDetailed')
                console.log(updatedPositions)
            });

            // 另外一种获取高度方式（非常不准确！！！）
            var cartographic = Cesium.Cartographic.fromDegrees(120.925145, 27.988257);
            var posi = new Cesium.Cartographic(cartographic.longitude, cartographic.latitude)
            var height = viewer.scene.globe.getHeight(posi)
            console.log(height)

        }
})().catch(function (err) {
  console.error(err);
});
