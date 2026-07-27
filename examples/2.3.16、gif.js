/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.3.16、gif.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./libgif.js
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

        let div = document.createElement("div");
        let img = document.createElement("img");
        div.appendChild(img);
        img.src = './tf.gif'

        img.onload = () => {
            let rub = new SuperGif({
                gif: img
            })
            rub.load(() => {
                const entity = viewer.entities.add({
                    position: Cesium.Cartesian3.fromDegrees(-75.166493, 39.9060534),
                    billboard: {
                        image: new Cesium.CallbackProperty(() => {
                            return rub.get_canvas().toDataURL("image/png");
                        }, false),
                        scale: 0.3,
                        // scaleByDistance: new Cesium.NearFarScalar(10, 1.2, 50, 1.2),
                        // distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 600000),
                        // verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                        // disableDepthTestDistance: 1000000
                    },
                });
                resolve(entity);
            });
        };
})().catch(function (err) {
  console.error(err);
});
