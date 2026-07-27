/**
 * Modernized from Cesium-Examples: examples/cesiumEx/4.1.11、单体化.html
 * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).
 * Paste into a page with #map + Cesium loaded, or adapt into your app.
 *
 * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.
 * External scripts used by original demo:
 *   - https://unpkg.com/axios/dist/axios.min.js
 *   - ./turf.min.js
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
    viewer.scene.globe.depthTestAgainstTerrain = true;

    const tileset = await Cesium.Cesium3DTileset.fromUrl("./3ds2/tileset.json");
    
        viewer.scene.primitives.add(tileset);
        viewer.zoomTo(tileset);


    let features = [];

    let myEntityCollection = new Cesium.CustomDataSource("clickEntityCollection");
    viewer.dataSources.add(myEntityCollection);

    axios
      // 不提供示例数据
      .get("./tjp.json") //读取区域json
      .then((response) => {
        features = response.data.features;
        features.forEach((item) => {
          let degreesArray = getDegreesArray(item);
          var entity1 = new Cesium.Entity({
            beof: '建筑',
            polygon: {
              hierarchy: Cesium.Cartesian3.fromDegreesArray(degreesArray),
              material: Cesium.Color.WHITE.withAlpha(0),
              classificationType: Cesium.ClassificationType.CESIUM_3D_TILE,
            },
          });

          myEntityCollection.entities.add(entity1);
        });
      });

    //获取坐标串 不带高度 工具类
    function getDegreesArray(feature) {
      let degreesArray = [];
      let coordinates = feature.geometry.coordinates[0];
      for (let i = 0; i < coordinates.length; i++) {
        const element = coordinates[i];
        degreesArray.push(element[0]);
        degreesArray.push(element[1]);
      }
      return degreesArray;
    }

    //注册点击事件
    var handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
    //初始化上一次高亮的建筑
    var entityBuild
    handler.setInputAction(function (e) {
      console.log(new Date().getTime())

      var pick = viewer.scene.pick(e.position);
      var cartesian = viewer.scene.pickPosition(e.position);
      if (pick && pick.id) {
        //如果选中的是建筑
        if (pick.id.beof == "建筑") {
          //则将上一次的建筑颜色变为无色
          if (entityBuild) {
            entityBuild.material.color = Cesium.Color.WHITE.withAlpha(0)
          }
          //再高亮这次的建筑
          entityBuild = pick.id.polygon
          entityBuild.material.color = Cesium.Color.RED.withAlpha(1)
          console.log(new Date().getTime())

        }
      } else {
        //如果没选中则同样改为无色
        if (entityBuild) {
          entityBuild.material.color = Cesium.Color.WHITE.withAlpha(0)
        }
      }
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
})().catch(function (err) {
  console.error(err);
});
