# Migration: Cesium 1.98-style → latest stable

Use this when adapting Cesium-Examples `examples/cesiumEx` or any pre-1.107 code. Target: [CesiumJS ref-doc](https://cesium.com/learn/cesiumjs/ref-doc/).

## Quick table

| Old (repo / 1.98 era) | New (default in this skill) |
| --- | --- |
| `imageryProvider: false` | `baseLayer: false` (with `baseLayerPicker: false`) |
| `new CesiumTerrainProvider({ url })` | `await Cesium.CesiumTerrainProvider.fromUrl(url)` |
| Viewer `terrainProvider: await ...` at construct | Or `terrain: new Cesium.Terrain(Cesium.CesiumTerrainProvider.fromUrl(url))` / `Terrain.fromWorldTerrain()` |
| `createWorldTerrain()` sync helper | `await Cesium.createWorldTerrainAsync()` or `terrain: Cesium.Terrain.fromWorldTerrain()` |
| `new Cesium3DTileset({ url })` | `await Cesium.Cesium3DTileset.fromUrl(url)` |
| `tileset.readyPromise.then(...)` | `fromUrl` already resolves ready tileset; then `primitives.add` + `zoomTo` |
| `Model.fromGltf({ url })` + readyPromise | `await Cesium.Model.fromGltfAsync({ url })` |
| `provider.readyPromise` / `.otherwise` | `await` factory; use `.catch` (standard Promises) |
| `requestWebgl1: true` | Remove; rewrite shaders per [webgl2.md](webgl2.md) |
| `texture2D(sampler, uv)` in post-process | `texture(sampler, uv)` |
| `gl_FragColor = ...` in modern PPS | Prefer `out_FragColor` + `in vec2 v_textureCoordinates` (see webgl2.md) |
| Script `../../libs/cesium/Cesium1.98/` | Latest Ion CDN or npm `cesium` build |

## Viewer / imagery

**Old**

```javascript
const viewer = new Cesium.Viewer('map', {
  imageryProvider: false,
  baseLayerPicker: false,
});
viewer.imageryLayers.addImageryProvider(
  new Cesium.UrlTemplateImageryProvider({ url: '...' })
);
```

**New**

```javascript
const viewer = new Cesium.Viewer('map', {
  baseLayer: false,
  baseLayerPicker: false,
});
viewer.imageryLayers.addImageryProvider(
  new Cesium.UrlTemplateImageryProvider({ url: '...' })
);
```

Notes:

- `UrlTemplateImageryProvider` still uses the **constructor** (no `fromUrl` in current ref-doc).
- Async imagery factories (e.g. `TileMapServiceImageryProvider.fromUrl`, Ion) pair with:

```javascript
const layer = Cesium.ImageryLayer.fromProviderAsync(
  Cesium.TileMapServiceImageryProvider.fromUrl(url)
);
viewer.imageryLayers.add(layer);
// or Viewer option: baseLayer: Cesium.ImageryLayer.fromProviderAsync(...)
```

## Terrain

**Old**

```javascript
viewer.terrainProvider = new Cesium.CesiumTerrainProvider({
  url: '//data.example.com/terrain',
});
viewer.terrainProvider.readyPromise.then(...).otherwise(...);
```

**New**

```javascript
try {
  viewer.terrainProvider = await Cesium.CesiumTerrainProvider.fromUrl(
    'https://data.example.com/terrain'
  );
  viewer.scene.globe.depthTestAgainstTerrain = true;
} catch (error) {
  console.error('Terrain failed', error);
}
```

World terrain (needs `Cesium.Ion.defaultAccessToken`):

```javascript
const viewer = new Cesium.Viewer('map', {
  baseLayer: false,
  baseLayerPicker: false,
  terrain: Cesium.Terrain.fromWorldTerrain({
    requestVertexNormals: true,
  }),
});
```

Ellipsoid only:

```javascript
viewer.terrainProvider = new Cesium.EllipsoidTerrainProvider();
```

## 3D Tiles

**Old**

```javascript
const tileset = new Cesium.Cesium3DTileset({ url: './data/tileset.json' });
tileset.readyPromise
  .then(function (tileset) {
    viewer.scene.primitives.add(tileset);
    viewer.zoomTo(tileset);
  })
  .otherwise(console.error);
```

**New**

```javascript
try {
  const tileset = await Cesium.Cesium3DTileset.fromUrl('./data/tileset.json');
  viewer.scene.primitives.add(tileset);
  await viewer.zoomTo(tileset);
} catch (error) {
  console.error('Tileset failed', error);
}
```

Ion:

```javascript
const tileset = await Cesium.Cesium3DTileset.fromIonAssetId(ASSET_ID);
viewer.scene.primitives.add(tileset);
```

After `fromUrl` / `fromIonAssetId`, the tileset metadata is ready; tile content still streams as the camera moves.

## Models (Primitive)

**Old**

```javascript
const model = viewer.scene.primitives.add(
  Cesium.Model.fromGltf({ url: './model.glb' })
);
model.readyPromise.then(...);
```

**New**

```javascript
const model = viewer.scene.primitives.add(
  await Cesium.Model.fromGltfAsync({
    url: './model.glb',
    modelMatrix: Cesium.Transforms.eastNorthUpToFixedFrame(
      Cesium.Cartesian3.fromDegrees(116.39, 39.9, 0)
    ),
  })
);
```

Entity `model: { uri }` remains valid for simple demos.

## Promise style

| Old when.js style | Standard Promise |
| --- | --- |
| `.otherwise(fn)` | `.catch(fn)` |
| `.always(fn)` | `.finally(fn)` |
| Nested `readyPromise` | Prefer `async/await` + factory |

## WebGL1 flags

Remove:

```javascript
contextOptions: { requestWebgl1: true }
// or Viewer option requestWebgl1: true
```

Then fix shaders ([webgl2.md](webgl2.md)). Prefer rewriting over forcing WebGL1.

## Script tags (when emitting HTML for the user)

**Old**

```html
<link rel="stylesheet" href="../../libs/cesium/Cesium1.98/Widgets/widgets.css" />
<script src="../../libs/cesium/Cesium1.98/Cesium.js"></script>
```

**New (CDN example — pin a current release in production)**

```html
<script src="https://cesium.com/downloads/cesiumjs/releases/1.143/Build/Cesium/Cesium.js"></script>
<link href="https://cesium.com/downloads/cesiumjs/releases/1.143/Build/Cesium/Widgets/widgets.css" rel="stylesheet" />
```

Or Vite/webpack: `import * as Cesium from 'cesium'` + widget CSS import. Prefer newest stable ([npm cesium](https://www.npmjs.com/package/cesium)); bump the CDN version when publishing demos.

## Checklist after migrating a demo

- [ ] Viewer uses `baseLayer: false`, not `imageryProvider: false`
- [ ] Terrain / tileset / model use async factories
- [ ] No `readyPromise` / `.otherwise`
- [ ] No `requestWebgl1`
- [ ] Post-process / fabric shaders pass WebGL2 rules
- [ ] Cesium script is latest stable, not 1.98
