/**
 * Modernized from Cesium-Examples: examples/cesiumEx/7.3.1、polygon.html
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


        let entity = viewer.entities.add({
            polygon: {
                hierarchy: Cesium.Cartesian3.fromDegreesArray([
                    -115.0,
                    37.0,
                    -115.0,
                    32.0,
                    -102.0,
                    31.0,
                    -102.0,
                    35.0,
                ]),
            }
        });

        let polygon = entity.polygon;

        // 1、ColorMaterialProperty --颜色材质
        // polygon.material = Cesium.Color.RED;

        // 2、ImageMaterialProperty --图片材质
        // polygon.material = new Cesium.ImageMaterialProperty({
        //     image: './icon.png',
        //     repeat: new Cesium.Cartesian2(10,5),
        //     transparent: true
        // });

        // 3、GridMaterialProperty --网格材质
        // polygon.material = new Cesium.GridMaterialProperty({
        //     color: Cesium.Color.BLUE,
        //     cellAlpha: 0.1,
        //     lineCount: new Cesium.Cartesian2(8, 8),
        //     lineThickness: new Cesium.Cartesian2(1.0, 1.0),
        //     lineOffset: new Cesium.Cartesian2(0.0, 0.0),
        // })

        // 4、StripeMaterialProperty --条纹材质
        // polygon.material = new Cesium.StripeMaterialProperty({
        //     evenColor: Cesium.Color.WHITE,
        //     oddColor: Cesium.Color.RED,
        //     repeat: 32,
        //     offset: 20,
        //     orientation: Cesium.StripeOrientation.VERTICAL,
        // });

        // 5、CheckerboardMaterialProperty --棋盘格材质
        // polygon.material = new Cesium.CheckerboardMaterialProperty({
        //     evenColor: Cesium.Color.WHITE,
        //     oddColor: Cesium.Color.BLUE,
        //     repeat: new Cesium.Cartesian2(10, 10),
        // });
})().catch(function (err) {
  console.error(err);
});
