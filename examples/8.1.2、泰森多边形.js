/**
 * Modernized from Cesium-Examples: examples/cesiumEx/8.1.2、泰森多边形.html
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
        var points = turf.randomPoint(50, { bbox: [100, 20, 101, 21] });

        for (var i = 0; i < points.features.length; i++) {
            points.features[i].properties.z = ~~(Math.random() * 9);
        }
        
        points.features.push({
            type: 'Feature',
            geometry: {
                type: 'Point',
                coordinates: [100, 20]
            },
            properties: {
                z: 5
            }
        });
        points.features.push({
            type: 'Feature',
            geometry: {
                type: 'Point',
                coordinates: [101, 20]
            },
            properties: {
                z: 3
            }
        });
        points.features.push({
            type: 'Feature',
            geometry: {
                type: 'Point',
                coordinates: [101, 21]
            },
            properties: {
                z: 4
            }
        });
        points.features.push({
            type: 'Feature',
            geometry: {
                type: 'Point',
                coordinates: [100, 21]
            },
            properties: {
                z: 2
            }
        });
        var tin = turf.tin(points, 'z');
        var promise = Cesium.GeoJsonDataSource.load(tin, {});
        promise.then(function (dataSource) {
            viewer.dataSources.add(dataSource);
            var entities = dataSource.entities.values;
            for (var o = 0; o < entities.length; o++) {
                var r = entities[o];
                r.polygon.material = Cesium.Color.fromRandom({
                    alpha: 0.7
                });
            }
        });
        viewer.flyTo(promise);
})().catch(function (err) {
  console.error(err);
});
