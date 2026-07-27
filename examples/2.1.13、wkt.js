/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.1.13、wkt.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./wkt/terraformer.js
 *   - ./wkt/terraformer-wkt-parser.js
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

        let wkts = "POLYGON((102.797302689433 36.5936423859273,105.519115206186 29.4789248520356,100.346180647351 29.9699202912212))";
        let geojson = {
            "type": "Polygon",
            "coordinates": [
                [[100.0, 0.0], [101.0, 0.0], [101.0, 1.0], [100.0, 1.0], [100.0, 0.0]],
                [[100.2, 0.2], [100.8, 0.2], [100.8, 0.8], [100.2, 0.8], [100.2, 0.2]]
            ]
        }

        console.log("wkt转geojson", Terraformer.WKT.parse(wkts))
        console.log("geojson转wkt", Terraformer.WKT.convert(geojson))

        var promise = Cesium.GeoJsonDataSource.load(Terraformer.WKT.parse(wkts), {
            clampToGround: true,  
            fill: Cesium.Color.PINK.withAlpha(0.6),
        });
        promise.then(function (dataSource) {
            viewer.dataSources.add(dataSource);
        });
        viewer.flyTo(promise);
})().catch(function (err) {
  console.error(err);
});
