/**
 * Modernized from Cesium-Examples: examples/cesiumEx/7.2.2、简易入门2.html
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



        //具体可见 cesium.com/learn/cesiumjs/ref-doc/Material.html
        const MaterialType = "CustomMaterialType";

        function CustomMaterialProperty(options) {
            this._definitionChanged = new Cesium.Event();

            //options参数接收材质参数
        }
        Object.defineProperties(CustomMaterialProperty.prototype, {
            isConstant: {
                get: function () {
                    return false;
                },
            },
            definitionChanged: {
                get: function () {
                    return this._definitionChanged;
                },
            },
        });
        CustomMaterialProperty.prototype.getType = function (time) {
            return MaterialType;
        };
        CustomMaterialProperty.prototype.getValue = function (time, result) {
            if (!Cesium.defined(result)) {
                result = {};
            }
            //将材质参数设置到result对象后返回
            return result;
        };
        CustomMaterialProperty.prototype.equals = function (other) {
            return (
                this === other || //
                (other instanceof CustomMaterialProperty
                    //&& //判断两个材质对象是否相等 如果类型一致且参数都相同表示相等
                )
            );
        };
})().catch(function (err) {
  console.error(err);
});
