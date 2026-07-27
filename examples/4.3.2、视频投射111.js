/**
 * Modernized from Cesium-Examples: examples/cesiumEx/4.3.2、视频投射111.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./latlng.js
 *   - ./hls.js
 */
'use strict';

(async function () {
var videoSrc = 'http://localhost:8888/cesium/m3u8/4/output.m3u8';
        switchSP();
        function switchSP() {
            var hls = new Hls();
            hls.loadSource(videoSrc);
            hls.attachMedia(video_dom);
            hls.on(Hls.Events.MANIFEST_PARSED, () => {
                video_dom.play();
            });
        }

        Cesium.Ion.defaultAccessToken =
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJjOWM5N2FlYy0wNTIyLTRhZDAtYTM2Yi04ZGEzYzMzNTRjYmQiLCJpZCI6NTcwNzEsImlhdCI6MTYyMjAxMjY3MH0.IRCEryIGGPZeCGqJ8lpMESuZO9DTIlLnF-WS-w9YYzc";
        const viewer = new Cesium.Viewer("map", {
            baseLayer: false,
            baseLayerPicker: false,
        });

        // viewer.scene.globe.depthTestAgainstTerrain = true;//（开启）

        let ramdon = parseInt(Math.random() * (3 - 0 + 1) + 0, 10);
        const token = '自己token';

        const maxLevel = 18
        const matrixIds = Array.from({ length: maxLevel })
        for (let z = 0; z <= maxLevel; z++) {
            matrixIds[z] = (z + 1).toString()
        }
        var xyz = new Cesium.UrlTemplateImageryProvider({
            maximumLevel: 18,
            // vec_w
            "url": "https://t" + ramdon + ".tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}&tk=" + token
            // "url": "https://t" + ramdon + ".tianditu.gov.cn/vec_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=vec&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}&tk=" + token
        })
        viewer.imageryLayers.addImageryProvider(xyz)


        viewer.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(121.609339, 29.915659, 550),
            orientation: {
                heading: Cesium.Math.toRadians(352.2), // 方向
                pitch: Cesium.Math.toRadians(-68.2), // 俯仰角
                roll: Cesium.Math.toRadians(0.0) // 翻滚角
            }
        });

        const obj = {
            x: 121.6089499,
            y: 29.9178081,
            z: 12,
            heading: 81,
            pitch: 180-70,
            roll: 0,
            fov: 60,
            near: 2,
            far: 100,
            aspectRatio: 0.6,
        };

        var position = Cesium.Cartesian3.fromDegrees(obj.x, obj.y, obj.z);
        var heading = Cesium.Math.toRadians(obj.heading);
        var pitch = Cesium.Math.toRadians(obj.pitch);
        var roll = Cesium.Math.toRadians(obj.roll);

        var hpr = new Cesium.HeadingPitchRoll(heading, pitch, roll);
        var orientation = Cesium.Transforms.headingPitchRollQuaternion(
            position,
            hpr
        );

        // 绘制
        addFrustum(
            position,
            orientation,
            obj.fov,
            obj.near,
            obj.far,
            obj.aspectRatio
        );

        // 创建视锥体及轮廓线
        function addFrustum(position, orientation, fov, near, far, aspectRatio) {
            let frustum = new Cesium.PerspectiveFrustum({
                // 查看的视场角，绕Z轴旋转，以弧度方式输入
                fov: Cesium.Math.toRadians(fov),
                // 视锥体的宽度/高度
                aspectRatio: aspectRatio,
                // 近面距视点的距离
                near: near,
                // 远面距视点的距离
                far: far,
            });

            // -----------------线-------------------
            let instanceGeoLine = new Cesium.GeometryInstance({
                geometry: new Cesium.FrustumOutlineGeometry({
                    frustum: frustum,
                    origin: position,
                    orientation: orientation,
                }),
                attributes: {
                    color: Cesium.ColorGeometryInstanceAttribute.fromColor(
                        new Cesium.Color(1.0, 1.0, 1.0, 1)
                    ),
                },
            });
            let primitive1 = new Cesium.Primitive({
                geometryInstances: [instanceGeoLine],
                appearance: new Cesium.PerInstanceColorAppearance({
                    closed: true,
                    flat: true,
                }),
                asynchronous: false,
            });
            viewer.scene.primitives.add(primitive1);
            // -----------------线-------------------


            // -----------------面-------------------
            let instanceGeo = new Cesium.GeometryInstance({
                geometry: new Cesium.FrustumGeometry({
                    frustum: frustum,
                    origin: position,
                    orientation: orientation,
                    vertexFormat: Cesium.VertexFormat.POSITION_ONLY,
                }),
                attributes: {
                    color: Cesium.ColorGeometryInstanceAttribute.fromColor(
                        new Cesium.Color(1.0, 1.0, 1.0, 0.3)
                    ),
                },
            });

            // --------------------------获取顶点坐标---------------------------------------------------------
            let zb = Cesium.FrustumOutlineGeometry.createGeometry(instanceGeo.geometry)
            const positions = zb.attributes.position.values;

            const temp = [];
            for (let i = 0; i < positions.length; i += 3) {
                temp.push(positions.slice(i, i + 3));
            }

            const result = [];
            temp.forEach(function (chunk) {
                result.push(latlng.formatPositon(new Cesium.Cartesian3(chunk[0], chunk[1], chunk[2])));
            });
            // // --------------------------获取顶点坐标---------------------------------------------------------
            let  videoPos = [];
            result.forEach(function (item,index) {
                if (index>3) {
                    videoPos.push(item.x, item.y, item.z)
                }
            })

            // const res1 = segmentEllipsoidIntersectionLLHtoECEF(
            //     result[0].x, result[0].y, result[0].z,
            //     result[4].x, result[4].y, result[4].z
            // );

            // const llh1 = cartesianToLonLatHeight(res1.P);
            // console.log("Intersection LLH:", llh1); // height 应该接近 0（数值误差会有很小偏差）

            // const res2 = segmentEllipsoidIntersectionLLHtoECEF(
            //     result[1].x, result[1].y, result[1].z,
            //     result[5].x, result[5].y, result[5].z
            // );

            // const llh2 = cartesianToLonLatHeight(res2.P);
            // console.log("Intersection LLH:", llh2); // height 应该接近 0（数值误差会有很小偏差）

            // const res3 = segmentEllipsoidIntersectionLLHtoECEF(
            //     result[2].x, result[2].y, result[2].z,
            //     result[6].x, result[6].y, result[6].z
            // );

            // const llh3 = cartesianToLonLatHeight(res3.P);
            // console.log("Intersection LLH:", llh3); // height 应该接近 0（数值误差会有很小偏差）

            // const res4 = segmentEllipsoidIntersectionLLHtoECEF(
            //     result[3].x, result[3].y, result[3].z,
            //     result[7].x, result[7].y, result[7].z
            // );

            // const llh4 = cartesianToLonLatHeight(res4.P);
            // console.log("Intersection LLH:", llh4); // height 应该接近 0（数值误差会有很小偏差）
            // let videoPos = []

            // videoPos.push(llh1.lon, llh1.lat, 0.45)
            // videoPos.push(llh2.lon, llh2.lat, 0.45)
            // videoPos.push(llh3.lon, llh3.lat, 0.45)
            // videoPos.push(llh4.lon, llh4.lat, 0.45)
            // videoPos.push(llh1.lon, llh1.lat, 0.45)


            

            viewer.entities.add({
                polygon: {
                    hierarchy: {
                        positions: Cesium.Cartesian3.fromDegreesArrayHeights(videoPos)
                    },
                    material: video_dom,
                    perPositionHeight: true,
                    outline: true
                }
            });
        }

        // 计算线和地球椭球体的交点
        function segmentEllipsoidIntersectionLLHtoECEF(lonX, latX, hX, lonY, latY, hY, ellipsoid = Cesium.Ellipsoid.WGS84) {
            // 1) LLH -> ECEF
            const X = Cesium.Cartesian3.fromDegrees(lonX, latX, hX, ellipsoid);
            const Y = Cesium.Cartesian3.fromDegrees(lonY, latY, hY, ellipsoid);

            // 2) Ray from X toward Y
            const D = Cesium.Cartesian3.subtract(Y, X, new Cesium.Cartesian3());
            const segLen = Cesium.Cartesian3.magnitude(D);
            if (segLen === 0) return null;

            const dir = Cesium.Cartesian3.normalize(D, new Cesium.Cartesian3());
            const ray = new Cesium.Ray(X, dir);

            // 3) Intersect ray with ellipsoid -> interval of t along the ray
            const interval = Cesium.IntersectionTests.rayEllipsoid(ray, ellipsoid);
            if (!interval) return null; // no intersection

            // We need the one that lies on the segment [0, segLen]
            const candidates = [interval.start, interval.stop]
                .filter(t => t >= 0 && t <= segLen)
                .sort((a, b) => a - b);

            if (candidates.length === 0) return null;

            const t = candidates[0]; // closest intersection from X
            const P = Cesium.Ray.getPoint(ray, t, new Cesium.Cartesian3()); // ECEF intersection point

            return { X, Y, P, t, segLen };
        }


        function cartesianToLonLatHeight(P, ellipsoid = Cesium.Ellipsoid.WGS84) {
            const carto = ellipsoid.cartesianToCartographic(P);
            return {
                lon: Cesium.Math.toDegrees(carto.longitude),
                lat: Cesium.Math.toDegrees(carto.latitude),
                height: carto.height
            };
        }
})().catch(function (err) {
  console.error(err);
});
