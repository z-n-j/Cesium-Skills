# WebGL2 compatibility for Cesium effects

Modern CesiumJS defaults to **WebGL2**. Do not set `requestWebgl1: true`. Port post-process and material shaders instead.

## Rules

1. **No WebGL1 forced context** — remove `contextOptions.requestWebgl1` / Viewer `requestWebgl1`.
2. **Sampling** — in GLSL ES 3.00 style stages, use `texture(sampler, uv)` not `texture2D(sampler, uv)`.
3. **PostProcessStage varyings** — prefer:
   - `in vec2 v_textureCoordinates;`
   - `out_FragColor = ...;` (Cesium injects the FS wrapper; match fog WebGL2 demos)
4. **Fabric materials** (`czm_getMaterial`) — Cesium still compiles material graphs; use `texture()` inside custom `source` strings. Keep loop bounds constant (`for (int i = 0; i < 10; i++)`) for GLSL ES compatibility.
5. **CustomShader / Model** — write GLSL that fits Cesium’s `CustomShader` pipeline (`fragmentMain` / `vertexMain`); avoid raw WebGL1-only builtins.
6. **Particles** — `ParticleSystem` is fine on WebGL2; fix only custom appearance shaders if any.
7. Prefer **built-in Material / Appearance** over hand-rolled DrawCommands when possible.

## Rewrite checklist (old → WebGL2)

```
- [ ] Delete requestWebgl1
- [ ] texture2D → texture
- [ ] attribute/varying → in/out (for full custom programs)
- [ ] gl_FragColor → out_FragColor (PPS style used in modern Cesium demos)
- [ ] Ensure sampler types match (sampler2D)
- [ ] Constant-index loops in fabric sources
- [ ] Test on a WebGL2-only browser profile
```

## Example: distance fog (PostProcessStage)

Ported from Cesium-Examples `5.1.1、雾Webgl2.html` style:

```javascript
function addDistanceFog(viewer, options = {}) {
  const fogByDistance =
    options.fogByDistance || new Cesium.Cartesian4(10.0, 0.0, 200.0, 0.7);
  const fogColor = options.fogColor || Cesium.Color.WHITE;

  const fragmentShader = `
float getDistance(sampler2D depthTexture, vec2 texCoords) {
  float depth = czm_unpackDepth(texture(depthTexture, texCoords));
  if (depth == 0.0) {
    return czm_infinity;
  }
  vec4 eyeCoordinate = czm_windowToEyeCoordinates(gl_FragCoord.xy, depth);
  return -eyeCoordinate.z / eyeCoordinate.w;
}

float interpolateByDistance(vec4 nearFarScalar, float distance) {
  float startDistance = nearFarScalar.x;
  float startValue = nearFarScalar.y;
  float endDistance = nearFarScalar.z;
  float endValue = nearFarScalar.w;
  float t = clamp((distance - startDistance) / (endDistance - startDistance), 0.0, 1.0);
  return mix(startValue, endValue, t);
}

vec4 alphaBlend(vec4 sourceColor, vec4 destinationColor) {
  return sourceColor * vec4(sourceColor.aaa, 1.0) + destinationColor * (1.0 - sourceColor.a);
}

uniform sampler2D colorTexture;
uniform sampler2D depthTexture;
uniform vec4 fogByDistance;
uniform vec4 fogColor;
in vec2 v_textureCoordinates;

void main(void) {
  float distance = getDistance(depthTexture, v_textureCoordinates);
  vec4 sceneColor = texture(colorTexture, v_textureCoordinates);
  float blendAmount = interpolateByDistance(fogByDistance, distance);
  vec4 finalFogColor = vec4(fogColor.rgb, fogColor.a * blendAmount);
  out_FragColor = alphaBlend(finalFogColor, sceneColor);
}
`;

  return viewer.scene.postProcessStages.add(
    new Cesium.PostProcessStage({
      name: 'distanceFog',
      fragmentShader,
      uniforms: {
        fogByDistance,
        fogColor,
      },
    })
  );
}
```

## Example: circle wave (Fabric material)

Full Property + material registration: [scripts/CircleWaveMaterialProperty.js](scripts/CircleWaveMaterialProperty.js).

Key shader points already WebGL2-friendly:

- Uses `czm_getMaterial` (Cesium material system)
- Constant loop `for (int i = 0; i <= 9; i++)`
- No `texture2D`

Usage:

```javascript
// load CircleWaveMaterialProperty.js first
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

## Example: dynamic wall (Fabric + texture)

Full helper: [scripts/DynamicWallMaterialProperty.js](scripts/DynamicWallMaterialProperty.js).

Must use `texture(image, uv)` (not `texture2D`). Pass a trail image URL; wall Entity:

```javascript
viewer.entities.add({
  wall: {
    positions: Cesium.Cartesian3.fromDegreesArrayHeights([...]),
    material: new Cesium.DynamicWallMaterialProperty({
      color: Cesium.Color.CYAN,
      duration: 1500,
      trailImage: './images/wall.png',
      freely: 'vertical',
      direction: '-',
      count: 2.0,
    }),
  },
});
```

## Anti-patterns

```javascript
// BAD — forces WebGL1
const viewer = new Cesium.Viewer('map', {
  contextOptions: { requestWebgl1: true },
});

// BAD — WebGL1 sampler call in PPS
float d = czm_unpackDepth(texture2D(depthTexture, uv));
gl_FragColor = vec4(1.0);
```

```javascript
// GOOD
float d = czm_unpackDepth(texture(depthTexture, uv));
out_FragColor = vec4(1.0);
```

## When a legacy effect still fails

1. Confirm the stage runs under WebGL2 (no fallback flag).
2. Simplify shader to a color passthrough; re-add depth sampling.
3. Replace custom GLSL with Entity MaterialProperty / CustomShader.
4. Only as last resort document that a specific third-party helper is WebGL1-only — do not re-enable `requestWebgl1` in new demos.
