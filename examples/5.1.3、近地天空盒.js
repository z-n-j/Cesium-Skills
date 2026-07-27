/**
 * Modernized from Cesium-Examples: examples/cesiumEx/5.1.3、近地天空盒.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./skyBoxOnGround.js
 *   - ./SkyBox.js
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
        viewer.scene.globe.depthTestAgainstTerrain = true;

        viewer.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(-95.166493, 39.9060534, 20000)
        });

        viewer.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(-95.166493, 39.9060534, 3336.6),
             orientation: {
                heading: Cesium.Math.toRadians(351.2), // 水平旋转，围绕Y轴，0为正北方向
                pitch: Cesium.Math.toRadians( -6.7),     // 上下旋转，围绕X轴，-90为俯视地面
                roll: 0.0                             // 视口的翻滚角度，围绕Z轴，0为不翻转
            },
        });

        //设置天空盒
        var skyBox = new SkyBox(viewer);
        //天空盒
        // skyBox.customSkyBox({
        //     positiveX: './SkyBox/tycho2t3_80_px.jpg',
        //     negativeX: './SkyBox/tycho2t3_80_mx.jpg',
        //     positiveY: './SkyBox/tycho2t3_80_py.jpg',
        //     negativeY: './SkyBox/tycho2t3_80_my.jpg',
        //     positiveZ: './SkyBox/tycho2t3_80_pz.jpg',
        //     negativeZ: './SkyBox/tycho2t3_80_mz.jpg'
        // });


        // //近地天空盒
        skyBox.SkyBoxOnGround({
            sources: {
                positiveX: './SkyBox/Right.jpg',
                negativeX: './SkyBox/Left.jpg',
                positiveY: './SkyBox/Front.jpg',
                negativeY: './SkyBox/Back.jpg',
                positiveZ: './SkyBox/Up.jpg',
                negativeZ: './SkyBox/Down.jpg'
            }
        });
})().catch(function (err) {
  console.error(err);
});
