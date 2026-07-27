/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.4.3、primitive加载大量模型.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./turf.min.js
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

        var points = turf.randomPoint(1000, { bbox: [-180, -90, 180, 90] })

        points.features.forEach((k) => {
            let cor = k.geometry.coordinates;

            var origin = Cesium.Cartesian3.fromDegrees(cor[0], cor[1], 20000.0);
            var modelMatrix = Cesium.Transforms.eastNorthUpToFixedFrame(origin);

            viewer.scene.primitives.add(await Cesium.Model.fromGltfAsync({
                scale: 500000,
                modelMatrix: modelMatrix,
                url: './Man.glb',
            }));
        })
})().catch(function (err) {
  console.error(err);
});
