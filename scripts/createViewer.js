/**
 * Modern Cesium Viewer bootstrap (latest stable API).
 * Assumes global `Cesium` from CDN or bundler.
 *
 * Usage:
 *   const viewer = await CesiumModern.createViewer('map', {
 *     tiandituToken: 'YOUR_TOKEN',
 *     terrainUrl: 'https://your-terrain/', // optional
 *   });
 */
(function (global) {
  'use strict';

  var DEFAULT_WIDGET_OFF = {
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
  };

  function tiandituUrl(token) {
    return (
      'https://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0' +
      '&LAYER=img&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles' +
      '&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=' +
      (token || 'YOUR_TIANDITU_TOKEN')
    );
  }

  /**
   * @param {string|Element} container
   * @param {object} [options]
   * @param {string} [options.tiandituToken]
   * @param {string} [options.imageryUrl] - override XYZ template
   * @param {boolean} [options.worldTerrain] - use Terrain.fromWorldTerrain (needs Ion token)
   * @param {string} [options.terrainUrl] - CesiumTerrainProvider.fromUrl
   * @param {boolean} [options.showFps]
   * @param {boolean} [options.depthTestAgainstTerrain]
   * @param {object} [options.viewerOptions] - merged into Viewer constructor
   * @returns {Promise<Cesium.Viewer>}
   */
  async function createViewer(container, options) {
    options = options || {};
    var viewerOptions = Object.assign({}, DEFAULT_WIDGET_OFF, options.viewerOptions || {});

    if (options.worldTerrain && typeof Cesium.Terrain !== 'undefined') {
      viewerOptions.terrain = Cesium.Terrain.fromWorldTerrain(
        options.worldTerrainOptions || {}
      );
    }

    var viewer = new Cesium.Viewer(container, viewerOptions);

    var imageryUrl = options.imageryUrl || tiandituUrl(options.tiandituToken);
    viewer.imageryLayers.addImageryProvider(
      new Cesium.UrlTemplateImageryProvider({ url: imageryUrl })
    );

    if (options.terrainUrl) {
      viewer.terrainProvider = await Cesium.CesiumTerrainProvider.fromUrl(
        options.terrainUrl,
        options.terrainOptions || {}
      );
    }

    if (options.showFps) {
      viewer.scene.debugShowFramesPerSecond = true;
    }
    if (options.depthTestAgainstTerrain) {
      viewer.scene.globe.depthTestAgainstTerrain = true;
    }

    return viewer;
  }

  var api = { createViewer: createViewer, tiandituUrl: tiandituUrl };
  global.CesiumModern = Object.assign(global.CesiumModern || {}, api);

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
