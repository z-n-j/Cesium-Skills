/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.3.22、切换2维bug.html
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

    viewer.camera.setView({
      destination: Cesium.Cartesian3.fromDegrees(-95, 40, 2000000),
    });

    function to2() {
      viewer.scene.mode = 2
    }
    function to3() {
      viewer.scene.mode = 3
    }

    // 有事！！！
    var billboard = viewer.entities.add({
      position: Cesium.Cartesian3.fromDegrees(-100, 40),
      billboard: {
        image: './icon.png',
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND, // 贴附地面
        scale: 1,
        show: true,
        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        width: 32,
        height: 32,
      }
    });

    // 没事！！！
    const billboardCollection = viewer.scene.primitives.add(
      new Cesium.BillboardCollection()
    );
    billboardCollection.add({
      position: Cesium.Cartesian3.fromDegrees(-90, 40),
      image: './icon.png',
      width: 32,
      height: 32,
    });
})().catch(function (err) {
  console.error(err);
});
