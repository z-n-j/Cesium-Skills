/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.3.5、海量图标.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./turf.min.js
 *   - https://unpkg.com/axios/dist/axios.min.js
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

        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;

        // -------------billboardCollection方式加载-----------
        // 本质就是PrimitiveCollection
        // https://cesium.com/learn/cesiumjs/ref-doc/PrimitiveCollection.html
        // pointPrimitiveCollection（点集合）
        // labelCollection（label 集合）

        var points = turf.randomPoint(50000, { bbox: [-180, -90, 180, 90] })
        const billboardCollection = viewer.scene.primitives.add(
            new Cesium.BillboardCollection()
        );
        points.features.forEach((k) => {
            let cor = k.geometry.coordinates;
            billboardCollection.add({
                //根据距离缩放
                scaleByDistance: new Cesium.NearFarScalar(2000000, 1, 8000000, 0.1),
                position: Cesium.Cartesian3.fromDegrees(cor[0], cor[1]),
                image: './icon.png',
                width: 32,
                height: 32,
            });
        })


        // -------------entityCollection方式加载，不推荐-----------
        // var points = turf.randomPoint(10000, { bbox: [-180, -90, 180, 90] })
        // let myEntityCollection = new Cesium.CustomDataSource("clickEntityCollection");
        // viewer.dataSources.add(myEntityCollection);

        // points.features.forEach((k) => {
        //     let cor = k.geometry.coordinates;
        //     var entity2 = new Cesium.Entity({
        //         position: Cesium.Cartesian3.fromDegrees(cor[0], cor[1]),
        //         billboard: {
        //             image: './icon.png',
        //             width: 32,
        //             height: 32,
        //         }
        //     });
        //     myEntityCollection.entities.add(entity2);
        // })


        // axios.get('./weibo.json')//读取区域json
        //     .then((response) => {
        //         response.data[0].forEach((k) => {
        //             let cor = k.geoCoord;
        //             billboardCollection.add({
        //                 //根据距离缩放
        //                 scaleByDistance: new Cesium.NearFarScalar(2000000, 1, 8000000, 0.1),
        //                 position: Cesium.Cartesian3.fromDegrees(cor[0], cor[1]),
        //                 image: './icon.png',
        //                 width: 12,
        //                 height: 12,
        //             });
        //         })
        //     })
})().catch(function (err) {
  console.error(err);
});
