/**
 * Modernized from Cesium-Examples: examples/cesiumEx/5.3.3、移动的视锥体.html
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
   // 地图视野定位
   viewer.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(-75.59777, 40.03883, 3000),
        });

        let primitive;

        let positions = {
            x: -75.59777,
            y: 40.03883,
            z: 3000
        }
        initFrustum();

        function initFrustum() {
            // 初始参数
            const fov = 45;
            const aspectRatio = 1920 / 1080;
            const near = 1.0;
            const far = 2000.0;

            var position = Cesium.Cartesian3.fromDegrees(positions.x, positions.y, positions.z);
            var heading = Cesium.Math.toRadians(0);
            var pitch = Cesium.Math.toRadians(0);
            var roll = Cesium.Math.toRadians(135);

            var hpr = new Cesium.HeadingPitchRoll(heading, pitch, roll);
            var orientation = Cesium.Transforms.headingPitchRollQuaternion(
                position,
                hpr
            );

            const frustum = new Cesium.PerspectiveFrustum({
                fov: Cesium.Math.toRadians(fov),
                aspectRatio: aspectRatio,
                near: near,
                far: far
            });

            const instanceGeo = new Cesium.GeometryInstance({
                geometry: new Cesium.FrustumGeometry({
                    frustum: frustum,
                    origin: Cesium.Cartesian3.ZERO, // 原点
                    // orientation: Cesium.Quaternion.IDENTITY, // 初始无旋转
                    orientation: orientation,
                    vertexFormat: Cesium.VertexFormat.POSITION_ONLY
                }),
                attributes: {
                    color: Cesium.ColorGeometryInstanceAttribute.fromColor(
                        new Cesium.Color(1.0, 0.0, 0.0, 0.3)
                    )
                }
            });

            const initialModelMatrix = Cesium.Transforms.eastNorthUpToFixedFrame(position);

            primitive = viewer.scene.primitives.add(new Cesium.Primitive({
                geometryInstances: instanceGeo,
                appearance: new Cesium.PerInstanceColorAppearance({
                    translucent: true,
                    closed: true
                }),
                modelMatrix: initialModelMatrix // 初始位置矩阵
            }));

            animate();

        }

        function animate() {
            positions.y += 0.0001;
            var newPosition = Cesium.Cartesian3.fromDegrees(positions.x, positions.y, positions.z);
            primitive.modelMatrix = Cesium.Transforms.eastNorthUpToFixedFrame(newPosition);
            requestAnimationFrame(animate);
        }
})().catch(function (err) {
  console.error(err);
});
