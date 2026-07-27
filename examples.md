# Examples (full demo scripts, JS only)

This skill ships **~185** modernized demo scripts under [`examples/`](examples/).

- Index: [examples/README.md](examples/README.md)
- Source: upstream `examples/cesiumEx/*.html` (not packaged as HTML)
- Regenerator: [`_build-examples.mjs`](_build-examples.mjs)

## Agent rule

For anything beyond a trivial Viewer page:

1. Open [catalog.md](catalog.md) / [examples/README.md](examples/README.md)
2. **Read** the matching `examples/<same-name>.js`
3. Adapt URLs / tokens / coordinates
4. Emit a runnable page for the user via [templates.md](templates.md) + that script
5. Fix any remaining auto-migrate leftovers (see file header)

## Category shortcuts

| Prefix | Topic |
| --- | --- |
| `1.x` | Basics: camera, events, coords, popup, MVT… |
| `2.1.x` | Imagery services |
| `2.2.x` | Terrain |
| `2.3.x` | Entity / GeoJSON / cluster |
| `2.4.x` | glTF models |
| `3.1.x` | 3D Tiles + CustomShader |
| `4.1.x`–`4.3.x` | Analysis / measure / video |
| `5.x` | Scene effects / particles / frustum |
| `6.x` | Physics-style demos |
| `7.x` | Materials / shaders / flow effects |
| `8.x` | Heatmap / wind / isosurface… |
| `9.x` | Low-level Primitive / DrawCommand |
| `10.x` | Dual screen |

Helpers shared across demos: [scripts/](scripts/).
