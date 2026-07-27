/**
 * Modernized from Cesium-Examples: examples/cesiumEx/8.1.1、叠加分析.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./turf.min.js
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

        // Cesium地形
        viewer.terrainProvider = await Cesium.CesiumTerrainProvider.fromUrl('//data.mars3d.cn/terrain');
        // 深度监测
        viewer.scene.globe.depthTestAgainstTerrain = true;

        let arr1 = [
            [117.182288, 31.854164],
            [117.210254, 31.878324],
            [117.238229, 31.855796],
            [117.242307, 31.826109],
            [117.177277, 31.821475],
            [117.182288, 31.854164]
        ]

        let arr2 = [
            [117.267046, 31.842971],
            [117.20963, 31.840323],
            [117.230646, 31.787122],
            [117.28833, 31.799624],
            [117.267046, 31.842971]
        ]

        let redPolygon = viewer.entities.add({
            polygon: {
                hierarchy: Cesium.Cartesian3.fromDegreesArray(arr1.flat()),
                material: Cesium.Color.RED.withAlpha(0.5),
            }
        });

        let redPolygon2 = viewer.entities.add({
            polygon: {
                hierarchy: Cesium.Cartesian3.fromDegreesArray(arr2.flat()),
                material: Cesium.Color.GREEN.withAlpha(0.5),
            }
        });

        var poly1 = turf.polygon([arr1]);
        var poly2 = turf.polygon([arr2]);

        var intersection = turf.intersect(poly1, poly2);

        var promise = Cesium.GeoJsonDataSource.load(intersection, {
            clampToGround: true,
            fill: Cesium.Color.BLUE
        });
        promise.then(function (dataSource) {
            viewer.dataSources.add(dataSource);
        });

        var area = turf.area(intersection);


        var hello = viewer.entities.add({
            position: Cesium.Cartesian3.fromDegrees(117.225959, 31.835235),
            label: {
                color: Cesium.Color.WHITE,
                font: '18px',
                outlineColor: Cesium.Color.WHITE,
                text: '相交部分\n'+area+'M²',
                verticalOrigin: Cesium.VerticalOrigin.TOP,
                heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
                disableDepthTestDistance: Number.POSITIVE_INFINITY,
                outlineWidth: 2,
            }
        });

        viewer.flyTo(promise);
})().catch(function (err) {
  console.error(err);
});
