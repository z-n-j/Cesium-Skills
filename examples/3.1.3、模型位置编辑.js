/**
 * Modernized from Cesium-Examples: examples/cesiumEx/3.1.3、模型位置编辑.html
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
        let yszb;

        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;

        const tileset = await Cesium.Cesium3DTileset.fromUrl("./data/tileset.json");

        
                viewer.scene.primitives.add(tileset);
                viewer.zoomTo(tileset)

                // 打印出当前模型的位置
                console.log(getModelInfo())
                ysgd = getModelInfo()
                var cartographic = Cesium.Cartographic.fromDegrees(ysgd.x, ysgd.y, ysgd.z);
                var posi = new Cesium.Cartographic(cartographic.longitude, cartographic.latitude)
                var height = viewer.scene.globe.getHeight(posi)
                changePosition(ysgd.x, ysgd.y, height, 0, 0, 0, 1)


        // 获取模型信息
        function getModelInfo() {
            var result = {};

            var boundingSphere = tileset.boundingSphere;
            var position = boundingSphere.center;
            var catographic = Cesium.Cartographic.fromCartesian(position);

            var height = Number(catographic.height.toFixed(2));
            var longitude = Number(Cesium.Math.toDegrees(catographic.longitude).toFixed(6));
            var latitude = Number(Cesium.Math.toDegrees(catographic.latitude).toFixed(6));
            result = {
                x: longitude,
                y: latitude,
                z: height,
                heading: 0
            };

            var mat = Cesium.Matrix4.fromArray(tileset._root.transform);
            var pos = Cesium.Matrix4.getTranslation(mat, new Cesium.Cartesian3());
            var wpos = Cesium.Cartographic.fromCartesian(pos);
            result.x = Number(Cesium.Math.toDegrees(wpos.longitude).toFixed(6));
            result.y = Number(Cesium.Math.toDegrees(wpos.latitude).toFixed(6));
            result.z = Number(wpos.height.toFixed(2));
            return result;
        }
        // ----------------------------更改位置------------------------------
        // rx: 俯仰(pitch)，机头上下摇摆
        // ry: 滚转(roll)，机身绕中轴线旋转
        // rz:偏航（heading），即机头朝左右摇摆
        // scales放大系数
        function changePosition(tx, ty, tz, rx, ry, rz, scales) {
            let params = {
                tx,
                ty,
                tz,
                rx,
                ry,
                rz
            };
            let mx = Cesium.Matrix3.fromRotationX(Cesium.Math.toRadians(params.rx));
            let my = Cesium.Matrix3.fromRotationY(Cesium.Math.toRadians(params.ry));
            let mz = Cesium.Matrix3.fromRotationZ(Cesium.Math.toRadians(params.rz));
            let rotationX = Cesium.Matrix4.fromRotationTranslation(mx);
            let rotationY = Cesium.Matrix4.fromRotationTranslation(my);
            let rotationZ = Cesium.Matrix4.fromRotationTranslation(mz);
            //平移
            let position = Cesium.Cartesian3.fromDegrees(params.tx, params.ty, params.tz);
            let m = Cesium.Transforms.eastNorthUpToFixedFrame(position);

            let scale = Cesium.Matrix4.fromUniformScale(scales);

            // //缩放
            Cesium.Matrix4.multiply(m, scale, m);
            //旋转、平移矩阵相乘
            Cesium.Matrix4.multiply(m, rotationX, m);
            Cesium.Matrix4.multiply(m, rotationY, m);
            Cesium.Matrix4.multiply(m, rotationZ, m);
            // return m;
            console.log(JSON.stringify(m))
            tileset._root.transform = m;
        }


        $("#inp").change(() => {
            let v = $("#inp").val();
            changePosition(ysgd.x, ysgd.y, ysgd.z + Number(v), 0, 0, 0, 1)
        })
        // 深度监测
        viewer.scene.globe.depthTestAgainstTerrain = false;

        // changePosition(121.5480435,25.0421187,13,0,0,20,1)

        viewer.zoomTo(tileset)

        // 修改位置
        // changePosition(120,40,-100000,0,0,0,2)

        // 修改模型颜色等
        // var r = 255;
        // var g = 0;
        // var b = 255;
        // var a = 0.9;
        // tileset.style = new Cesium.Cesium3DTileStyle({color: "color('rgba(" + r + "," + g + "," + b + ", " + a + ")')"})
})().catch(function (err) {
  console.error(err);
});
