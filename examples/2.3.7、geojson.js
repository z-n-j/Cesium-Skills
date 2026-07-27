/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.3.7、geojson.html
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

        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;

        // 不提供示例数据
        var promise = Cesium.GeoJsonDataSource.load('./geojson_mian.json', {
            clampToGround: true,   //贴地
            fill: Cesium.Color.PINK.withAlpha(0.6),
        });
        promise.then(function (dataSource) {
            viewer.dataSources.add(dataSource);
            var entities = dataSource.entities.values;
            for (var o = 0; o < entities.length; o++) {
                var r = entities[o];

                r.polygon.extrudedHeight = Number(r._properties._nums._value) * 100  // 拉伸高度
                r.polygon.outlineColor = Cesium.Color.BLUE.withAlpha(0.9)  //只有自身有高度才会显示边
            }
        });
        viewer.flyTo(promise);
})().catch(function (err) {
  console.error(err);
});
