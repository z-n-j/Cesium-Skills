/**
 * Modernized from Cesium-Examples: examples/cesiumEx/1.19、任意坐标转换.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - https://cdnjs.cloudflare.com/ajax/libs/proj4js/2.9.0/proj4.js
 *   - ./projDefs.js
 */
'use strict';

(async function () {
console.log(proj4("EPSG:4547","EPSG:4326",[ 494574.84309478942, 2522478.3074803744]))
})().catch(function (err) {
  console.error(err);
});
