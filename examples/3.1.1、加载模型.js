/**
 * Modernized from Cesium-Examples: examples/cesiumEx/3.1.1、加载模型.html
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

        const tileset = await Cesium.Cesium3DTileset.fromUrl("./data/tileset.json");

        tileset.debugShowBoundingVolume = true; // 显示包围盒
        
                viewer.scene.primitives.add(tileset);
                viewer.zoomTo(tileset)



        tileset.tileLoad.addEventListener(function (tile) {
            console.log(tile)
            for (let index = 0; index < tile.content.featuresLength; index++) {
                console.log(tile.content.getFeature(index))
                // let prpo = tile.content.getFeature(index).getProperty('属性名')
            }
        })

        // 模型删除
        // viewer.scene.primitives.remove(tileset)
        // viewer.scene.primitives.removeAll()


        const highlighted = {
            feature: undefined,
            originalColor: new Cesium.Color()
        };

        // 设置屏幕空间事件处理器（鼠标点击事件）
        viewer.screenSpaceEventHandler.setInputAction(function onLeftClick(event) {
            // 通过鼠标点击位置获取选中的要素
            const pickedFeature = viewer.scene.pick(event.position);

            // 如果之前有高亮要素，则恢复其原始颜色
            if (Cesium.defined(highlighted.feature)) {
                highlighted.feature.color = highlighted.originalColor;
                highlighted.feature = undefined;
            }

            // 如果未选中任何要素，则直接返回
            if (!Cesium.defined(pickedFeature)) {
                return;
            }

            // 存储当前选中要素的原始颜色，并应用新的高亮颜色
            highlighted.feature = pickedFeature;
            if (Cesium.defined(pickedFeature.color)) { // 确保feature有color属性
                Cesium.Color.clone(pickedFeature.color, highlighted.originalColor);
                pickedFeature.color = Cesium.Color.YELLOW; // 设置为高亮颜色，例如黄色
            }
        }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
})().catch(function (err) {
  console.error(err);
});
