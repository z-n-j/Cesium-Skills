/**
 * Modernized from Cesium-Examples: examples/cesiumEx/1.12、加载mvt.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./CesiumVectorTile.js
 *   - ./ol.js
 *   - ./mvt.js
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

        // var mvtLayer = mvt.create({
        //     url: 'https://a.tiles.mapbox.com/v4/mapbox.mapbox-streets-v6/{z}/{x}/{y}.vector.pbf?access_token={k}',
        //     key: 'pk.eyJ',
        //     style: mvt.StreetsV6Style
        // });
        // viewer.imageryLayers.addImageryProvider(mvtLayer)

        // 样式要修改mvt.js文件
        var mvtLayer = mvt.create({
            url:'http://58.218.244.204:30080/dynamic_vector/server/maps/l081dbd44d0ce1000/tiles?type=1&z={z}&x={x}&y={y}',
            style: mvt.StreetsV6Style
        });
        viewer.imageryLayers.addImageryProvider(mvtLayer)
        viewer.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(111.5, 30.5, 50000.0)
        });
})().catch(function (err) {
  console.error(err);
});
