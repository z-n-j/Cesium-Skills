# Feature catalog → examples/*.js

Map user intent to **bundled JS demos** under [`examples/`](examples/). Full table: [examples/README.md](examples/README.md).

Upstream HTML names are the same basenames (`.html` → `.js`). **Do not expect HTML inside this skill.**

Online gallery (legacy): https://jiawanlong.github.io/Cesium-Examples/

## Routing table

| User intent | Read |
| --- | --- |
| Viewer defaults / widgets | `examples/1.1、默认设置.js` |
| Color | `examples/1.2、颜色.js` |
| Coords / CRS | `examples/1.3、坐标、坐标转换.js`, `1.19、任意坐标转换.js` |
| Screen / scene / ground pick | `examples/1.4、屏幕、场景、地表坐标.js` |
| Camera / fly / orbit / limits | `examples/1.5、相机.js`, `1.7`, `1.16`, `1.21` |
| Events | `examples/1.6、事件.js` |
| Popup | `examples/1.9、气泡窗口.js`, `2.3.6`, `2.3.13` |
| Mask / globe opacity | `examples/1.10、反选遮罩.js`, `1.13` |
| SHP / WKT / MVT | `examples/1.11`, `1.12`, `2.1.13`, `2.1.14` |
| Depth test / height sample | `examples/1.17`, `1.22` |
| XYZ / TMS / WMS / WMTS / Tianditu / Mapbox | `examples/2.1.*.js` |
| Terrain | `examples/2.2.*.js` |
| Entity / GeoJSON / cluster / CZML | `examples/2.3.*.js` |
| glTF models | `examples/2.4.*.js` |
| 3D Tiles / CustomShader / flatten | `examples/3.1.*.js`, `7.2.*.js` |
| Excavate / viewshed / flood / buffer / sun / cut-fill / profile | `examples/4.1.*.js` |
| Measure / video | `examples/4.2.1`, `4.3.*.js` |
| Rain snow fog / skybox / cloud | `examples/5.1.*.js` + [webgl2.md](webgl2.md) |
| Frustum / radar / fence | `examples/5.3.*.js` |
| Particles | `examples/5.4.*.js` |
| Physics | `examples/6.1.*.js` |
| Wave / radar material / flow line | `examples/7.1.*.js` + [scripts/](scripts/) |
| Heatmap / wind / kriging / isosurface | `examples/8.*.js` |
| Primitive / DrawCommand | `examples/9.*.js` |
| Dual screen / Cesium+Three | `examples/10.1、双屏联动.js`, `Cesium融合Three.js` |

## Rules

1. **Read** the matching `examples/*.js` before generating non-trivial demos.
2. Wrap with [templates.md](templates.md) when emitting a page for the user.
3. If auto-migrate leftovers remain, clean with [migration.md](migration.md).
4. Never look for `.html` inside this skill package.
