/**
 * Modernized from Cesium-Examples: examples/cesiumEx/9.1.1、PrimitivePlus2.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - https://unpkg.com/axios/dist/axios.min.js
 *   - ./pako.min.js
 *   - ./latlng.js
 */
'use strict';

(async function () {
window.viewer = new Cesium.Viewer('map', {
            baseLayer: false,
            baseLayerPicker: false,
        });
        viewer.scene.debugShowFramesPerSecond = true;
        let ramdon = parseInt(Math.random() * (3 - 0 + 1) + 0, 10);
        var token = '自己token';
        var maxLevel = 17;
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


        // const handlers = () => {
        //     getInfo()
        // };
        // viewer.camera.moveEnd.addEventListener(handlers)
        getInfo()
        let debounceTimer = null
        const debouncedHandler = () => {
            clearTimeout(debounceTimer)
            debounceTimer = setTimeout(() => {
                this.getInfo()
            }, 250)
        }

        viewer.camera.changed.addEventListener(debouncedHandler)

        async function getInfo() {
            let view_point = latlng.getCameraView(viewer)
            let bounds = latlng.getViewBounds(viewer)

            // es 
            // let response = await axios.post('http://localhost:5001/entities', {
            //     "polygon": [
            //         bounds.southwest.lng, bounds.southwest.lat,
            //         bounds.northeast.lng, bounds.northeast.lat
            //     ],
            //     "layer_name": "entity1",
            //     "view_point": [view_point.x, view_point.y, view_point.z]
            // }, {
            //     responseType: 'arraybuffer' // 设置响应类型为arraybuffer
            // })

            // pg 
            let response = await axios.post('http://localhost:5002/entities', {
                "polygon": [
                    [bounds.southwest.lng, bounds.southwest.lat],
                    [bounds.northeast.lng, bounds.southwest.lat],
                    [bounds.northeast.lng, bounds.northeast.lat],
                    [bounds.southwest.lng, bounds.northeast.lat],
                    [bounds.southwest.lng, bounds.southwest.lat],
                ],
                distance: view_point.z,
                "layer_name": "selected2222_1",
                "view_point": [view_point.x, view_point.y, view_point.z]
            }, {
                responseType: 'arraybuffer' // 设置响应类型为arraybuffer
            })

            // 解压gzip数据
            try {
                const inflated = pako.inflate(response.data, { to: 'string' });
                const entities = JSON.parse(inflated);
                console.log(entities);
                initBoxByPoint(entities);
            } catch (error) {
                console.error('解压数据失败:', error);
            }


        }
        let primitivesAll = {}; // 使用对象存储，键为实体唯一标识，值为Primitive对象
        let lastEntities = {}; // 存储上次加载的实体，键为实体唯一标识，值为实体数据

        // 生成实体唯一标识
        function generateEntityKey(entity) {
            return `${entity.x}_${entity.y}_${entity.z}`;
        }

        // 根据中心坐标+局部顶点坐标+三角形索引创建盒子
        async function initBoxByPoint(entities) {
            // console.log(entities);

            // 生成本次实体的唯一标识映射
            const currentEntities = {};
            entities.forEach(entity => {
                const key = generateEntityKey(entity);
                currentEntities[key] = entity;
            });

            // 找出需要添加的实体（本次有，上次没有）
            const entitiesToAdd = [];
            for (const [key, entity] of Object.entries(currentEntities)) {
                if (!lastEntities[key]) {
                    entitiesToAdd.push(entity);
                }
            }

            // 找出需要移除的实体（上次有，本次没有）
            const keysToRemove = [];
            for (const [key] of Object.entries(lastEntities)) {
                if (!currentEntities[key]) {
                    keysToRemove.push(key);
                }
            }

            // 移除不需要的实体
            keysToRemove.forEach(key => {
                const primitive = primitivesAll[key];
                if (primitive) {
                    viewer.scene.primitives.remove(primitive);
                    delete primitivesAll[key];
                }
            });

            // 添加新的实体
            entitiesToAdd.forEach(entity => {
                const vertices = new Float64Array(entity.node);
                let indicess = new Uint16Array(entity.indices)

                const geometry = new Cesium.Geometry({
                    attributes: {
                        position: new Cesium.GeometryAttribute({
                            componentDatatype: Cesium.ComponentDatatype.DOUBLE,
                            componentsPerAttribute: 3,
                            values: vertices
                        }),
                    },
                    indices: indicess,
                    primitiveType: Cesium.PrimitiveType.TRIANGLES,
                    boundingSphere: Cesium.BoundingSphere.fromVertices(vertices)
                });

                const modelMatrix = Cesium.Transforms.eastNorthUpToFixedFrame(Cesium.Cartesian3.fromDegrees(entity.x, entity.y, entity.z));
                const geometryInstance = new Cesium.GeometryInstance({
                    geometry: geometry,
                    modelMatrix: modelMatrix,
                });

                const primitive = new Cesium.Primitive({
                    geometryInstances: geometryInstance,
                    asynchronous: false, // 关闭异步
                    appearance: new Cesium.MaterialAppearance({
                        // material: Cesium.Material.fromType('Color', {
                        //     color: Cesium.Color.fromCssColorString(`rgba(194,214,226,1)`)
                        // }),
                        material: Cesium.Material.fromType('Color'),
                        faceForward: true, // 确保法线朝向正确
                    }),
                    asynchronous: false,
                    compressVertices: false,
                });

                const key = generateEntityKey(entity);
                primitivesAll[key] = primitive;
                viewer.scene.primitives.add(primitive);
            });

            // 更新上次实体为本次实体
            lastEntities = currentEntities;

        }

        function clearAll() {
            for (const [key, primitive] of Object.entries(primitivesAll)) {
                viewer.scene.primitives.remove(primitive);
            }
            primitivesAll = {};
            lastEntities = {};
        }
})().catch(function (err) {
  console.error(err);
});
