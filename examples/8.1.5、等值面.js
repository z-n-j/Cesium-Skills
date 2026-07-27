/**
 * Modernized from Cesium-Examples: examples/cesiumEx/8.1.5、等值面.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./turf.min.js
 *   - https://unpkg.com/axios/dist/axios.min.js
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
        const colors = ["#006837", "#1a9850", "#66bd63", "#a6d96a", "#d9ef8b", "#ffffbf", "#fee08b", "#fdae61", "#f46d43", "#d73027", "#a50026"]
        const breaks = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 99] // 等值面的级数

        axios.get('./windpoint.json')
            .then((response) => {
                showWindLine(response.data.data)
            })

        function showWindLine(arr) {
            const pointGrid = []
            for (let i = 0, len = arr.length; i < len; i++) {
                const item = arr[i]

                pointGrid.push({
                    type: "Feature",
                    properties: item,
                    geometry: {
                        type: "Point",
                        coordinates: [item.x, item.y]
                    }
                })
            }

            const points = {
                type: "FeatureCollection",
                features: pointGrid
            }

            // 等值面
            const geojsonPoly = turf.isobands(points, breaks, {
                zProperty: "speed"
            })
            var promise = Cesium.GeoJsonDataSource.load(geojsonPoly, {
                clampToGround: true,   
            });
            promise.then(function (dataSource) {
                viewer.dataSources.add(dataSource);
                var entities = dataSource.entities.values;
                for (var o = 0; o < entities.length; o++) {
                    var r = entities[o];
                    const val = Number(r._properties.speed._value.split("-")[0] || 0)
                    const color = getColor(val)
                    r.polygon.material = Cesium.Color.fromCssColorString(color) 
                }
            });

            // 等值线
            const geojsonLine = turf.isolines(points, breaks, {
                zProperty: "speed"
            })

            var promise1 = Cesium.GeoJsonDataSource.load(geojsonLine, {
                clampToGround: true,   
            });
            promise1.then(function (dataSource) {
                viewer.dataSources.add(dataSource);
                var entities = dataSource.entities.values;
                for (var o = 0; o < entities.length; o++) {
                    var r = entities[o];
                    r.polyline.material =  Cesium.Color.fromCssColorString("#000000") 
                }
            });

        }

        function getColor(value) {
            for (let i = 0; i < breaks.length; i++) {
                if (breaks[i] === value) {
                    return colors[i]
                }
            }
            return colors[0]
        }


        viewer.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(100, 30, 4025692.0)
        });
})().catch(function (err) {
  console.error(err);
});
