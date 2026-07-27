/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.3.13、气泡弹窗.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./jquery-1.8.3.min.js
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

        viewer.entities.add({
            position: Cesium.Cartesian3.fromDegrees(-100, 40),
            billboard: {
                image: './icon.png',
                heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
                scale: 1,
                show: true,
                horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                width: 32,
                height: 32,
            },
            data: {
                name: '凯里市九寨大坡公益性公园'
            }
        });

        viewer.entities.add({
            position: Cesium.Cartesian3.fromDegrees(-120, 20),
            billboard: {
                image: './icon.png',
                heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
                scale: 1,
                show: true,
                horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                width: 32,
                height: 32,
            },
            data: {
                name: '乐沙坡公园'
            }
        });


        // 取消默认的单击和双击事件，右上角弹窗很丑
        viewer.cesiumWidget.screenSpaceEventHandler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK);
        viewer.cesiumWidget.screenSpaceEventHandler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_DOUBLE_CLICK);

        // 左单击
        let handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
        handler.setInputAction(function (clickEvent) {

            // 获取被点击的实体
            var ray1 = viewer.camera.getPickRay(clickEvent.position);
            var cartesian = viewer.scene.globe.pick(ray1, viewer.scene);
            var pickEd = viewer.scene.pick(clickEvent.position);
            console.log(pickEd)

            if (pickEd) {
                var htmlOverlay = document.getElementById('pops');
                var scratch = new Cesium.Cartesian2();

                let data = pickEd.id.data;
                $(".pops_con .name").html(data.name)

                viewer.scene.preRender.addEventListener(function () {
                    var position = new Cesium.Cartesian3(pickEd.primitive.position.x, pickEd.primitive.position.y, pickEd.primitive.position.z);
                    var canvasPosition = viewer.scene.cartesianToCanvasCoordinates(position, scratch);
                    if (Cesium.defined(canvasPosition)) {
                        htmlOverlay.style.top = canvasPosition.y + 'px';
                        htmlOverlay.style.left = canvasPosition.x + 'px';
                        $(".arrow_box").css('top', -($("#pops .arrow_box").height() + 40) + 'px')
                    }
                });

                $("#pops").show()
            }


        }, Cesium.ScreenSpaceEventType.LEFT_CLICK);


        $(".pops_close").click(() => {
            $("#pops").hide()
        })
})().catch(function (err) {
  console.error(err);
});
