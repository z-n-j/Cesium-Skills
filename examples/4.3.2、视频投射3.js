/**
 * Modernized from Cesium-Examples: examples/cesiumEx/4.3.2、视频投射3.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - ./hls.js
 *   - ./flyPar.js
 *   - ./latlng.js
 */
'use strict';

(async function () {
let entityVideo;
        var videoSrc = 'http://localhost:8888/cesium/m3u8/2/output.m3u8';

        switchSP();


        // 切换视频源
        function switchSP() {
            var hls = new Hls();
            hls.loadSource(videoSrc);
            hls.attachMedia(video_dom);
            hls.on(Hls.Events.MANIFEST_PARSED, () => {
                setTimeout(() => {
                    video_dom.play();
                }, 2000);
            });
        }

        let primitive;

        const viewer = new Cesium.Viewer('map', {
            baseLayer: false,
            baseLayerPicker: false,
        });

        viewer.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(121.609356, 29.915703, 1520),
            orientation: {
                heading: Cesium.Math.toRadians(351.1), // 方向
                pitch: Cesium.Math.toRadians(-71.2), // 俯仰角
                roll: Cesium.Math.toRadians(0.0) // 翻滚角
            }
        });

         let ramdon = parseInt(Math.random() * (3 - 0 + 1) + 0, 10);
        const token = '自己token';

        const maxLevel = 18
        const matrixIds = Array.from({ length: maxLevel })
        for (let z = 0; z <= maxLevel; z++) {
            matrixIds[z] = (z + 1).toString()
        }
        var xyz = new Cesium.UrlTemplateImageryProvider({
           maximumLevel: 18,
            "url": "https://t" + ramdon + ".tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}&tk=" + token
        })
        viewer.imageryLayers.addImageryProvider(xyz)



        // 开启帧率
        viewer.scene.debugShowFramesPerSecond = true;
        const position = new Cesium.SampledPositionProperty();

        // ------开始-----
        let start = Cesium.JulianDate.fromDate(new Date(flyData[0].timestamp));
        start = Cesium.JulianDate.addHours(start, 8, new Cesium.JulianDate());
        const startPos = Cesium.Cartesian3.fromDegrees(flyData[0].longitude, flyData[0].latitude, flyData[0].height);
        position.addSample(start, startPos);

        // -----中间------
        flyData.forEach((item, index) => {
            if (index === 0 || index === flyData.length - 1) return;
            let center = Cesium.JulianDate.fromDate(new Date(item.timestamp));
            center = Cesium.JulianDate.addHours(center, 8, new Cesium.JulianDate());
            const centerPos = Cesium.Cartesian3.fromDegrees(item.longitude, item.latitude, item.height);
            position.addSample(center, centerPos);
        })

        // ------结束-----
        let stop = Cesium.JulianDate.fromDate(new Date(flyData[flyData.length - 1].timestamp));
        stop = Cesium.JulianDate.addHours(stop, 8, new Cesium.JulianDate());
        const endPos = Cesium.Cartesian3.fromDegrees(flyData[flyData.length - 1].longitude, flyData[flyData.length - 1].latitude, flyData[flyData.length - 1].height);
        position.addSample(stop, endPos);

        // // 设置时钟范围
        viewer.clock.startTime = start.clone();
        viewer.clock.stopTime = stop.clone();
        viewer.clock.currentTime = start.clone(); // 从开始时间开始
        // 循环结束时后续动作
        viewer.clock.clockRange = Cesium.ClockRange.LOOP_STOP;
        // 时间速率控制速度，时间调快多少倍，比如原来用时360秒，调整10倍后，现在用时36秒
        viewer.clock.multiplier = 1.1;
        //给下方时间线设置边界
        viewer.timeline.zoomTo(start, stop);

        const entity = viewer.entities.add({
            // 将实体availability设置为与模拟时间相同的时间间隔。
            availability: new Cesium.TimeIntervalCollection([new Cesium.TimeInterval({
                start: start,
                stop: stop
            })]),
            position: position, // 计算实体位置属性
            // 基于位置移动自动计算方向.
            orientation: new Cesium.VelocityOrientationProperty(position),
            model: {
                uri: 'dji_tello/scene.gltf',
                minimumPixelSize: 32
            },
            // 路径
            path: {
                show: true,
                resolution: 1,
                material: new Cesium.PolylineGlowMaterialProperty({
                    glowPower: 0.1,
                    color: Cesium.Color.PINK
                }),
                width: 5
            }
        });

        // // 开启运动
        viewer.clock.shouldAnimate = true;

        // 只调用一次视频播放
        let videoPlayed = false;
        let handlers = () => {
            if (!videoPlayed) {
                video_dom.play().then(() => {
                    videoPlayed = true;
                }).catch(err => {
                    console.log('视频播放失败:', err);
                });
            }
            getCurrentPosition();
        };
        viewer.scene.postUpdate.addEventListener(handlers);

        let positions = {
            x: flyData[0].longitude,
            y: flyData[0].latitude,
            z: flyData[0].height,
        }
        initFrustum();

        function initFrustum() {

            // 初始参数
            const fov = 60;
            const aspectRatio = 1920 / 1080;
            const near = 1.0;
            const far = 120.0;

            var position = Cesium.Cartesian3.fromDegrees(positions.x, positions.y, positions.z);
            var heading = Cesium.Math.toRadians(0);
            var pitch = Cesium.Math.toRadians(0);
            var roll = Cesium.Math.toRadians(120);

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
                // appearance: new Cesium.PerInstanceColorAppearance({
                //     translucent: true,
                //     closed: true
                // }),
                modelMatrix: initialModelMatrix
            }));

            entityVideo = viewer.entities.add({
                polygon: {
                    hierarchy: new Cesium.CallbackProperty(function (time, result) {
                        if (currentVideoPositions && currentVideoPositions.length > 0) {
                            return new Cesium.PolygonHierarchy(currentVideoPositions);
                        }
                        return new Cesium.PolygonHierarchy(
                            Cesium.Cartesian3.fromDegreesArrayHeights([121.606967, 29.916324, 36.3, 121.605532, 29.916324, 36.3, 121.605532, 29.915972, 103.8, 121.606967, 29.915972, 103.8])
                        );
                    }, false),
                    material: video_dom,
                    perPositionHeight: true,
                    outline: true
                }
            });

            // animate();

        }


        function getCurrentPosition() {
            const currentTime = viewer.clock.currentTime;
            const position = entity.position.getValue(currentTime);
            var newPosition = position;
            primitive.modelMatrix = Cesium.Transforms.eastNorthUpToFixedFrame(newPosition);
            requestAnimationFrame(getCurrentPosition);
            getFrustum(position)
        }


        let frustumGeometry = null;
        let basePositions = null;
        let lastUpdateTime = 0;
        const updateInterval = 100; // 更新间隔（毫秒）
        let currentVideoPositions = null; // 存储当前的视频投射位置

        function getFrustum(position) {
            const currentTime = Date.now();

            // 限制更新频率，避免每帧都更新
            if (currentTime - lastUpdateTime < updateInterval) {
                return;
            }
            lastUpdateTime = currentTime;

            const fov = 60;
            const aspectRatio = 1920 / 1080;
            const near = 1.0;
            const far = 100.0;

            var heading = Cesium.Math.toRadians(20);
            var pitch = Cesium.Math.toRadians(0);
            var roll = Cesium.Math.toRadians(0);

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
            // 只在第一次创建几何体，后续只更新位置
            if (!frustumGeometry) {
                const instanceGeo = new Cesium.GeometryInstance({
                    geometry: new Cesium.FrustumGeometry({
                        frustum: frustum,
                        origin: Cesium.Cartesian3.ZERO, // 使用原点
                        orientation: Cesium.Quaternion.IDENTITY, // 使用单位四元数
                        vertexFormat: Cesium.VertexFormat.POSITION_ONLY
                    }),
                });
                frustumGeometry = Cesium.FrustumOutlineGeometry.createGeometry(instanceGeo.geometry);
                if (frustumGeometry && frustumGeometry.attributes && frustumGeometry.attributes.position) {
                    basePositions = frustumGeometry.attributes.position.values;
                    console.log('---------------');
                }
            }

            // 使用缓存的基准位置
            if (basePositions) {
                const temp = [];
                for (let i = 0; i < basePositions.length; i += 3) {
                    temp.push(basePositions.slice(i, i + 3));
                }
                const result = [];
                temp.forEach(function (chunk) {
                console.log(chunk);

                    const localPoint = new Cesium.Cartesian3(chunk[0], chunk[1], chunk[2]);
                    const worldPoint = Cesium.Matrix4.multiplyByPoint(Cesium.Transforms.eastNorthUpToFixedFrame(position), localPoint, new Cesium.Cartesian3());
                    result.push(latlng.formatPositon(worldPoint));
                });

                let videoPos = [];
                result.forEach((item, index) => {
                    if (index > 3) {
                        // 将视频投射区域的高度设置为0，使其贴在地面上
                        videoPos.push(item.x, item.y, 0);
                    }
                });
                console.log(videoPos);
                // 更新全局变量，CallbackProperty会自动使用这个值
                if (videoPos.length >= 4) {
                    currentVideoPositions = Cesium.Cartesian3.fromDegreesArrayHeights(videoPos);
                }
            }
        }
})().catch(function (err) {
  console.error(err);
});
