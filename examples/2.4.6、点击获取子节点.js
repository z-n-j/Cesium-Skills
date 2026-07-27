/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.4.6、点击获取子节点.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./../libs/dat-gui/0.7.6/dat.gui.min.js
 *   - ./latlng.js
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
        viewer.cesiumWidget.screenSpaceEventHandler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK);
        viewer.cesiumWidget.screenSpaceEventHandler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_DOUBLE_CLICK);

        // http://cesium.xin/cesium/cn/Documentation1.95/CylinderGraphics.html#.ConstructorOptions

        const obj = {
            x: 120,
            y: 30,
            z: 1000,
            heading: 0,
            pitch: 0,
            roll: 0,
        };
        let cylinderEntity;

        addEntity();

        function addEntity() {

            var position = Cesium.Cartesian3.fromDegrees(obj.x, obj.y, obj.z);
            var heading = Cesium.Math.toRadians(obj.heading);
            var pitch = Cesium.Math.toRadians(obj.pitch);
            var roll = Cesium.Math.toRadians(obj.roll);

            var hpr = new Cesium.HeadingPitchRoll(heading, pitch, roll);
            var orientation = Cesium.Transforms.headingPitchRollQuaternion(
                position,
                hpr
            );
            cylinderEntity = new Cesium.Entity({
                position: position,
                orientation: orientation,
                model: {
                    // uri: 'http://localhost/Cesium-Examples/examples/threeEx/zhanji.glb',、
                    uri: './zhanji.glb',
                    scale: 5,
                    customShader: new Cesium.CustomShader({
                        // 可以在这里定义默认的着色器逻辑
                    })

                }
            })
            viewer.entities.add(cylinderEntity);

            viewer.flyTo(viewer.entities)
        }




        let handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
        handler.setInputAction(function (click) {
            let pickedObject = viewer.scene.pick(click.position);
            alert('点击了' + pickedObject.detail.node._name)
            console.log(pickedObject.detail.node)
        }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
})().catch(function (err) {
  console.error(err);
});
