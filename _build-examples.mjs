/**
 * One-shot converter: examples/cesiumEx/*.html → cesium-modern/examples/*.js
 * Applies common Cesium 1.98 → modern API rewrites. Skill package stays md/js only.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../../..');
const SRC = path.join(ROOT, 'examples', 'cesiumEx');
const OUT = path.join(__dirname, 'examples');

const SKIP_NAME =
  /^(examples|editor|demo|test|gdb|show_converted|MOON|韩国|实时|流水|管线|隧道|楼栋|真实道路|二三维|视频投影|格网脉冲|获取3dtiles|在Cesium|grid|grid2|grid_)/i;
const SKIP_COPY = /copy|PrimitivePlus2 copy/i;

function shouldConvert(name) {
  if (!name.endsWith('.html')) return false;
  const base = name.slice(0, -5);
  if (SKIP_COPY.test(base)) return false;
  // numbered demos: 1.x / 2.x / … or 0.html style apps
  if (/^\d/.test(base)) return true;
  if (/^(Cesium融合Three|s3m)$/i.test(base)) return true;
  if (SKIP_NAME.test(base)) return false;
  return false;
}

function extractScripts(html) {
  const scripts = [];
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    const attrs = m[1] || '';
    const body = m[2] || '';
    if (/src\s*=/i.test(attrs) && !body.trim()) {
      const src = (attrs.match(/src\s*=\s*["']([^"']+)["']/i) || [])[1];
      if (src && !/cesium\.js|Cesium\.js|widgets/i.test(src)) {
        scripts.push({ type: 'external', src });
      }
      continue;
    }
    if (body.trim()) scripts.push({ type: 'inline', body });
  }
  return scripts;
}

function unwrapReadyPromiseChains(code) {
  // viewer.terrainProvider.readyPromise.then(function (x) { BODY }).catch(...);
  // tileset.readyPromise.then(function (x) { BODY });
  let s = code;
  const re =
    /([\w.]+)\.readyPromise\s*\.\s*then\s*\(\s*function\s*\(\s*(\w*)\s*\)\s*\{([\s\S]*?)\}\s*\)\s*(?:\.\s*catch\s*\(\s*function\s*\(\s*\w*\s*\)\s*\{[\s\S]*?\}\s*\)\s*)?;/g;
  s = s.replace(re, (match, _obj, _arg, body) => {
    return body.replace(/^\n/, '').replace(/\n[ \t]*$/, '\n');
  });
  // leftover accessors
  s = s.replace(/[\w.]+\.readyPromise\b/g, '/* readyPromise removed — already awaited via fromUrl */ undefined');
  return s;
}

function migrateCode(code) {
  let s = code;

  // Viewer options
  s = s.replace(/imageryProvider\s*:\s*false\s*,?/g, 'baseLayer: false,');
  s = s.replace(/contextOptions\s*:\s*\{[\s\S]*?requestWebgl1\s*:\s*true[\s\S]*?\}\s*,?/g, '');
  s = s.replace(/requestWebgl1\s*:\s*true\s*,?/g, '');

  // Terrain constructor → fromUrl (simple object form)
  s = s.replace(
    /new\s+Cesium\.CesiumTerrainProvider\s*\(\s*\{\s*url\s*:\s*([^}]+?)\s*\}\s*\)/g,
    'await Cesium.CesiumTerrainProvider.fromUrl($1)'
  );

  // 3D Tileset constructor with url
  s = s.replace(
    /new\s+Cesium\.Cesium3DTileset\s*\(\s*\{\s*url\s*:\s*([^,}]+)([^}]*)\}\s*\)/g,
    (match, url, rest) => {
      const opts = rest.replace(/^\s*,\s*/, '').trim();
      if (opts) {
        return `await Cesium.Cesium3DTileset.fromUrl(${url}, { ${opts} })`;
      }
      return `await Cesium.Cesium3DTileset.fromUrl(${url})`;
    }
  );

  // when.js → standard
  s = s.replace(/\.otherwise\s*\(/g, '.catch(');
  s = s.replace(/\.always\s*\(/g, '.finally(');

  // readyPromise chains: unwrap .then body (tileset/terrain already ready after await fromUrl)
  s = unwrapReadyPromiseChains(s);

  // WebGL1 sampler in shader strings
  s = s.replace(/texture2D\s*\(/g, 'texture(');

  // createWorldTerrain sync
  s = s.replace(
    /Cesium\.createWorldTerrain\s*\(/g,
    '/* use Terrain.fromWorldTerrain or createWorldTerrainAsync */ Cesium.createWorldTerrainAsync('
  );

  // Model.fromGltf → fromGltfAsync
  s = s.replace(/Cesium\.Model\.fromGltf\s*\(/g, 'await Cesium.Model.fromGltfAsync(');

  // Soften hardcoded secrets: keep but mark
  s = s.replace(
    /tk=c1e7bf15c41cc47dc8889ebe2399ced4/g,
    'tk=YOUR_TIANDITU_TOKEN'
  );

  return s;
}

function wrapJs(filename, scripts, migratedBody) {
  const externals = scripts
    .filter((x) => x.type === 'external')
    .map((x) => x.src);

  const header = [
    '/**',
    ` * Modernized from Cesium-Examples: examples/cesiumEx/${filename}`,
    ' * Target: latest CesiumJS (async terrain/tileset, baseLayer, WebGL2).',
    ' * Paste into a page with #map + Cesium loaded, or adapt into your app.',
    ' *',
    ' * AUTO-MIGRATED — review await in nested callbacks; confirm primitives.add / zoomTo still run.',
    externals.length
      ? ` * External scripts used by original demo:\n${externals
          .map((u) => ` *   - ${u}`)
          .join('\n')}`
      : ' *',
    ' */',
    "'use strict';",
    '',
    '(async function () {',
    '',
  ].join('\n');

  const footer = ['', '})().catch(function (err) {', '  console.error(err);', '});', ''].join(
    '\n'
  );

  return header + migratedBody.trim() + footer;
}

function main() {
  if (!fs.existsSync(SRC)) {
    console.error('Source not found:', SRC);
    process.exit(1);
  }
  fs.mkdirSync(OUT, { recursive: true });

  // clean previous generated js (keep nothing else in examples/)
  for (const f of fs.readdirSync(OUT)) {
    if (f.endsWith('.js') || f.endsWith('.md')) {
      fs.unlinkSync(path.join(OUT, f));
    }
  }

  const files = fs.readdirSync(SRC).filter(shouldConvert).sort((a, b) =>
    a.localeCompare(b, 'zh-CN')
  );

  const index = [
    '# Examples index (JS only)',
    '',
    'Each file is the **inline script** from upstream `examples/cesiumEx/*.html`, auto-migrated toward latest Cesium API.',
    'No HTML is shipped in this skill. Agent: **Read** the matching `.js` before generating a demo.',
    '',
    '| Demo | File |',
    '| --- | --- |',
  ];

  let ok = 0;
  let empty = 0;

  for (const file of files) {
    const html = fs.readFileSync(path.join(SRC, file), 'utf8');
    const scripts = extractScripts(html);
    const inline = scripts
      .filter((s) => s.type === 'inline')
      .map((s) => s.body)
      .join('\n\n');

    const outName = file.replace(/\.html$/i, '.js');
    let body;
    if (!inline.trim()) {
      empty++;
      body = [
        '/**',
        ` * ${file} had no inline script (logic in external JS / markup only).`,
        ' * External:',
        ...scripts.filter((s) => s.type === 'external').map((s) => ` * - ${s.src}`),
        ' * Bootstrap with scripts/createViewer.js and port helpers via migration.md.',
        ' */',
        "'use strict';",
        '',
        '(async function () {',
        "  const viewer = await (globalThis.CesiumModern",
        "    ? CesiumModern.createViewer('map', { tiandituToken: 'YOUR_TIANDITU_TOKEN' })",
        '    : (async () => {',
        "        const v = new Cesium.Viewer('map', { baseLayer: false, baseLayerPicker: false });",
        '        return v;',
        '      })());',
        '  console.warn("Stub: port feature logic from upstream", ' +
          JSON.stringify(file) +
          ');',
        '  return viewer;',
        '})();',
        '',
      ].join('\n');
    } else {
      body = wrapJs(file, scripts, migrateCode(inline));
      ok++;
    }

    fs.writeFileSync(path.join(OUT, outName), body, 'utf8');
    index.push(`| \`${file}\` | [\`${outName}\`](${outName}) |`);
  }

  index.push('');
  index.push(`Generated: **${files.length}** demos (${ok} with script body, ${empty} stubs).`);
  index.push('');
  index.push('## Migration applied automatically');
  index.push('');
  index.push('- `imageryProvider: false` → `baseLayer: false`');
  index.push('- `CesiumTerrainProvider({url})` → `await CesiumTerrainProvider.fromUrl`');
  index.push('- `new Cesium3DTileset({url})` → `await Cesium3DTileset.fromUrl`');
  index.push('- `Model.fromGltf` → `await Model.fromGltfAsync`');
  index.push('- `.otherwise` → `.catch`; strip `requestWebgl1`; `texture2D` → `texture`');
  index.push('- Tianditu token placeholder');
  index.push('');
  index.push(
    'Review each file: auto `await` inside non-async callbacks may need manual fixes; `readyPromise` was rewritten to `Promise.resolve(obj)` — prefer deleting those chains after `fromUrl`.'
  );
  index.push('');

  fs.writeFileSync(path.join(OUT, 'README.md'), index.join('\n'), 'utf8');
  console.log(`Wrote ${files.length} examples → ${OUT}`);
  console.log(`inline=${ok} stubs=${empty}`);
}

// Run only when executed directly (not when imported for tests)
const isDirect =
  process.argv[1] &&
  fileURLToPath(import.meta.url) === path.resolve(process.argv[1]);
if (isDirect) {
  main();
}
