/**
 * Modernized from Cesium-Examples: examples/cesiumEx/4.3.2、视频投射.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./video.js
 *   - ./turf.min.js
 *   - ./hls.js
 *   - ./lodash.min.js
 */
'use strict';

(async function () {
const viewer = new Cesium.Viewer('map', {
            baseLayer: false,
            baseLayerPicker: false,
            
        });
     // 加载xyz
        var xyz = new Cesium.UrlTemplateImageryProvider({
            "credit": "mapbox",
            "url": '法律法规'
        })
        viewer.imageryLayers.addImageryProvider(xyz)
        viewer.scene.debugShowFramesPerSecond = true;
        viewer.scene.globe.depthTestAgainstTerrain = true;
        viewer.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(112.681287, 33.248737, 1300),
            orientation: {
                heading: Cesium.Math.toRadians(269.4), // 方向
                pitch: Cesium.Math.toRadians(-29.0), // 俯仰角
                roll: Cesium.Math.toRadians(0.0) // 翻滚角
            }

        });
        var videoSrc = 'https://kbs-dokdo.gscdn.com/dokdo_300/definst/dokdo_300.stream/playlist.m3u8';
        var options = {
            horizontalViewAngle: 60,
            verticalViewAngle: 40,
            video: "video_dom",
            viewPosition: Cesium.Cartesian3.fromDegrees(112.66669, 33.248659, 1220),
            viewPositionEnd: Cesium.Cartesian3.fromDegrees(112.66669, 33.247659, 30),
        };
        v = new video(viewer, options);
        v.drawVideo();

        // 播放
        video_dom.play();
        switchSP();

        // 暂停
        // video_dom.pause();

        // 清除
        // new video(viewer, {}).clearAll();

        // 视角宽高比例
        // v.change({
        //     aspectRatio: 1.7
        // })
        // // 视角水平张角
        // v.change({
        //     fov: 1.2
        // })
        // // 视角距离
        // v.change({
        //     far: 200
        // })

        // 切换视频源
        function switchSP() {
            var hls = new Hls();
            hls.loadSource(videoSrc);
            hls.attachMedia(video_dom);
            hls.on(Hls.Events.MANIFEST_PARSED, () => {
                video_dom.play();  // 当解析完毕后开始播放
            });
        }
})().catch(function (err) {
  console.error(err);
});
