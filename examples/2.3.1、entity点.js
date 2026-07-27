/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.3.1、entity点.html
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

        viewer.terrainProvider = await Cesium.CesiumTerrainProvider.fromUrl('//data.mars3d.cn/terrain');

        // 深度监测
        viewer.scene.globe.depthTestAgainstTerrain = true;

        // http://cesium.xin/cesium/cn/Documentation1.72/LabelGraphics.html#.ConstructorOptions


        var hello = viewer.entities.add({
            name: '贴地',
            position: Cesium.Cartesian3.fromDegrees(-75.166493, 39.9060534),
            point: {
                pixelSize: 5,
                color: Cesium.Color.RED,
                outlineColor: Cesium.Color.WHITE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.TOP,
                heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
                disableDepthTestDistance: Number.POSITIVE_INFINITY,

            },
            label: {
                text: '贴地',
                font: '14pt monospace',
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.TOP,
                heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
                disableDepthTestDistance: Number.POSITIVE_INFINITY,
                showBackground: true,
                backgroundColor: Cesium.Color.WHITE
            }
        });

        var world = viewer.entities.add({
            name: '不贴地',
            position: Cesium.Cartesian3.fromDegrees(-95.166493, 39.9060534, 2000),
            point: {
                pixelSize: 5,
                color: Cesium.Color.RED,
                outlineColor: Cesium.Color.WHITE,
                outlineWidth: 2,
            },
            label: {
                text: '不贴地',
                font: '14pt monospace',
                outlineWidth: 2,
            }
        });

        // 自动计算贴地，需要等地形加载完方可
        function add() {
            viewer.camera.flyTo({
                destination: Cesium.Cartesian3.fromDegrees(-115.166493, 39.9060534, 15000.0),
                duration: 3,
                orientation: {
                    heading: Cesium.Math.toRadians(90.0), // 水平旋转，围绕Y轴，0为正北方向
                    pitch: Cesium.Math.toRadians(-90),     // 上下旋转，围绕X轴，-90为俯视地面
                    roll: 0.0                             // 视口的翻滚角度，围绕Z轴，0为不翻转
                },
                complete: () => {
                    setTimeout(() => {
                        var cartographic = Cesium.Cartographic.fromDegrees(-115.166493, 39.9060534, 10);
                        var posi = new Cesium.Cartographic(cartographic.longitude, cartographic.latitude)
                        var height = viewer.scene.globe.getHeight(posi)
                        console.log(height)

                        var haha = viewer.entities.add({
                            name: '自动计算贴地',
                            position: Cesium.Cartesian3.fromDegrees(-115.166493, 39.9060534, height + 0.1),
                            point: {
                                pixelSize: 5,
                                color: Cesium.Color.RED,
                                outlineColor: Cesium.Color.WHITE,
                                outlineWidth: 2,
                                verticalOrigin: Cesium.VerticalOrigin.TOP,
                                disableDepthTestDistance: Number.POSITIVE_INFINITY,
                            },
                            label: {
                                text: '自动计算贴地',
                                font: '14pt monospace',
                                outlineWidth: 2,
                                verticalOrigin: Cesium.VerticalOrigin.TOP,
                                disableDepthTestDistance: Number.POSITIVE_INFINITY,
                            }
                        });
                    }, 1000)
                }
            });
        }




        // 修改值和属性
        hello.label.text = '我是贴地的'
        hello.label.fillColor = Cesium.Color.RED
        // hello.position =  Cesium.Cartesian3.fromDegrees(-100, 39.9060534)
})().catch(function (err) {
  console.error(err);
});
