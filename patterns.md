# Cesium patterns (latest stable, native)

Snippets for modern CesiumJS. Adapt URLs/tokens. See [migration.md](migration.md) for old→new.

## Basics

### Viewer

```javascript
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
```

Helper: [scripts/createViewer.js](scripts/createViewer.js).

### Events

```javascript
const handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
handler.setInputAction((movement) => {
  const picked = viewer.scene.pick(movement.position);
  const cartesian = viewer.scene.pickPosition(movement.position);
}, Cesium.ScreenSpaceEventType.LEFT_CLICK);
```

## Imagery

### XYZ / UrlTemplate (Tianditu sample)

```javascript
viewer.imageryLayers.addImageryProvider(
  new Cesium.UrlTemplateImageryProvider({
    url: 'https://t0.tianditu.gov.cn/img_w/wmts?...&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=TOKEN',
  })
);
```

### Common providers

| Need | API |
| --- | --- |
| Single image | `new SingleTileImageryProvider({ url, rectangle })` or async factory if documented |
| TMS | `await TileMapServiceImageryProvider.fromUrl(url)` → `ImageryLayer.fromProviderAsync` |
| WMS | `new WebMapServiceImageryProvider({ url, layers })` |
| WMTS | `new WebMapTileServiceImageryProvider({...})` |
| OSM | `new OpenStreetMapImageryProvider({ url })` |
| Ion world imagery | `ImageryLayer.fromWorldImagery()` / `createWorldImageryAsync` |

Async layer on Viewer:

```javascript
const viewer = new Cesium.Viewer('map', {
  baseLayerPicker: false,
  baseLayer: Cesium.ImageryLayer.fromProviderAsync(
    Cesium.TileMapServiceImageryProvider.fromUrl(url)
  ),
});
```

## Terrain

```javascript
viewer.terrainProvider = await Cesium.CesiumTerrainProvider.fromUrl(
  'https://your-terrain-server/'
);
viewer.scene.globe.depthTestAgainstTerrain = true;
```

World terrain:

```javascript
const viewer = new Cesium.Viewer('map', {
  baseLayer: false,
  baseLayerPicker: false,
  terrain: Cesium.Terrain.fromWorldTerrain({ requestVertexNormals: true }),
});
```

Exaggeration:

```javascript
viewer.scene.globe.terrainExaggeration = 2.0;
// If API exposes terrainExaggerationRelativeHeight in your version, set it too.
```

Sample height (after terrain ready):

```javascript
const carto = Cesium.Cartographic.fromDegrees(lon, lat);
const updated = await Cesium.sampleTerrainMostDetailed(viewer.terrainProvider, [carto]);
const height = updated[0].height;
```

## Camera

```javascript
viewer.camera.setView({
  destination: Cesium.Cartesian3.fromDegrees(111.5, 30.5, 50000.0),
  orientation: {
    heading: Cesium.Math.toRadians(0),
    pitch: Cesium.Math.toRadians(-90),
    roll: 0,
  },
});

viewer.camera.flyTo({
  destination: Cesium.Cartesian3.fromDegrees(116.39, 39.9, 15000),
  duration: 3,
});
```

## Entity

### Point + label (clamp to ground)

```javascript
viewer.entities.add({
  name: '贴地',
  position: Cesium.Cartesian3.fromDegrees(116.39, 39.9),
  point: {
    pixelSize: 8,
    color: Cesium.Color.RED,
    heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
    disableDepthTestDistance: Number.POSITIVE_INFINITY,
  },
  label: {
    text: '贴地',
    font: '14pt monospace',
    heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
    disableDepthTestDistance: Number.POSITIVE_INFINITY,
    showBackground: true,
  },
});
```

### Line / polygon / model

- Polyline → `polyline: { positions, width, material }`
- Polygon → `polygon: { hierarchy, material, heightReference }`
- glb on Entity → `model: { uri, scale, runAnimations }`
- GeoJSON → `await Cesium.GeoJsonDataSource.load(url)` then `viewer.dataSources.add(...)`

### Circle wave material

```javascript
// after loading scripts/CircleWaveMaterialProperty.js
viewer.entities.add({
  position: Cesium.Cartesian3.fromDegrees(116.36, 39.99, 100),
  ellipse: {
    semiMinorAxis: 1000,
    semiMajorAxis: 1000,
    height: 10,
    material: new Cesium.CircleWaveMaterialProperty({
      color: '#FFCB33',
      duration: 3000,
      gradient: 0,
      count: 4,
    }),
  },
});
```

## Model (Primitive)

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

Prefer Entity model for simple demos; Primitive/`fromGltfAsync` for bulk or matrix control.

## 3D Tiles

```javascript
try {
  const tileset = await Cesium.Cesium3DTileset.fromUrl('./data/tileset.json', {
    maximumScreenSpaceError: 16,
  });
  viewer.scene.primitives.add(tileset);
  await viewer.zoomTo(tileset);
} catch (error) {
  console.error(error);
}
```

Pick feature:

```javascript
handler.setInputAction((movement) => {
  const feature = viewer.scene.pick(movement.position);
  if (feature instanceof Cesium.Cesium3DTileFeature) {
    feature.color = Cesium.Color.YELLOW;
  }
}, Cesium.ScreenSpaceEventType.LEFT_CLICK);
```

CustomShader (WebGL2-safe GLSL in shader strings):

```javascript
tileset.customShader = new Cesium.CustomShader({
  lightingModel: Cesium.LightingModel.UNLIT,
  fragmentShaderText: `
    void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) {
      material.diffuse = vec3(0.2, 0.6, 1.0);
    }
  `,
});
```

## Coordinates

```javascript
Cesium.Cartesian3.fromDegrees(lon, lat, height);
Cesium.Cartographic.fromDegrees(lon, lat, height);
const c2 = new Cesium.Cartesian2(x, y);
const cartesian = viewer.camera.pickEllipsoid(c2, viewer.scene.globe.ellipsoid);
```

## Analysis (approach)

Implement with native primitives / clipping / custom shaders / post-process — no commercial analysis SDKs.

| Topic | Approach |
| --- | --- |
| Terrain excavate | `ClippingPlaneCollection` / custom terrain mesh |
| Viewshed | shadow map / custom PPS depth compare |
| Flood | rising polygon/water material + height |
| Buffer | Turf or manual geodesic ring → Entity polygon |
| Sunshine | `viewer.scene.globe.enableLighting` + clock |
| Cut-fill | sampleTerrain grid + volume math |
| Classification / 单体化 | `ClassificationPrimitive` / 3D Tiles style |
| Measure | Entity polyline + ellipsoid geodesic |

When porting upstream `4.1.x` demos: migrate terrain/tileset first, then WebGL2 shaders.

## Effects

| Effect | Where |
| --- | --- |
| Distance fog PPS | [webgl2.md](webgl2.md) fog stage |
| Circle wave | [scripts/CircleWaveMaterialProperty.js](scripts/CircleWaveMaterialProperty.js) |
| Dynamic wall | [scripts/DynamicWallMaterialProperty.js](scripts/DynamicWallMaterialProperty.js) |
| Rain/snow | ParticleSystem or PPS; no `requestWebgl1` |
| Radar / scan | Ellipse/Circle geometry + Material time uniform |
| Flow polyline | PolylineGlow / custom MaterialProperty |

## Visualization

- Heatmap / hexbin: canvas or grid Entity/Primitive; keep native
- Wind: particle field over lon/lat grid (port carefully; often WebGL1-era)
- Kriging / isosurface: compute mesh offline → `Primitive` + `GeometryInstance`

## Primitive (low-level)

```javascript
viewer.scene.primitives.add(
  new Cesium.Primitive({
    geometryInstances: new Cesium.GeometryInstance({
      geometry: new Cesium.PolylineGeometry({
        positions: Cesium.Cartesian3.fromDegreesArrayHeights([...]),
        width: 3,
      }),
      attributes: {
        color: Cesium.ColorGeometryInstanceAttribute.fromColor(Cesium.Color.CYAN),
      },
    }),
    appearance: new Cesium.PolylineColorAppearance(),
    asynchronous: false,
  })
);
```

## Advanced

- Dual viewers: two `Viewer` instances; sync `camera.changed` / percentage-changed
- Cesium + Three: separate WebGL contexts or shared canvas patterns — keep Cesium side on modern API

## Quality checklist

- [ ] Latest Cesium, not 1.98
- [ ] `baseLayer: false` (not `imageryProvider: false`)
- [ ] Async terrain / tileset / model factories
- [ ] WebGL2-safe custom GLSL
- [ ] Native only; tokens placeholder; camera framed
