/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.4.1、加载模型.html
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

        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;

        // 取消默认的单击和双击事件，右上角弹窗很丑
        viewer.cesiumWidget.screenSpaceEventHandler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK);
        viewer.cesiumWidget.screenSpaceEventHandler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_DOUBLE_CLICK);

        var position = Cesium.Cartesian3.fromDegrees(-95.0, 40.0, 200000.0);
        var heading = Cesium.Math.toRadians(0);
        var pitch = Cesium.Math.toRadians(0);
        var roll = Cesium.Math.toRadians(0);

        var hpr = new Cesium.HeadingPitchRoll(heading, pitch, roll);
        var orientation = Cesium.Transforms.headingPitchRollQuaternion(
            position,
            hpr
        );

        // http://cesium.xin/cesium/cn/Documentation1.95/ModelGraphics.html#.ConstructorOptions
        var entity = viewer.entities.add({
            position: position,
            orientation: orientation,
            model: {
                uri: './feiji.glb',
                scale: 10,
                color: Cesium.Color.fromCssColorString("rgba(254, 129, 6, 0.65)"), //混合色
                silhouetteColor: Cesium.Color.fromCssColorString("#001aff"), //边框
                silhouetteSize: 5, //边框大小
                colorBlendMode: Cesium.ColorBlendMode.MIX,
                runAnimations: true,
                shadows: Cesium.ShadowMode.CAST_ONLY,
                colorBlendAmount: 0
            }
        });

        // 控制模型运动
        // entity.model.runAnimations = 1
        // entity.model.runAnimations = 0

        viewer.flyTo(entity)
        // viewer.trackedEntity  =  entity
})().catch(function (err) {
  console.error(err);
});
