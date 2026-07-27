/**
 * Modernized from Cesium-Examples: examples/cesiumEx/5.1.6、场景出图.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./html2canvas.js
 */
'use strict';

(async function () {
Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJjOWM5N2FlYy0wNTIyLTRhZDAtYTM2Yi04ZGEzYzMzNTRjYmQiLCJpZCI6NTcwNzEsImlhdCI6MTYyMjAxMjY3MH0.IRCEryIGGPZeCGqJ8lpMESuZO9DTIlLnF-WS-w9YYzc'
        const viewer = new Cesium.Viewer('map', {
                        baseLayer: false,
            baseLayerPicker: false,
            contextOptions: {
                webgl: {
                    // 一定要加，要不然是黑色
                    preserveDrawingBuffer: true // 设置为 true 来启用
                }
            }
        });
                var xyz = new Cesium.UrlTemplateImageryProvider({
            "url": 'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN'
        })
        viewer.imageryLayers.addImageryProvider(xyz)

        viewer.scene.debugShowFramesPerSecond = true;
        viewer.scene.globe.depthTestAgainstTerrain = true;

        function print() {
            var element = document.getElementById('map');
            html2canvas(element, {
                useCORS: true,
                allowTaint: true,

            }).then(function (canvas) {
                const imgData = canvas.toDataURL('image/png');
                console.log(imgData)

                const link = document.createElement('a');
                link.href = imgData;
                link.download = 'myImage.png';
                link.click();
            });
        }
})().catch(function (err) {
  console.error(err);
});
