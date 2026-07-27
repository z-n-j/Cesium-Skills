/**
 * Modernized from Cesium-Examples: examples/cesiumEx/1.11、加载shp.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./CesiumVectorTile.js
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

        var config = {
            url: {
                shp: "./shp/china.shp",
                dbf: "./shp/china.dbf",
                prj: "./shp/china.prj"
            },
            name: {
                shp: "china.shp",
                dbf: "china.dbf",
                prj: "china.prj"
            },
            style: {
                outlineColor: "rgb(1,255,0)",
                lineWidth: 5,
                fill: true
            },
            isFlyTo: true,
            minimumLevel: 1,
            maximumLevel: 20
        }
        Cesium.when.all([
            Cesium.Resource.fetchBlob(config.url.shp),
            Cesium.Resource.fetchBlob(config.url.dbf),
            Cesium.Resource.fetchBlob(config.url.prj),
        ], function (files) {
            files[0].name = config.name.shp
            files[1].name = config.name.dbf
            files[2].name = config.name.prj
            var shpProvider = new Cesium.VectorTileImageryProvider({
                source: files,
                credit: "credit",
                defaultStyle: config.style,
                minimumLevel: config.minimumLevel,
                maximumLevel: config.maximumLevel
            });
            
                var layer = viewer.imageryLayers.addImageryProvider(shpProvider);
                if (config.isFlyTo) {
                    viewer.flyTo(layer);
                }

        });
})().catch(function (err) {
  console.error(err);
});
