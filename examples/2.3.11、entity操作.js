/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.3.11、entity操作.html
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

        // add、remove、removeById、removeAll

        var hello = viewer.entities.add({
            name: '贴地',
            id: 'test',
            position: Cesium.Cartesian3.fromDegrees(-75, 39),
            label: {
                text: '贴地',
                font: '14pt monospace',
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.TOP,
                heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
                disableDepthTestDistance: Number.POSITIVE_INFINITY,
                showBackground: true,
                backgroundColor: Cesium.Color.WHITE,
                fillColor: Cesium.Color.RED
            }
        });

        var entity1 = viewer.entities.getById('test');

        // viewer.entities.remove(hello); //通过对象删除
        // viewer.entities.remove(entity1);   //通过id删除
        // viewer.entities.removeById("test"); //通过id删除
        // viewer.entities.removeAll();   //删除所有
})().catch(function (err) {
  console.error(err);
});
