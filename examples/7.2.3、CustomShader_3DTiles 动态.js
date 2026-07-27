/**
 * Modernized from Cesium-Examples: examples/cesiumEx/7.2.3、CustomShader_3DTiles 动态.html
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

        /*
            1. 顶点着色器（Vertex Shader）坐标变换、传递数据给片段着色器、动态变形
            2. 片段着色器（Fragment Shader）计算颜色、应用光照、后处理效果
        */
        const customShader = new Cesium.CustomShader({
            uniforms: {
                u_height: {
                    type: Cesium.UniformType.FLOAT,
                    value: 10.0
                },
            },
            fragmentShaderText: `

                void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) {
                  float height = fsInput.attributes.positionMC.y;

                  vec3 lowColor = vec3(0.0, 0.0, 1.0); // 蓝色
                  vec3 highColor = vec3(1.0, 0.0, 0.0); // 红色
                  if(height > u_height){
                      material.diffuse = lowColor;
                  }else{
                    material.diffuse = highColor;
                  }

                }
            `,
        });

        const tileset = await Cesium.Cesium3DTileset.fromUrl("./data/tileset.json", { customShader: customShader });

        
                viewer.scene.primitives.add(tileset);
                viewer.zoomTo(tileset)
                setInterval(() => {
                    if (customShader.uniforms.u_height.value == 100) {
                        customShader.uniforms.u_height.value = 10;
                    }
                    if (customShader.uniforms.u_height.value < 100) {
                        customShader.uniforms.u_height.value += 3;
                    }
                }, 100)
})().catch(function (err) {
  console.error(err);
});
