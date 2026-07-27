/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.4.2、primitive加载模型.html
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
            shouldAnimate: true
        });
          var xyz = new Cesium.UrlTemplateImageryProvider({
            "url": 'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN'
        })
        viewer.imageryLayers.addImageryProvider(xyz)

        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;

        // 新版本API Model.fromGltfAsync
        // https://cesium.com/learn/cesiumjs/ref-doc/Model.html?classFilter=model


        // --------------不带方位-----------
        // var origin = Cesium.Cartesian3.fromDegrees(-95.0, 40.0, 200000.0);
        // var modelMatrix = Cesium.Transforms.eastNorthUpToFixedFrame(origin);

        // --------------带方位-------------
        let heading = Cesium.defaultValue(90, 0.0);
        let pitch = Cesium.defaultValue(0, 0.0);
        let roll = Cesium.defaultValue(0, 0.0);
        var hpr = new Cesium.HeadingPitchRoll(heading, pitch, roll);
        var origin = Cesium.Cartesian3.fromDegrees(-95.0, 40.0, 200000.0);
        var modelMatrix = Cesium.Transforms.headingPitchRollToFixedFrame(origin, hpr);

        const model = viewer.scene.primitives.add(await Cesium.Model.fromGltfAsync({
            scale: 7000,
            modelMatrix: modelMatrix,
            url: './Man.glb',
        }));

        viewer.camera.lookAtTransform(modelMatrix, new Cesium.Cartesian3(-50000, 0, 80000));

        // cesium 1.107+ 的图元(Primitive) 已经不支持 readyPromise
        // 完全载入
        
            console.log(model)

            model.silhouetteSize = 3
            model.silhouetteColor = Cesium.Color.fromCssColorString("rgba(254, 129, 6, 0.65)");

            // 动画是存储在glTF模型里，所以需要等待readyPromise执行后才能访问他们
            model.activeAnimations.addAll({
                loop: Cesium.ModelAnimationLoop.REPEAT,  //循环播放动画
                speedup: 0.5,
                reverse: true

        })
})().catch(function (err) {
  console.error(err);
});
