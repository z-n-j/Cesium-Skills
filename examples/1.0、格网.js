/**
 * Modernized from Cesium-Examples: examples/cesiumEx/1.0、格网.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./latlng.js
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

        let coordinates = Cesium.Rectangle.fromDegrees(-180.0, -90.0, 180, 90.0)
        const gridMaterial = new Cesium.GridMaterialProperty({
        });
        let rectangle = viewer.entities.add({
            rectangle: {
                coordinates: coordinates,
                material: gridMaterial
            }
        });

        viewer.camera.moveEnd.addEventListener(callbackFunc);

        function callbackFunc(event) {
            let bounds = latlng.getViewBounds(viewer)
            if (bounds.northeast.lng == 180 && rectangle.rectangle.coordinates.getValue().east.toFixed(7) == '3.1415927') {
                
            } else {
                rectangle.rectangle.coordinates = Cesium.Rectangle.fromDegrees(bounds.southwest.lng, bounds.southwest.lat, bounds.northeast.lng, bounds.northeast.lat)
            }
        }
})().catch(function (err) {
  console.error(err);
});
