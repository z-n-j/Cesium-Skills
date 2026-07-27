/**
 * Modernized from Cesium-Examples: examples/cesiumEx/9.1.4、自定义瓦片请求.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 *
 */
'use strict';

(async function () {
window.viewer = new Cesium.Viewer('map', {
            baseLayer: false,
            baseLayerPicker: false,
        });
        var xyz = new Cesium.UrlTemplateImageryProvider({
            "credit": "安徽",
            "url": 'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN'
        })
        viewer.imageryLayers.addImageryProvider(xyz)

        class CustomImageryProvider extends Cesium.UrlTemplateImageryProvider {
            constructor(options = {}) {
                super(options)
            }
            requestImage(x, y, level, request) {
                const rectangle = this._tilingScheme.tileXYToRectangle(x, y, level);
                const west = Cesium.Math.toDegrees(rectangle.west);
                const south = Cesium.Math.toDegrees(rectangle.south);
                const east = Cesium.Math.toDegrees(rectangle.east);
                const north = Cesium.Math.toDegrees(rectangle.north);

                // 2. 构建带bbox参数的请求URL（格式需与服务器约定）
                // 示例URL：/api/image?bbox=west,south,east,north&format=png
                const bbox = [west, south, east, north].join(',');
                console.log(level, '-------------', x, y)
                console.log(bbox)
                return Promise.resolve();
            }
        }

        const imageryProvider = new CustomImageryProvider({
            url: '你的实际地图URL', // 需要替换为真实URL
            minimumLevel: 1,
            maximumLevel: 18, // 通常最大级别不会到111
        });

        let layer = viewer.imageryLayers.addImageryProvider(imageryProvider);
})().catch(function (err) {
  console.error(err);
});
