/**
 * Modernized from Cesium-Examples: examples/cesiumEx/7.1.6、Primitive.html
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
        viewer.scene.globe.depthTestAgainstTerrain = true;


        const boxGeometry = Cesium.BoxGeometry.fromDimensions({
            vertexFormat: Cesium.VertexFormat.POSITION_NORMAL_AND_ST,
            dimensions: new Cesium.Cartesian3(400000.0, 300000.0, 500000.0),
        })
        const boxModelMatrix = Cesium.Matrix4.multiplyByTranslation(
            Cesium.Transforms.eastNorthUpToFixedFrame(Cesium.Cartesian3.fromDegrees(-100, 35)),
            new Cesium.Cartesian3(0.0, 0.0, 500000 * 0.5),
            new Cesium.Matrix4()
        )
        const boxGeometryInstance = new Cesium.GeometryInstance({
            geometry: boxGeometry,
            modelMatrix: boxModelMatrix,
        })

        const shader = `czm_material czm_getMaterial(czm_materialInput materialInput) {
            czm_material material = czm_getDefaultMaterial(materialInput);
            material.diffuse = vec3(0.8, 0.2, 0.1);
            material.specular = 3.0;
            material.shininess = 0.8;
            material.alpha = 0.6;
            return material;
        }`
        const appearance = new Cesium.MaterialAppearance({
            material: new Cesium.Material({
                fabric: {
                    source: shader
                }
            }),
        })

        viewer.scene.primitives.add(
            new Cesium.Primitive({
                geometryInstances: boxGeometryInstance,
                appearance: appearance,
            })
        )
})().catch(function (err) {
  console.error(err);
});
