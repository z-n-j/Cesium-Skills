/**
 * Modernized from Cesium-Examples: examples/cesiumEx/1.2、颜色.html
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
            geocoder: false,
            homeButton: false,
            sceneModePicker: false,
            baseLayerPicker: false,
            navigationHelpButton: false,
            animation: false,
            timeline: false,
            fullscreenButton: false,
            creditContainer: document.createElement("div")
        });
        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;

         var xyz = new Cesium.UrlTemplateImageryProvider({
            "url": 'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN'
        })
        viewer.imageryLayers.addImageryProvider(xyz)

        // new Cesium.Color(0.165, 0.165, 0.165, 0.8)
        // Cesium.Color.WHITE
        // Cesium.Color.RED.withAlpha(0.5)
        // Cesium.Color.fromCssColorString("#001aff")
        // Cesium.Color.fromCssColorString("rgba(254, 129, 6, 0.75)")
        // Cesium.Color.fromRandom({
        //     alpha: 0.5
        // });

        viewer.entities.add({
            position: Cesium.Cartesian3.fromDegrees(-75.166493, 39.9060534),
            point: {
                pixelSize: 50,
                color: Cesium.Color.RED,
                outlineColor: new Cesium.Color(0.165, 1, 0.165, 0.8),
                outlineWidth: 20
            }
        });

        viewer.entities.add({
            position: Cesium.Cartesian3.fromDegrees(-75.176493, 39.9060534),
            point: {
                pixelSize: 50,
                color: Cesium.Color.BLUE.withAlpha(0.5),
                outlineColor: Cesium.Color.fromCssColorString("#001aff"),
                outlineWidth: 20
            }
        });

        viewer.entities.add({
            position: Cesium.Cartesian3.fromDegrees(-75.186493, 39.9060534),
            point: {
                pixelSize: 50,
                color: Cesium.Color.fromCssColorString("rgba(254, 129, 6, 0.75)"),
                outlineColor: Cesium.Color.fromRandom({
                    alpha: 0.5
                }),
                outlineWidth: 20
            }
        });

        viewer.zoomTo(viewer.entities);
})().catch(function (err) {
  console.error(err);
});
