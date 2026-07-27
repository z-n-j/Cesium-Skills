/**
 * Modernized from Cesium-Examples: examples/cesiumEx/s3m.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./SuperMap3D/SuperMap3D.js
 */
'use strict';

(async function () {
Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJjOWM5N2FlYy0wNTIyLTRhZDAtYTM2Yi04ZGEzYzMzNTRjYmQiLCJpZCI6NTcwNzEsImlhdCI6MTYyMjAxMjY3MH0.IRCEryIGGPZeCGqJ8lpMESuZO9DTIlLnF-WS-w9YYzc'

        const viewer = new Cesium.Viewer('map', {
                      baseLayer: false,
            baseLayerPicker: false,
         });
        var xyz = new Cesium.UrlTemplateImageryProvider({
            "url": 'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN'
        })
        viewer.imageryLayers.addImageryProvider(xyz)
        let scenes = [
            // 'http://www.supermapol.com/realspace/services/3D-suofeiya_church/rest/realspace',
            'https://www.supermapol.com/realspace/services/3D-CBD/rest/realspace',
            // 'https://www.supermapol.com/realspace/services/3D-CQmodel_wireframe_2000/rest/realspace',
            // 'https://www.supermapol.com/realspace/services/3D-cloud/rest/realspace'
        ];
        viewer.scene.open(scenes[0]);

        var imageryProvider = new SuperMap3D.SuperMapImageryProvider({
            url: 'https://iserver.supermap.io/iserver/services/map-world/rest/maps/World'
        });
        viewer.imageryLayers.addImageryProvider(imageryProvider);
})().catch(function (err) {
  console.error(err);
});
