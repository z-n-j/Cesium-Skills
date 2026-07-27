/**
 * Modernized from Cesium-Examples: examples/cesiumEx/7.3.2、polyline.html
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

        // 贴地
        var entity = viewer.entities.add({
            polyline: {
                positions: Cesium.Cartesian3.fromDegreesArray([-77, 35, -80, 35, -90, 45]),
                width: 3,
                clampToGround: true,//贴地画线
            }
        });

        let polyline = entity.polyline;


        // 1、PolylineDashMaterialProperty --虚线材质
        // polyline.material = new Cesium.PolylineDashMaterialProperty({
        //     color: Cesium.Color.CYAN,
        // });

        // 2、 // PolylineGlowMaterialProperty --发光材质
        // polyline.material = new Cesium.PolylineGlowMaterialProperty({
        //     glowPower: 0.8,
        //     taperPower: 0.5,
        //     color: Cesium.Color.CYAN,
        // });

        // 3、PolylineOutlineMaterialProperty --描边材质
        polyline.material = new Cesium.PolylineOutlineMaterialProperty({
            color: Cesium.Color.CYAN,
            outlineColor: Cesium.Color.RED,
            outlineWidth: 2
        });

        // 4、PolylineArrowMaterialProperty --箭头材质
        // polyline.material = new Cesium.PolylineArrowMaterialProperty(Cesium.Color.CYAN);
})().catch(function (err) {
  console.error(err);
});
