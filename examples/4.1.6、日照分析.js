/**
 * Modernized from Cesium-Examples: examples/cesiumEx/4.1.6、日照分析.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 *
 */
'use strict';

(async function () {
class sunlight {
            constructor(viewer, config) {
                this.viewer = viewer;
                this.config = config;
                this.analysis();
            }

            analysis() {
                var stopTime = null;
                var viewer = this.viewer;
                var config = this.config;

                var e = config.day;
                var t = new Date(e)
                var i = config.startTime;
                var a = config.stopTime;
                var r = new Date(new Date(t).setHours(Number(i)))
                var o = new Date(new Date(t).setHours(Number(a)));
                if (!config.play) {
                    stopTime = viewer.clock.currentTime
                    viewer.clock.shouldAnimate = false
                } else {
                    viewer.scene.globe.enableLighting = true
                    viewer.shadows = true
                    viewer.clock.startTime = Cesium.JulianDate.fromDate(r)
                    viewer.clock.stopTime = Cesium.JulianDate.fromDate(o)
                    viewer.clock.clockRange = config.clockRange
                    viewer.clock.clockStep = config.clockStep
                    viewer.clock.multiplier = config.multiplier
                    if (viewer.clock.shouldAnimate = true, stopTime) {
                        viewer.clock.currentTime = stopTime;
                    } else {
                        viewer.clock.currentTime = Cesium.JulianDate.fromDate(r)
                    }
                }
            }

        }

        const viewer = new Cesium.Viewer('map', {
            baseLayer: false,
            baseLayerPicker: false,
        });

        var xyz = new Cesium.UrlTemplateImageryProvider({
            "url": 'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN'
        })
        viewer.imageryLayers.addImageryProvider(xyz)
        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;
        // 深度监测
        viewer.scene.globe.depthTestAgainstTerrain = true;

        const tileset = await Cesium.Cesium3DTileset.fromUrl("./data/tileset.json");
        
                viewer.scene.primitives.add(tileset);
                viewer.zoomTo(tileset)

        function setvisible(p) {
            if (p == "play") {
                new sunlight(viewer, {
                    play: true,
                    multiplier: 500,
                    day: document.getElementById("meeting").value,
                    startTime: document.getElementById("ks").value,
                    stopTime: document.getElementById("js").value,
                    clockRange: Cesium.ClockRange.LOOP_STOP,
                    clockStep: Cesium.ClockStep.SYSTEM_CLOCK_MULTIPLIER,
                })
            } else {
                new sunlight(viewer, {
                    play: false,
                })
            }
        }
})().catch(function (err) {
  console.error(err);
});
