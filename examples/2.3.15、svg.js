/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.3.15、svg.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./jquery-1.8.3.min.js
 *   - ./dom-to-image.js
 */
'use strict';

(async function () {
const viewer = new Cesium.Viewer("map", {
                        baseLayer: false,
            baseLayerPicker: false,
        });
                var xyz = new Cesium.UrlTemplateImageryProvider({
            "url": 'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN'
        })
        viewer.imageryLayers.addImageryProvider(xyz)
        viewer.scene.debugShowFramesPerSecond = true;

        function base64ToBlob(base64) {
            var parts = base64.split(';base64,');
            var contentType = parts[0].split(':')[1];
            var raw = window.atob(parts[1]);
            var rawLength = raw.length;
            var uInt8Array = new Uint8Array(rawLength);
            for (var i = 0; i < rawLength; ++i) {
                uInt8Array[i] = raw.charCodeAt(i);
            }
            return new Blob([uInt8Array], { type: contentType });
        }
        domtoimage.toPng(document.getElementsByClassName("dddddd")[0]).then(res => {
            var blob = base64ToBlob(res);
            var url = URL.createObjectURL(blob);

            var hello = viewer.entities.add({
                position: Cesium.Cartesian3.fromDegrees(-75.166493, 39.9060534),
                billboard: {
                    image: url,
                    scale: 1,
                },
            });
        })
})().catch(function (err) {
  console.error(err);
});
