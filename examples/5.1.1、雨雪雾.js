/**
 * Modernized from Cesium-Examples: examples/cesiumEx/5.1.1、雨雪雾.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./weatherEffects.js
 */
'use strict';

(async function () {
Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJjOWM5N2FlYy0wNTIyLTRhZDAtYTM2Yi04ZGEzYzMzNTRjYmQiLCJpZCI6NTcwNzEsImlhdCI6MTYyMjAxMjY3MH0.IRCEryIGGPZeCGqJ8lpMESuZO9DTIlLnF-WS-w9YYzc'
        const viewer = new Cesium.Viewer('map', {
                        baseLayer: false,
            baseLayerPicker: false,
            
        });
            var xyz = new Cesium.UrlTemplateImageryProvider({
            "url": 'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN'
        })
        viewer.imageryLayers.addImageryProvider(xyz)

        viewer.scene.debugShowFramesPerSecond = true;
        viewer.scene.globe.depthTestAgainstTerrain = true;
        viewer.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(-95.166493, 39.9060534, 2000000)
        });

        var skyBox;
        function weatherEffectssss(a, b) {
            if (skyBox != undefined) {
                skyBox.removePostProcessStage();
                skyBox = undefined;
            }
            skyBox = new weatherEffects(viewer, {
                name: a,
                type: b
            });
        }

        // 注意封装库的引用

        weatherEffectssss('雨', 'rain');
        // weatherEffectssss('雪','snow')
        // weatherEffectssss('雾','fog')

        // skyBox.removePostProcessStage();
})().catch(function (err) {
  console.error(err);
});
