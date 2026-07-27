/**
 * Modernized from Cesium-Examples: examples/cesiumEx/10.1、双屏联动.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 *
 */
'use strict';

(async function () {
Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJjOWM5N2FlYy0wNTIyLTRhZDAtYTM2Yi04ZGEzYzMzNTRjYmQiLCJpZCI6NTcwNzEsImlhdCI6MTYyMjAxMjY3MH0.IRCEryIGGPZeCGqJ8lpMESuZO9DTIlLnF-WS-w9YYzc'
        const viewer1 = new Cesium.Viewer('map1', {
                        baseLayer: false,
            baseLayerPicker: false,
        });
         var xyz = new Cesium.UrlTemplateImageryProvider({
            "url": 'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN'
        })
        viewer1.imageryLayers.addImageryProvider(xyz)
        const viewer2 = new Cesium.Viewer('map2', {
                        baseLayer: false,
            baseLayerPicker: false,
        });
         var xyz = new Cesium.UrlTemplateImageryProvider({
            "url": 'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN'
        })
        viewer2.imageryLayers.addImageryProvider(xyz)
        let handler, handler1;
 
        setTimeout(() => {
            viewer1.camera.flyTo({
                destination: Cesium.Rectangle.fromDegrees(110, 31, 112, 32),
                complete: () => {

                }
            });
            viewer2.camera.flyTo({
                destination: Cesium.Rectangle.fromDegrees(110, 31, 112, 32),
                complete: () => {

                }
            });
        }, 3000)
        initHandler(viewer1, viewer2)
        initHandler1(viewer2, viewer1)

        function initHandler(viewer, viewer0) {
            if (handler && handler.getInputAction(Cesium.ScreenSpaceEventType.MOUSE_MOVE)) {
                return
            }
            handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas)
            handler.setInputAction(function (movement) {
                var _camerca = viewer.camera
                viewer0.camera.setView({
                    destination: _camerca.position,
                    orientation: {
                        direction: _camerca._direction,
                        up: _camerca.up,
                        heading: _camerca.heading,
                        pitch: _camerca.pitch,
                        roll: _camerca.roll
                    }
                })
            }, Cesium.ScreenSpaceEventType.MOUSE_MOVE)

            handler.setInputAction(function (movement) {
                var _camerca = viewer.camera
                viewer0.camera.setView({
                    destination: _camerca.position,
                    orientation: {
                        direction: _camerca._direction,
                        up: _camerca.up,
                        heading: _camerca.heading,
                        pitch: _camerca.pitch,
                        roll: _camerca.roll
                    }
                })
            }, Cesium.ScreenSpaceEventType.WHEEL)
            if (handler && handler.getInputAction(Cesium.ScreenSpaceEventType.MOUSE_MOVE)) {
                return
            }
        }
        function initHandler1(viewer, viewer0) {
            if (handler1 && handler1.getInputAction(Cesium.ScreenSpaceEventType.MOUSE_MOVE)) {
                return
            }
            handler1 = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas)
            handler1.setInputAction(function (movement) {
                var _camerca = viewer.camera
                viewer0.camera.setView({
                    destination: _camerca.position,
                    orientation: {
                        direction: _camerca._direction,
                        up: _camerca.up,
                        heading: _camerca.heading,
                        pitch: _camerca.pitch,
                        roll: _camerca.roll
                    }
                })
            }, Cesium.ScreenSpaceEventType.MOUSE_MOVE)

            handler1.setInputAction(function (movement) {
                var _camerca = viewer.camera
                viewer0.camera.setView({
                    destination: _camerca.position,
                    orientation: {
                        direction: _camerca._direction,
                        up: _camerca.up,
                        heading: _camerca.heading,
                        pitch: _camerca.pitch,
                        roll: _camerca.roll
                    }
                })
            }, Cesium.ScreenSpaceEventType.WHEEL)
        }
})().catch(function (err) {
  console.error(err);
});
