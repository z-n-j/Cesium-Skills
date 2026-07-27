/**
 * Modernized from Cesium-Examples: examples/cesiumEx/1.13、地表透明度.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./jquery-1.8.3.min.js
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

        class undergroundmodes {
            constructor(option) {
                this.viewer = option.viewer;
                this.options = option;
                this.viewer = viewer;
                this.config = {
                    enableCollisionDetection: false,
                    NearFarScalar: new Cesium.NearFarScalar(500.0, 0.0, 1000.0, 1.0),
                    translucencyEnabled: true,
                    fadeByDistance: true,
                    alpha: 0.1
                };
                this.config = Object.assign(this.config, this.options);
                this.config.ecd = this.viewer.scene.screenSpaceCameraController.enableCollisionDetection;
                //透明度
                var alpha = Number(this.options.alpha ? this.options.alpha : 0.5);
                alpha = !isNaN(alpha) ? alpha : 1.0;
                alpha = Cesium.Math.clamp(alpha, 0.0, 1.0);
                this.config.alpha = alpha;
                this.viewer.scene.screenSpaceCameraController.enableCollisionDetection = this.config.enableCollisionDetection;
                //地下模式展示的相机范围
                this.viewer.scene.globe.translucency.frontFaceAlphaByDistance = this.config.NearFarScalar;
                this.update();
            }

            update() {
                //半透明启用
                this.viewer.scene.globe.translucency.enabled = this.config.translucencyEnabled;
                //按距离淡入
                this.viewer.scene.globe.translucency.frontFaceAlphaByDistance.nearValue = this.config.alpha;
                this.viewer.scene.globe.translucency.frontFaceAlphaByDistance.farValue = this.config.fadeByDistance ?
                    1.0 :
                    this.config.alpha;
            }
            //改变半透明启用
            changeTranslucencyEnabled(enabled) {
                if (enabled != undefined) {
                    this.config.translucencyEnabled = enabled;
                    this.update();
                }
            }
            //改变是否按距离淡入
            changeFadeByDistance(fadeByDistance) {
                if (fadeByDistance != undefined) {
                    this.config.fadeByDistance = fadeByDistance;
                    this.update();
                }
            }
            //改变地表透明度
            changeAlpha(alpha) {
                if (alpha != undefined) {
                    this.config.alpha = alpha;
                    this.update();
                }
            }
        }

        var undergroundmode = new undergroundmodes({
            viewer: viewer
        });

        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;


        // 加载单张图片
        var imageryProvider = new Cesium.SingleTileImageryProvider({
            "url": "./word.jpg",
            id: '1'
        })
        viewer.imageryLayers.addImageryProvider(imageryProvider)

        $("#inp").change(() => {
            let v = Number($("#inp").val());

            // // //改变半透明启用
            // undergroundmode.changeTranslucencyEnabled(true);
            // // //改变是否按距离淡入
            // undergroundmode.changeFadeByDistance(true);
            // // //改变地表透明度
            undergroundmode.changeAlpha(v);

            // 先把所有的影像图层的透明度设置为0
            viewer.imageryLayers._layers.forEach(layer => {
                layer.alpha = v;
            });
            viewer.scene.globe.baseColor = new Cesium.Color(0, 0, 0, 0);
        })
})().catch(function (err) {
  console.error(err);
});
