/**
 * Modernized from Cesium-Examples: examples/cesiumEx/7.0.0、Material和MaterialProperty.html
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

        // Entity -> MaterialProperty
        // Primitive -> appearance(Material)

        // 1、Material类专为Appearance类而生，用于修改Primitive的几何对象材质。
        // 2、MaterialProperty类专为Entity类而生，用于修改Entity的几何对象材质。


        // -------------------------------------------------------------------Material----------------------------------------------------------------------
        // 使用Fabric JSON定义材质
        const material = new Cesium.Material({
            fabric: {
                type: "Color",  // 内置材质类型
                uniforms: {
                    color: new Cesium.Color(1.0, 1.0, 0.0, 1.0) // 黄色
                }
            }
        });

        // 或使用内置简写
        // const material = Cesium.Material.fromType("Color", {
        //   color: Cesium.Color.RED
        // });

        const primitive = new Cesium.Primitive({
            geometryInstances: new Cesium.GeometryInstance(
                {
                    id: 'polygon',
                    geometry: new Cesium.PolygonGeometry({
                        polygonHierarchy: new Cesium.PolygonHierarchy(
                            Cesium.Cartesian3.fromDegreesArray([
                                -115.0, 37.0,
                                -115.0, 32.0,
                                -102.0, 31.0,
                                -102.0, 35.0
                            ])
                        ),
                    })
                }
            ),
            appearance: new Cesium.MaterialAppearance({
                material: material
            })
        });

        viewer.scene.primitives.add(primitive);
        // -------------------------------------------------------------------Material----------------------------------------------------------------------


        // -------------------------------------------------------------------MaterialProperty----------------------------------------------------------------------
        let entity = viewer.entities.add({
            polygon: {
                hierarchy: Cesium.Cartesian3.fromDegreesArray([
                    -108.0,
                    42.0,
                    -100.0,
                    42.0,
                    -104.0,
                    40.0,
                ]),
            }
        });

        entity.polygon.material = new Cesium.ImageMaterialProperty({
            image: './icon.png',
            repeat: new Cesium.Cartesian2(10, 5),
            transparent: true
        });
        // -------------------------------------------------------------------MaterialProperty----------------------------------------------------------------------
})().catch(function (err) {
  console.error(err);
});
