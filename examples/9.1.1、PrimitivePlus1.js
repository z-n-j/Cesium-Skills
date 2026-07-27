/**
 * Modernized from Cesium-Examples: examples/cesiumEx/9.1.1、PrimitivePlus1.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - https://unpkg.com/axios/dist/axios.min.js
 */
'use strict';

(async function () {
window.viewer = new Cesium.Viewer('map', {
            baseLayer: false,
            baseLayerPicker: false,
        });
        let ramdon = parseInt(Math.random() * (3 - 0 + 1) + 0, 10);
        var token = '自己token';
        var maxLevel = 18;
        // ------------------------ wmts方式加载4326经纬度------------------------------------------
        var _layer = 'vec';
        var matrixIds = new Array(maxLevel);
        for (var z = 0; z <= maxLevel; z++) {
            matrixIds[z] = (z + 1).toString();
        }
        var _url = 'http://t{s}.tianditu.gov.cn/' + _layer + '_c/wmts?service=WMTS&version=1.0.0&request=GetTile&tilematrix={TileMatrix}&layer=' + _layer + '&style={style}&tilerow={TileRow}&tilecol={TileCol}&tilematrixset={TileMatrixSet}&format=tiles&tk=' + token;
        var wmts = new Cesium.WebMapTileServiceImageryProvider({
            url: _url,
            layer: _layer,
            credit: 'opts.credit',
            style: 'default',
            format: 'tiles',
            tileMatrixSetID: 'c',
            subdomains: ['0', '1', '2', '3', '4', '5', '6', '7'],
            tileMatrixLabels: matrixIds,
            tilingScheme: new Cesium.GeographicTilingScheme(), //WebMercatorTilingScheme、GeographicTilingScheme
            maximumLevel: maxLevel
        });
        viewer.imageryLayers.addImageryProvider(wmts)
        viewer.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(121.6075047109, 29.9179328617, 1000)
        });


        // initGlb();
        initBoxByPoint();


        // 根据中心坐标+局部顶点坐标+三角形索引创建盒子
        async function initBoxByPoint() {
            let datas = await axios.get('./gltf_data.json')
            console.log(datas.data)
            datas.data.forEach((item, index) => {
                const positions = new Float64Array(item.node);
                const geometry = new Cesium.Geometry({
                    attributes: {
                        position: new Cesium.GeometryAttribute({
                            componentDatatype: Cesium.ComponentDatatype.DOUBLE,
                            componentsPerAttribute: 3,
                            values: positions
                        })
                    },
                    indices: new Uint32Array(item.indices),
                    primitiveType: Cesium.PrimitiveType.TRIANGLES,
                    boundingSphere: Cesium.BoundingSphere.fromVertices(positions)
                });

                const modelMatrix = Cesium.Transforms.eastNorthUpToFixedFrame(Cesium.Cartesian3.fromDegrees(item.centerPoint[0],item.centerPoint[1],item.centerPoint[2]));
                console.log(item.centerPoint[0],item.centerPoint[1],item.centerPoint[2])
                let geometryInstances = [
                    new Cesium.GeometryInstance({
                        geometry: geometry,
                        // id: 'webgl顶点',
                        modelMatrix: modelMatrix,
                        // attributes: { color: Cesium.ColorGeometryInstanceAttribute.fromColor(Cesium.Color.RED) }
                    })
                ];
                viewer.scene.primitives.add(new Cesium.Primitive({
                    geometryInstances: geometryInstances,
                    appearance: new Cesium.MaterialAppearance({
                        material: Cesium.Material.fromType('Color')
                    })
                }));
            })

        }


        function initGlb() {
            var position = Cesium.Cartesian3.fromDegrees(121.6160582229, 29.9298147326, 10);
            var heading = Cesium.Math.toRadians(90);
            var pitch = Cesium.Math.toRadians(0);
            var roll = Cesium.Math.toRadians(0);

            var hpr = new Cesium.HeadingPitchRoll(heading, pitch, roll);
            var orientation = Cesium.Transforms.headingPitchRollQuaternion(
                position,
                hpr
            );

            // http://cesium.xin/cesium/cn/Documentation1.95/ModelGraphics.html#.ConstructorOptions
            var entity = viewer.entities.add({
                position: position,
                orientation: orientation,
                model: {
                    uri: './selected2.glb',
                    scale: 0.865,
                    color: Cesium.Color.fromCssColorString("rgba(254, 129, 6, 0.65)"), //混合色
                    silhouetteColor: Cesium.Color.fromCssColorString("#001ff"), //边框
                }
            });

        }
})().catch(function (err) {
  console.error(err);
});
