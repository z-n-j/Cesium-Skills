/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.1.14、shp.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - https://unpkg.com/shapefile@0.6.6/dist/shapefile.js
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
        viewer.scene.debugShowFramesPerSecond = true;

        var geojson = {
            "type": "FeatureCollection",
            "features": []
        };

        shapefile.open('./shp2/唐家泊果园.shp')
            .then(function (source) {
                source.read().then(function (result) {
                    geojson.features.push(result.value)
                    var promise = Cesium.GeoJsonDataSource.load(geojson, {
                        clampToGround: true,   //贴地
                        fill: Cesium.Color.PINK.withAlpha(0.6),
                    });
                    promise.then(function (dataSource) {
                        viewer.dataSources.add(dataSource);
                    });
                    viewer.flyTo(promise);

                });
            })
})().catch(function (err) {
  console.error(err);
});
