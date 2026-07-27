/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.3.10、entityCollection.html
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

        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;

        let myEntityCollection = new Cesium.CustomDataSource("clickEntityCollection");
        viewer.dataSources.add(myEntityCollection);

        var entity1 = new Cesium.Entity({
            id: 'Entity1',
            name: 'Entity1',
            position: Cesium.Cartesian3.fromDegrees(-100, 40),
            billboard: {
                image: './icon.png',
                width: 32,
                height: 32,
            },
            label: {
                text: '1号指挥所',
                font: '19px sans-serif',
            }
        });

        myEntityCollection.entities.add(entity1);

        // 移除
        // myEntityCollection.entities.remove(entity1)


        // add(entity): 向EntityCollection中添加实体对象。
        // remove(entity): 从EntityCollection中移除实体对象。
        // removeAll(): 移除所有实体对象。
        // get(index): 返回指定索引处的实体对象。
        // getLength(): 返回EntityCollection中实体对象的数量。
        // getOrCreateEntity(id): 返回指定ID的实体对象，如果不存在则创建一个新的实体对象并返回。
        // getById(id): 返回指定ID的实体对象，如果不存在则返回undefined。
        // contains(entity): 判断EntityCollection中是否包含指定的实体对象。
        // raiseToTop(entity): 将指定的实体对象移动到EntityCollection的顶部，使其显示在其他实体对象之上。
})().catch(function (err) {
  console.error(err);
});
