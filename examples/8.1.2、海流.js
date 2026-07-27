/**
 * Modernized from Cesium-Examples: examples/cesiumEx/8.1.2、海流.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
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
        viewer.scene.debugShowFramesPerSecond = true;

        // 加载底图
        var xyz = new Cesium.UrlTemplateImageryProvider({
            "url": './ocean/SeaSpeed_202307271200/{z}/{x}/{y}.png'
        })
        viewer.imageryLayers.addImageryProvider(xyz)


        // 加载洋流
        import LayerOceanCurrent from "./ocean/layers/LayerOceanCurrent/LayerOceanCurrent.js"
        console.log(LayerOceanCurrent)

        let seaWave = new LayerOceanCurrent({});
        axios({
            method: "get",
            url: "./ocean/SeawaveDirection_202307251200_0200.json",
        }).then((res) => {
            seaWave.load(res.data.data);
            seaWave.addToMap(viewer);
        });

        // seaWave.clean();
})().catch(function (err) {
  console.error(err);
});
