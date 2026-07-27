/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.3.18、czml.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 *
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
    viewer.imageryLayers.remove(viewer.imageryLayers.get(0));

    var imageryProvider = new Cesium.SingleTileImageryProvider({
      "url": "./world_b.jpg",
    })
    viewer.imageryLayers.addImageryProvider(imageryProvider)

    // 利用py库 tle2czml，生成czml文件

    let czmldata = new Cesium.CzmlDataSource.load('./wx.czml');
    viewer.dataSources.add(czmldata)
    viewer.clock.shouldAnimate = true;
})().catch(function (err) {
  console.error(err);
});
