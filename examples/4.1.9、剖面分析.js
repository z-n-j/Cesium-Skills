/**
 * Modernized from Cesium-Examples: examples/cesiumEx/4.1.9、剖面分析.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./turf.min.js
 *   - ./latlng.js
 *   - ./echarts/5.4.3/echarts.min.js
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
        // 深度监测
        viewer.scene.globe.depthTestAgainstTerrain = true;

        // 加载默认地形
          viewer.terrainProvider = await Cesium.CesiumTerrainProvider.fromUrl('//data.mars3d.cn/terrain');

        viewer.camera.flyTo({
            destination: Cesium.Rectangle.fromDegrees(90, 30, 92, 32),
            duration: 3,
            complete: () => {
                setTimeout(() => {
                    initPM();
                }, 10000)
            }
        });

        `
        实现思路：
            插值获取不同点的高度
            1、cesium插值 Cesium.Math.lerp
            2、turf插值 https://turfjs.fenxianglu.cn/category/misc/lineChunk.html
        `

        function initPM() {
            initLabel();

            let arr = [[90.5, 30.5], [91, 31], [91.5, 31.5], [90.5, 31.5]];

            let arr2 = [];
            let arr3 = [];
            let step = 100;

            arr.forEach((ele, index) => {

                for (var i = 0; i < step; ++i) {

                    if (index < arr.length - 1) {
                        let offset = i / (step - 1);

                        let startx = arr[index][0]
                        let starty = arr[index][1]
                        let endx = arr[index + 1][0]
                        let endy = arr[index + 1][1]

                        var lon = Cesium.Math.lerp(startx, endx, offset);
                        var lat = Cesium.Math.lerp(starty, endy, offset);

                        var cartographic = Cesium.Cartographic.fromDegrees(lon, lat);
                        var posi = new Cesium.Cartographic(cartographic.longitude, cartographic.latitude)
                        var height = viewer.scene.globe.getHeight(posi)

                        arr2.push([lon, lat])

                        var length = 0
                        if (arr2.length > 1) {
                            var line = turf.lineString(arr2);
                            length = turf.length(line, { units: 'miles' });
                        }

                        arr3.push([lon, lat, height, length])

                    }
                }

            })

            console.log(arr3)
            initCharts(arr3)
        }

        function initCharts(arr3) {
            var myChart = echarts.init(document.getElementById('menu'));
            let name = []
            let data = []
            arr3.forEach((k) => {
                name.push(k[3])
                data.push(k[2])
            })
            var option = {
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: name
                },
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        label: {
                            backgroundColor: '#6a7985'
                        }
                    }
                },
                yAxis: {
                    type: 'value'
                },
                series: [
                    {
                        data: data,
                        type: 'line',
                        areaStyle: {}
                    }
                ]
            };

            // 使用刚指定的配置项和数据显示图表。
            myChart.setOption(option);
        }

        function initLabel() {

            viewer.entities.add({
                name: '起点',
                position: Cesium.Cartesian3.fromDegrees(90.5, 30.5),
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
                    text: '起点',
                    font: '14pt monospace',
                    outlineWidth: 2,
                    verticalOrigin: Cesium.VerticalOrigin.TOP,
                    heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
                    disableDepthTestDistance: Number.POSITIVE_INFINITY,
                }
            });

            viewer.entities.add({
                name: '终点',
                position: Cesium.Cartesian3.fromDegrees(90.5, 31.5),
                point: {
                    pixelSize: 10,
                    color: Cesium.Color.RED,
                    outlineColor: Cesium.Color.WHITE,
                    outlineWidth: 2,
                    verticalOrigin: Cesium.VerticalOrigin.TOP,
                    heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
                    disableDepthTestDistance: Number.POSITIVE_INFINITY,
                },
                label: {
                    text: '终点',
                    font: '14pt monospace',
                    outlineWidth: 2,
                    verticalOrigin: Cesium.VerticalOrigin.TOP,
                    heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
                    disableDepthTestDistance: Number.POSITIVE_INFINITY,
                }
            });

            viewer.entities.add({
                polyline: {
                    positions: Cesium.Cartesian3.fromDegreesArray([90.5, 30.5, 91, 31, 91.5, 31.5, 90.5, 31.5]),
                    width: 3,
                    material: Cesium.Color.RED,
                    clampToGround: true,
                }
            });

        }
})().catch(function (err) {
  console.error(err);
});
