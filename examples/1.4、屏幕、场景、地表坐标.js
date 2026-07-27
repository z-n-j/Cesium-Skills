/**
 * Modernized from Cesium-Examples: examples/cesiumEx/1.4、屏幕、场景、地表坐标.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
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
        
        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;


        // 加载离线地形
        // viewer.terrainProvider = new Cesium.CesiumTerrainProvider({
        //     url: 'http://localhost/dem_30m/',
        // });
        // 根据xy，可以获得高度，贴地用
        // var cartographic=Cesium.Cartographic.fromDegrees(88.01574604728957, 31.464332955079115);
        // var posi = new Cesium.Cartographic(cartographic.longitude, cartographic.latitude)
        // var height21 =viewer.scene.globe.getHeight(posi)

        
        var handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
        handler.setInputAction(function (movement) {

            // 1、屏幕坐标
            console.log(movement.position);

            // 2、椭球面坐标（不包含地形、模型、倾斜摄影表面。）
            var position = viewer.scene.camera.pickEllipsoid(movement.position, viewer.scene.globe.ellipsoid);
            console.log(position);
            // 经纬度坐标
            var cartesian3 = new Cesium.Cartesian3(position.x, position.y, position.z)
            var cartographic = viewer.scene.globe.ellipsoid.cartesianToCartographic(cartesian3);
            var lat = Cesium.Math.toDegrees(cartographic.latitude);
            var lng = Cesium.Math.toDegrees(cartographic.longitude);
            console.log(lng, lat)

            // 3、场景坐标（包含了地形、倾斜摄影表面、模型的坐标）
            // 只有在开启地形深度检测viewer.scene.globe.depthTestAgainstTerrain = true，且不使用默认地形时是准确的
            var position = viewer.scene.pickPosition(movement.position);
            console.log(position);

            // 4、地表坐标（这里是地球表面的世界坐标，包含地形，不包括模型、倾斜摄影表面。）
            var ray = viewer.camera.getPickRay(movement.position);
            var position = viewer.scene.globe.pick(ray, viewer.scene);
            console.log(position);

        }, Cesium.ScreenSpaceEventType.LEFT_CLICK);


        // 扩展获取当前鼠标移动的位置
        handler.setInputAction(function (movement) {

            // console.log(viewer.scene, movement.endPosition, null)

            // 获取当前坐标
            console.log(latlng.getCurrentMousePosition(viewer.scene, movement.endPosition, null))

            // 获取当前坐标并转换为经纬度
            console.log(latlng.Cartesian3To(latlng.getCurrentMousePosition(viewer.scene, movement.endPosition, null), viewer).latlng)
        }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
})().catch(function (err) {
  console.error(err);
});
