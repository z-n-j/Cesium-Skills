/**
 * Modernized from Cesium-Examples: examples/cesiumEx/3.1.7、模型压平.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./flat.js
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

        const tileset = await Cesium.Cesium3DTileset.fromUrl("http://mapgl.com/data/model/qx-simiao/tileset.json", { maximumScreenSpaceError: 1, });

        viewer.terrainProvider = await Cesium.CesiumTerrainProvider.fromUrl('//data.mars3d.cn/terrain');

        

                viewer.scene.primitives.add(tileset);
                viewer.zoomTo(tileset)

                var cartographic = Cesium.Cartographic.fromCartesian(tileset.boundingSphere.center);
                var surface = Cesium.Cartesian3.fromRadians(cartographic.longitude, cartographic.latitude, 0.0);
                var offset = Cesium.Cartesian3.fromRadians(cartographic.longitude, cartographic.latitude, 80);
                var translation = Cesium.Cartesian3.subtract(offset, surface, new Cesium.Cartesian3());
                tileset.modelMatrix = Cesium.Matrix4.fromTranslation(translation.clone());

                let arr = [
                    new Cesium.Cartesian3( -2580727.5168023095,  4650258.972413558, 3508953.4819122115 ),
                    new Cesium.Cartesian3( -2581252.4920162656,  4650087.404390791, 3508794.900735431 ),
                    new Cesium.Cartesian3( -2581254.813624642,  4649950.479168881, 3508978.370871617 ),
                    new Cesium.Cartesian3( -2580723.027766725,  4650025.757869746, 3509279.009217198 ),
                ]

                let flatTool = new Flat(tileset, {
                    flatHeight: -30
                })
                flatTool.addRegion({
                    positions: arr,
                    id: new Date().getTime()

            })
            .catch(function (error) {
                console.log(error);

            });
})().catch(function (err) {
  console.error(err);
});
