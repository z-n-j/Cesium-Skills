/**
 * Modernized from Cesium-Examples: examples/cesiumEx/7.1.0、Primitive.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 *
 */
'use strict';

(async function () {
Cesium.Ion.defaultAccessToken =
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJjOWM5N2FlYy0wNTIyLTRhZDAtYTM2Yi04ZGEzYzMzNTRjYmQiLCJpZCI6NTcwNzEsImlhdCI6MTYyMjAxMjY3MH0.IRCEryIGGPZeCGqJ8lpMESuZO9DTIlLnF-WS-w9YYzc";
        const viewer = new Cesium.Viewer("map", {
              baseLayer: false,
            baseLayerPicker: false,
            
        });
        
        var xyz = new Cesium.UrlTemplateImageryProvider({
            "url": 'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN'
        })
        viewer.imageryLayers.addImageryProvider(xyz)
        viewer.scene.debugShowFramesPerSecond = true;
        viewer.scene.globe.depthTestAgainstTerrain = true;

        /* 
            ----------------------------------Material-----------------------------
        */

        // Primitive对象的自定义可视化，Cesium为其提供了Appearance和Material对象。
        // 其中，Material只负责片段着色器中材质部分的代码，
        // 而Appearance负责该Primitive整个Shader的代码，包括顶点着色器和片段着色器两个部分。
        // 可以理解为Appearance为Material之上的又一层封装，负责将Material赋给对应的Primitive对象。

        // Appearance中的属性值Materia的三种创建方式
        // 1、Material.fromType
        // 2、new Cesium.Material()
        // 3、fabric

        /*
            var appearance = new Cesium.MaterialAppearance();
            viewer.scene.primitives.add(
                new Cesium.Primitive({
                    geometryInstances: instances,
                    appearance: appearance
                }));
            
            //  1、Material.fromType 
            appearance.material = Cesium.Material.fromType('Color');
            appearance.material.uniforms.color = new Cesium.Color(1.0, 1.0, 0.0, 1.0);

            // 2、new Cesium.Material()
            appearance.material = new Cesium.Material();

            //  3、fabric
            appearance.material = new Cesium.Material({
                fabric: {
                    type: 'Color',
                    uniforms: {
                        color: new Cesium.Color(1.0, 1.0, 0.0, 1.0)
                    },
                    source: fs
                }
            });
        */

        let source = `czm_material czm_getMaterial(czm_materialInput materialInput)
            {
                czm_material material = czm_getDefaultMaterial(materialInput);
                vec2 st = materialInput.st;
                vec4 colorImage = texture(image, vec2(fract((st.s - speed * czm_frameNumber * 0.001)), st.t));
                material.alpha = colorImage.a * color.a;
                material.diffuse = color.rgb;
                return material;
        }`;
        
        let material = new Cesium.Material({
            fabric: {
                uniforms: {
                    color: Cesium.Color.fromCssColorString('#7ffeff'),
                    image: "./line1.png",
                    speed: 10,
                },
                source: source,
            },
            translucent: function () {
                return true
            },
        });

        var appearance = new Cesium.PolylineMaterialAppearance();
        appearance.material = material;

        viewer.scene.primitives.add(
            new Cesium.Primitive({
                geometryInstances: new Cesium.GeometryInstance({
                    geometry: new Cesium.PolylineGeometry({
                        positions: Cesium.Cartesian3.fromDegreesArray([
                            -112, 36,
                            -100, 38,
                            -90, 42
                        ]),
                        width: 5.0,
                    }),
                }),
                appearance: appearance
            })
        );
})().catch(function (err) {
  console.error(err);
});
