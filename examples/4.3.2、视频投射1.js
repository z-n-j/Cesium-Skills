/**
 * Modernized from Cesium-Examples: examples/cesiumEx/4.3.2、视频投射1.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./video1.js
 *   - ./turf.min.js
 *   - ./hls.js
 *   - ./lodash.min.js
 *   - ./latlng.js
 */
'use strict';

(async function () {
const viewer = new Cesium.Viewer('map', {
            baseLayer: false,
            baseLayerPicker: false,
        });

        
        // 加载xyz
        // var xyz = new Cesium.UrlTemplateImageryProvider({
        //     "credit": "mapbox",
        //     "url": '法律法规'
        // })
        // viewer.imageryLayers.addImageryProvider(xyz)

        
     let ramdon = parseInt(Math.random() * (3 - 0 + 1) + 0, 10);
        const token = '自己token';

        const maxLevel = 18
        const matrixIds = Array.from({ length: maxLevel })
        for (let z = 0; z <= maxLevel; z++) {
            matrixIds[z] = (z + 1).toString()
        }
        var xyz = new Cesium.UrlTemplateImageryProvider({
           maximumLevel: 18,
            "url": "https://t" + ramdon + ".tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}&tk=" + token
            // "url": "https://t" + ramdon + ".tianditu.gov.cn/vec_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=vec&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}&tk=" + token

        })
        viewer.imageryLayers.addImageryProvider(xyz)


        viewer.scene.debugShowFramesPerSecond = true;
        viewer.scene.globe.depthTestAgainstTerrain = true;
        viewer.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(121.609356, 29.915703, 520),
            orientation: {
                heading: Cesium.Math.toRadians(351.1), // 方向
                pitch: Cesium.Math.toRadians(-71.2), // 俯仰角
                roll: Cesium.Math.toRadians(0.0) // 翻滚角
            }
        });
        var videoSrc = 'http://localhost:8888/cesium/m3u8/5m/output.m3u8';
        var options = {
            horizontalViewAngle: 60,
            verticalViewAngle: 40,
            video: "video_dom",
            viewPosition: Cesium.Cartesian3.fromDegrees(121.609028, 29.917528, 5),
            viewPositionEnd: Cesium.Cartesian3.fromDegrees(112.66669, 33.247659, 0),
        };
        v = new video(viewer, options);
        v.drawVideo();

        // 播放
        // video_dom.play();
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
                video_dom.play();
            });
        }
})().catch(function (err) {
  console.error(err);
});
