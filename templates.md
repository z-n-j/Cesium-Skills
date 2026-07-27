# Templates (markdown-embedded; no HTML files in skill)

When the user needs a runnable page, emit HTML in the workspace/chat using these skeletons. Prefer latest Cesium CDN or the project's bundler setup.

## Minimal page shell

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Cesium demo</title>
  <script src="https://cesium.com/downloads/cesiumjs/releases/1.143/Build/Cesium/Cesium.js"></script>
  <link href="https://cesium.com/downloads/cesiumjs/releases/1.143/Build/Cesium/Widgets/widgets.css" rel="stylesheet" />
  <style>
    html, body, #map { width: 100%; height: 100%; margin: 0; overflow: hidden; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script type="module">
    // paste bootstrap + feature code
  </script>
</body>
</html>
```

Pin matches current stable (1.143 as of 2026-07); bump when a newer release ships. For classic scripts (non-module), omit `type="module"` and wrap logic in `async function main(){...}; main();`.

## Viewer + Tianditu

```javascript
async function createDemo() {
  const viewer = new Cesium.Viewer('map', {
    baseLayer: false,
    baseLayerPicker: false,
    animation: false,
    timeline: false,
    geocoder: false,
    homeButton: false,
    sceneModePicker: false,
    navigationHelpButton: false,
    fullscreenButton: false,
    infoBox: false,
    selectionIndicator: false,
  });

  viewer.imageryLayers.addImageryProvider(
    new Cesium.UrlTemplateImageryProvider({
      url:
        'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=YOUR_TIANDITU_TOKEN',
    })
  );

  viewer.scene.debugShowFramesPerSecond = true;
  return viewer;
}

const viewer = await createDemo();
```

Same logic lives in [scripts/createViewer.js](scripts/createViewer.js).

## Viewer + world terrain (Ion)

```javascript
Cesium.Ion.defaultAccessToken = 'YOUR_ION_TOKEN';

const viewer = new Cesium.Viewer('map', {
  baseLayer: false,
  baseLayerPicker: false,
  terrain: Cesium.Terrain.fromWorldTerrain(),
});

viewer.imageryLayers.addImageryProvider(
  new Cesium.UrlTemplateImageryProvider({
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    credit: '© OpenStreetMap',
  })
);
```

## 3D Tiles stub

```javascript
async function loadTileset(viewer, url) {
  const tileset = await Cesium.Cesium3DTileset.fromUrl(url);
  viewer.scene.primitives.add(tileset);
  await viewer.zoomTo(tileset);
  return tileset;
}
```

## Disable default click chrome

```javascript
viewer.cesiumWidget.screenSpaceEventHandler.removeInputAction(
  Cesium.ScreenSpaceEventType.LEFT_CLICK
);
viewer.cesiumWidget.screenSpaceEventHandler.removeInputAction(
  Cesium.ScreenSpaceEventType.LEFT_DOUBLE_CLICK
);
```
