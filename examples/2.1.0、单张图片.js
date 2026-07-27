/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.1.0、单张图片.html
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

        // ImageryLayer
        // ImageryLayerCollection
        // ImageryProvider
        // ImageryProvider子类

        // https://cesium.com/learn/cesiumjs/ref-doc/ImageryLayer.html#.ConstructorOptions

        var imageryProvider = new Cesium.SingleTileImageryProvider({
            "url": "./world_b.jpg",
        })

        let options = {
            alpha: 0.9,
            hue: 0.3,
            saturation: 0.3,
            gamma: 0.3,
        }

        var imageryLayer = new Cesium.ImageryLayer(imageryProvider, options);
        viewer.imageryLayers.add(imageryLayer)

        imageryLayer.alpha = 0.5
})().catch(function (err) {
  console.error(err);
});
