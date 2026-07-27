/**
 * Modernized from Cesium-Examples: examples/cesiumEx/7.1.1、雷达.html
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
        viewer.scene.debugShowFramesPerSecond = true;
        viewer.scene.globe.depthTestAgainstTerrain = true;

        let rotation = Cesium.Math.toRadians(30);

        function getRotationValue() {
            rotation -= 0.02;
            return rotation;
        }

        function drawCanvas() {
            let canvas = document.getElementById("canvas-a");
            let context = canvas.getContext('2d');
            let grd = context.createLinearGradient(175, 100, canvas.width, 150);
            grd.addColorStop(0, "rgba(0,255,0,0)");
            grd.addColorStop(1, "rgba(0,255,0,1)");
            context.fillStyle = grd;
            context.beginPath();
            context.moveTo(150, 150);
            context.arc(150, 150, 140, -90 / 180 * Math.PI, 0 / 180 * Math
                .PI);
            context.fill();
            return canvas;
        }

        let i = 0;
        viewer.entities.add({
            name: 'Rotating rectangle with rotating texture coordinate',
            rectangle: {
                coordinates: new Cesium.CallbackProperty(function () {
                    return Cesium.Rectangle.fromDegrees(-75.0, 30.0, -70.0, 35.0)
                }, false),
                material: new Cesium.ImageMaterialProperty({
                    image: new Cesium.CallbackProperty(drawCanvas, false),
                    transparent: true
                }),
                rotation: new Cesium.CallbackProperty(getRotationValue, false),
                stRotation: new Cesium.CallbackProperty(getRotationValue, false)
            }
        });

        viewer.zoomTo(viewer.entities);
})().catch(function (err) {
  console.error(err);
});
