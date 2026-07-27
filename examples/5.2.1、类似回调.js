/**
 * Modernized from Cesium-Examples: examples/cesiumEx/5.2.1、类似回调.html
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

        //------------------------- 示例1:直接改变，无需要回调------------------------------
        let position1 = new Cesium.Cartesian3.fromDegrees(-100, 25, 10000);
        let outline = true;
        let color1 = new Cesium.Color(1, 1, 0, 1);
        let point1 = viewer.entities.add({
            name: "point1",
            position: position1,
            point: {
                show: true,
                pixelSize: 20,
                color: color1,
            }
        })
        let i = 0;
        setInterval(() => {
            if (i == 1) {
                i = 0
            } else {
                i = 1
            }
            point1.point.color = new Cesium.Color(1, 1, 0, i);
        }, 100)


        // -----------------------------示例2--------------------------------
        let x = -120;
        let y = 30;
        let position2 = new Cesium.Cartesian3.fromDegrees(x, y, 100000);
        let color2 = new Cesium.Color(1, 0, 0, 1);
        let point2 = viewer.entities.add({
            name: "point2",
            position: new Cesium.CallbackProperty(() => {
                return position2;
            }, false),
            point: {
                pixelSize: 20,
                color: new Cesium.CallbackProperty(() => {
                    return color2;
                }, false),
            },
        })
        // 修改位置
        setInterval(() => {
            x = x + 1;
            y = y + 1
            position2 = new Cesium.Cartesian3.fromDegrees(x, y, 100000);
        }, 400)
})().catch(function (err) {
  console.error(err);
});
