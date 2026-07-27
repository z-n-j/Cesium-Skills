/**
 * Modernized from Cesium-Examples: examples/cesiumEx/5.3.7、圆锥体.html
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

    // http://cesium.xin/cesium/cn/Documentation1.95/CylinderGraphics.html#.ConstructorOptions

    const cylinderEntity = new Cesium.Entity({
      position: Cesium.Cartesian3.fromDegrees(-100, 30, 150),
      cylinder: {
        material: Cesium.Color.fromCssColorString("rgba(255,240,0, 0.35)"),
        length: 100, //圆柱体的长度
        topRadius: 0, //顶部半径
        bottomRadius: 30,
      }
    })
    viewer.entities.add(cylinderEntity);

    var position = Cesium.Cartesian3.fromDegrees(-100.001, 30, 150);
    var heading = Cesium.Math.toRadians(0);
    var pitch = Cesium.Math.toRadians(120);
    var roll = Cesium.Math.toRadians(0);
    var hpr = new Cesium.HeadingPitchRoll(heading, pitch, roll);
    var orientation = Cesium.Transforms.headingPitchRollQuaternion(
      position,
      hpr
    );
    const cylinderEntity1 = new Cesium.Entity({
      position: position,
      orientation: orientation,
      cylinder: {
        fill: false,
        outline: true,
        outlineWidth: 5,
        outlineColor: Cesium.Color.fromCssColorString("rgba(255,240,0, 0.35)"),
        length: 100, //圆柱体的长度
        topRadius: 0, //顶部半径
        bottomRadius: 30,
      }
    })
    viewer.entities.add(cylinderEntity1);

    viewer.flyTo(viewer.entities)
})().catch(function (err) {
  console.error(err);
});
