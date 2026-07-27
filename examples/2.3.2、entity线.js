/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.3.2、entity线.html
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

        // Cesium地形
        viewer.terrainProvider = await Cesium.CesiumTerrainProvider.fromUrl('//data.mars3d.cn/terrain');
        // 深度监测
        viewer.scene.globe.depthTestAgainstTerrain = true;


        // 贴地
        var hello = viewer.entities.add({
            name: 'hello world',
            polyline: {
                positions: Cesium.Cartesian3.fromDegreesArray([-77, 35, -80, 35, -90, 45]),
                width: 3,
                material: Cesium.Color.RED,
                clampToGround: true,//贴地画线
            }
        });

        // 不贴地
        var world = viewer.entities.add({
            name: 'hello world',
            polyline: {
                positions: Cesium.Cartesian3.fromDegreesArray([-77, 30, -80, 30, -90, 40]),
                width: 3,
                material: Cesium.Color.BLUE,
                clampToGround: false,
            }
        });

        // 不贴地2
        var start = Cesium.Cartesian3.fromDegrees(-57, 30, 2800.0);
        var end = Cesium.Cartesian3.fromDegrees(-70, 40, 300000.0);

        var world = viewer.entities.add({
            name: 'hello world',
            polyline: {
                positions: [start, end],
                width: 3,
                material: Cesium.Color.BLUE,
                clampToGround: false,
            }
        });
})().catch(function (err) {
  console.error(err);
});
