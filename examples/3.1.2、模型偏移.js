/**
 * Modernized from Cesium-Examples: examples/cesiumEx/3.1.2、模型偏移.html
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
        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;

        const tileset = await Cesium.Cesium3DTileset.fromUrl("./data/tileset.json");

        
                viewer.scene.primitives.add(tileset);
                viewer.zoomTo(tileset)


            
        // 模型移动(只适合小范围内的偏移 笛卡尔坐标方向，非贴球面)
        // 0,0,100的话只修改高度
        function changePos(x, y, z) {
            var translation = Cesium.Cartesian3.fromArray([x, y, z])
            var m = Cesium.Matrix4.fromTranslation(translation)
            tileset.modelMatrix = m
        }

        changePos(0, 0, 100)
})().catch(function (err) {
  console.error(err);
});
