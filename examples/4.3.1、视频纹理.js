/**
 * Modernized from Cesium-Examples: examples/cesiumEx/4.3.1、视频纹理.html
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

        var videoElement = document.getElementById('video_dom');
        videoElement.play();

        // 立体的
        var lt = [
            114.25985245208585, 30.5752892693654, 14.23,
            114.25923491594841, 30.5752027998838, 13.62,
            114.25922774520328, 30.5752225398922, 47.51,
            114.25985290311769, 30.5753018567495, 47.57,
            114.25985245208585, 30.5752892693617, 14.23
        ]

        viewer.entities.add({
            polygon: {
                hierarchy: {
                    positions: Cesium.Cartesian3.fromDegreesArrayHeights(lt)
                },
                material: videoElement,
                perPositionHeight: true,
                outline: true
            }
        });

        // 平面的
        var pm = [114.26109123956515, 30.575196063095532, 114.26002868416131, 30.575029970052253,
            114.25995067898559, 30.575610284720895, 114.26093508652325, 30.57571375633287, 114.26109123956515,
            30.575196063095532
        ]
        viewer.entities.add({
            polygon: {
                hierarchy: Cesium.Cartesian3.fromDegreesArray(pm),
                material: videoElement
            }
        });

        viewer.zoomTo(viewer.entities);
})().catch(function (err) {
  console.error(err);
});
