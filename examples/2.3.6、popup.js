/**
 * Modernized from Cesium-Examples: examples/cesiumEx/2.3.6、popup.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./popup.js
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

            }
        });

        //弹窗
        var popup = new Popup({
            viewer: viewer,
            className: "bx-popup-ctn2"
        });

        popup.add({
            geometry: Cesium.Cartesian3.fromDegrees(-75.166493, 39.9060534),
            content: {
                header: "数据点",
                content: `
              <div><span>监控名称：</span><span>中国银行(银河三路店)</span></div>
              <div><span>监控编号：</span><span>${parseInt(Math.random() * 100)}</span></div>
              <div><span>监控类型：</span><span>固定枪机</span></div>
              <div><span>监控状态：</span><span>在线</span></div>
                  `
            },
            isclose: true
        });

        var p2 = popup.add({
            geometry: Cesium.Cartesian3.fromDegrees(-100, 30),
            content: {
                header: "数据点2",
                content: `
              <div><span>监控名称：</span><span>中国银行(银河2路店)</span></div>
              <div><span>监控编号：</span><span>${parseInt(Math.random() * 100)}</span></div>
              <div><span>监控类型：</span><span>固定枪机</span></div>
              <div><span>监控状态：</span><span>在线</span></div>
                  `
            },
            isclose: true
        });


        //弹窗
        var popup2 = new Popup({
            viewer: viewer,
            className: "bx-popup-ctn2",
            html: function (header, content) {
                return `
            <div class="divpoint-wrap">
            <div class="divpoint-center">
            <div class="bx-popup-content-ctn" >
            <div class="bx-popup-content" >
            ${content}
            </div>
            </div>
            </div>
            </div>
            <div class="directional"></div>
            `;
            }
        });
        var p3 = popup2.add({
            geometry: Cesium.Cartesian3.fromDegrees(-80, 0),
            content: {
                content: `
              <div><span>监控名称：</span><span>中国银行(银河三路店)</span></div>
              <div><span>监控编号：</span><span>${parseInt(Math.random() * 100)}</span></div>
              <div><span>监控类型：</span><span>固定枪机</span></div>
              <div><span>监控状态：</span><span>在线</span></div>
                  `
            },
            isclose: false
        });
})().catch(function (err) {
  console.error(err);
});
