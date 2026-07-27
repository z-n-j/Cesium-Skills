/**
 * Modernized from Cesium-Examples: examples/cesiumEx/5.1.11、局部下雨.html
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


        viewer.camera.flyTo({
            destination: new Cesium.Cartesian3(-930635.3822360804, -5464034.592507356, 3161315.472199566),
            orientation: {
                heading: 6.126725323385694, // east, default value is 0.0 (north)
                pitch: -0.22764983413485584,    // default value (looking down)
                roll: 6.28290552999833                           // default value
            }
        });
        let obj = {
            minx: -100,
            miny: 30,
            maxx: -99.5,
            maxy: 30.5,
            dx: 15,      // 雨滴宽度
            ds: 5000,     // 雨滴数量
            sd: 50,       // 雨滴下落速度
        };

        // 创建一个 BillboardCollection 来存储所有的雨滴
        let billboardCollection = viewer.scene.primitives.add(new Cesium.BillboardCollection());
        let rainDrops = [];

        // 添加雨滴并开始更新
        addRain();

        function addRain() {
            // 通过 Turf 生成随机的雨滴位置
            let points = turf.randomPoint(obj.ds, { bbox: [obj.minx, obj.miny, obj.maxx, obj.maxy] });
            points.features.forEach((feature) => {
                let cor = feature.geometry.coordinates;
                let billboard = billboardCollection.add({
                    scaleByDistance: new Cesium.NearFarScalar(2000000, 0.8, 8000000, 0.3),
                    position: Cesium.Cartesian3.fromDegrees(cor[0], cor[1], getRandomHeight()),
                    image: './yd.jpg',
                    width: obj.dx,
                    height: obj.dx,
                });

                rainDrops.push(billboard);
            });

            // 使用请求动画帧来优化性能
            viewer.scene.postRender.addEventListener(updateRainPositions);
        }

        // 获取一个随机的雨滴高度
        function getRandomHeight() {
            return Math.floor(Math.random() * (10000 - 1000 + 1)) + 1000;
        }

        // 更新所有雨滴的位置
        function updateRainPositions() {
            rainDrops.forEach(billboard => {
                updateBillboardPosition(billboard);
            });
        }

        // 更新雨滴的高度
        function updateBillboardPosition(billboard) {
            var ellipsoid = viewer.scene.globe.ellipsoid;
            var cartographic = ellipsoid.cartesianToCartographic(billboard.position);
            var lat = Cesium.Math.toDegrees(cartographic.latitude);
            var lng = Cesium.Math.toDegrees(cartographic.longitude);
            var height = cartographic.height;

            // 如果高度小于0，则重新设置为随机高度
            if (height < 0) {
                height = getRandomHeight();
            } else {
                // 向下移动雨滴
                height -= obj.sd;
            }

            // 更新雨滴的位置
            billboard.position = Cesium.Cartesian3.fromDegrees(lng, lat, height);
        }
})().catch(function (err) {
  console.error(err);
});
