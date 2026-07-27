/**
 * Modernized from Cesium-Examples: examples/cesiumEx/1.21、限制视角.html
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

        viewer.clock.onTick.addEventListener(() => {
            let pitch = Cesium.Math.toDegrees(viewer.camera.pitch);
            if (pitch > -30) {
                pitch = -30;
                contrlDea()
            } else if (pitch < -90) {
                pitch = -90
                contrlDea()
            }
            viewer.camera.setView({
                orientation: {
                    heading: viewer.camera.heading,
                    pitch: Cesium.Math.toRadians(pitch),
                    roll: viewer.camera.roll
                }
            });
            // contrlDea()
        })

        
        function contrlDea() {
            const cameraController = viewer.scene.screenSpaceCameraController;
            cameraController, enableLook = false;//禁用惯性滚动
            cameraController.enableTranslate = false;//禁用惯性平移
            cameraController.enableRotate = false;//禁用旋转性
            cameraController.enableZoom = false;//禁用缩放性
            cameraController.enableTilt = false;//禁用俯仰惯性
            cameraController.enableInputs = true;
            // allowDea()
        }

        function allowDea(){
            const cameraController = viewer.scene.screenSpaceCameraController;
            cameraController, enableLook = true;//禁用惯性滚动
            cameraController.enableTranslate = true;//禁用惯性平移
            cameraController.enableRotate = true;//禁用旋转性
            cameraController.enableZoom = true;//禁用缩放性
            cameraController.enableTilt = true;//禁用俯仰惯性
            // cameraController.enableInputs = false;
        }
})().catch(function (err) {
  console.error(err);
});
