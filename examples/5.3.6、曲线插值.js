/**
 * Modernized from Cesium-Examples: examples/cesiumEx/5.3.6、曲线插值.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 *
 */
'use strict';

(async function () {
const viewer = new Cesium.Viewer("map", {
      baseLayer: false,
            baseLayerPicker: false,
      
    });
        var xyz = new Cesium.UrlTemplateImageryProvider({
            "url": 'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN'
        })
        viewer.imageryLayers.addImageryProvider(xyz)
    viewer.scene.debugShowFramesPerSecond = true;

    var controls = [
      Cesium.Cartesian3.fromDegrees(110, 10),
      Cesium.Cartesian3.fromDegrees(111, 11),
      Cesium.Cartesian3.fromDegrees(112, 9),
      Cesium.Cartesian3.fromDegrees(114, 10),
      Cesium.Cartesian3.fromDegrees(113, 8),
    ];
    for (var i = 0; i < controls.length; i++) {
      viewer.entities.add({
        position: controls[i],
        point: {
          color: Cesium.Color.RED,
          pixelSize: 10,
        },
      });
    }

    // -----------------------直线--------------------------
    var spline = new Cesium.LinearSpline({
      times: [0.0, 0.25, 0.5, 0.75, 1],
      points: controls,
    });

    var positions = [];
    for (var i = 0; i <= 100; i++) {
      var cartesian3 = spline.evaluate(i / 100);
      positions.push(cartesian3);
      viewer.entities.add({
        position: cartesian3,
        point: {
          color: Cesium.Color.YELLOW,
          pixelSize: 6,
        },
      });
    }

    viewer.entities.add({
      name: "LinearSpline",
      polyline: {
        positions: positions,
        width: 3,
        material: Cesium.Color.GREEN,
      },
    });
    // -----------------------直线--------------------------

    // -----------------------曲线--------------------------
    // 创建CatmullRomSpline对象
    var spline = new Cesium.CatmullRomSpline({
      points: controls,
      times: [0.0, 0.25, 0.5, 0.75, 1],
    });

    // 插值100个点
    var positions = [];
    for (var i = 0; i <= 100; i++) {
      var cartesian3 = spline.evaluate(i / 100);
      positions.push(cartesian3);
      viewer.entities.add({
        position: cartesian3,
        point: {
          color: Cesium.Color.BLUE,
          pixelSize: 6,
        },
      });
    }

    // 将插值所有的点绘制成线
    viewer.entities.add({
      name: "CatmullRomSpline",
      polyline: {
        positions: positions,
        width: 3,
        material: Cesium.Color.WHITE,
      },
    });
    // -----------------------曲线--------------------------

    viewer.zoomTo(viewer.entities);
})().catch(function (err) {
  console.error(err);
});
