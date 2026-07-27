/**
 * Modernized from Cesium-Examples: examples/cesiumEx/1.14、倾斜摄影单体.html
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

        const tileset = await Cesium.Cesium3DTileset.fromUrl("./data/tileset.json");

        
                viewer.scene.primitives.add(tileset);
                viewer.zoomTo(tileset)


        // 0、取消默认的单击和双击事件，右上角弹窗很丑
        viewer.cesiumWidget.screenSpaceEventHandler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK);
        viewer.cesiumWidget.screenSpaceEventHandler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_DOUBLE_CLICK);


        let handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
        // handler.setInputAction(function (clickEvent) {

        //     // 经纬度坐标
        //     var position = viewer.scene.camera.pickEllipsoid(clickEvent.position, viewer.scene.globe.ellipsoid);
        //     var cartesian3 = new Cesium.Cartesian3(position.x, position.y, position.z)
        //     var cartographic = viewer.scene.globe.ellipsoid.cartesianToCartographic(cartesian3);
        //     var lat = Cesium.Math.toDegrees(cartographic.latitude);
        //     var lng = Cesium.Math.toDegrees(cartographic.longitude);

        //     // 获取被点击的实体
        //     var ray1 = viewer.camera.getPickRay(clickEvent.position);
        //     var cartesian = viewer.scene.globe.pick(ray1, viewer.scene);
        //     var pick = viewer.scene.pickPosition(clickEvent.position);
        //     var pickEd = viewer.scene.pick(clickEvent.position);
        //     if (pickEd && pick) {
        //         // console.log(pickEd)
        //         var r = 255;
        //         var g = 255;
        //         var b = 255;
        //         var a = 0.99;
        //         tileset.style = new Cesium.Cesium3DTileStyle({ color: "color('rgba(" + r + "," + g + "," + b + ", " + a + ")')" })
        //     }
        // }, Cesium.ScreenSpaceEventType.LEFT_CLICK)

        /*鼠标移动选择开始*/
        var silhouetteBlue = Cesium.PostProcessStageLibrary.createEdgeDetectionStage();
        silhouetteBlue.uniforms.color = Cesium.Color.BLUE;
        silhouetteBlue.uniforms.length = 0.01;
        silhouetteBlue.selected = [];

        var silhouetteGreen = Cesium.PostProcessStageLibrary.createEdgeDetectionStage();
        silhouetteGreen.uniforms.color = Cesium.Color.LIME;
        silhouetteGreen.uniforms.length = 0.01;
        silhouetteGreen.selected = [];
        viewer.scene.postProcessStages.add(Cesium.PostProcessStageLibrary.createSilhouetteStage([silhouetteBlue, silhouetteGreen]));

        viewer.screenSpaceEventHandler.setInputAction(function onMouseMove(movement) {
            var pickedFeature = viewer.scene.pick(movement.endPosition);
            if (Cesium.defined(pickedFeature)) {
                if (pickedFeature == silhouetteGreen.selected[0]) {
                    silhouetteBlue.selected = [];
                } else {
                    silhouetteBlue.selected = [pickedFeature];
                }
            }
        }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);

        viewer.screenSpaceEventHandler.setInputAction(function leftClick(movement) {
            var pickedFeature = viewer.scene.pick(movement.position);
            if (Cesium.defined(pickedFeature)) {
                silhouetteGreen.selected = [pickedFeature];
            }
        }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
        /*鼠标移动选择结束*/
})().catch(function (err) {
  console.error(err);
});
