/**
 * Animated wall MaterialProperty (vertical / horizontal scroll).
 * WebGL2-safe: uses texture() inside fabric source.
 * Requires global Cesium. Does not depend on a global viewer.
 *
 * Usage:
 *   material: new Cesium.DynamicWallMaterialProperty({
 *     color: Cesium.Color.CYAN,
 *     duration: 1500,
 *     trailImage: './wall.png',
 *     freely: 'vertical', // or 'standard'
 *     direction: '-',     // or '+'
 *     count: 2.0,
 *   })
 */
(function (global) {
  'use strict';

  var MATERIAL_TYPE = 'CesiumModernDynamicWall';
  var registered = false;

  function buildWallShader(options) {
    var count = options.count != null ? options.count : 2.0;
    var direction = options.direction === '+' ? '+' : '-';
    var freely = options.freely === 'standard' ? 'standard' : 'vertical';

    var sampleLine;
    if (freely === 'vertical') {
      sampleLine =
        'vec4 colorImage = texture(image, vec2(fract(st.s), fract(float(' +
        count +
        ') * st.t ' +
        direction +
        ' time)));';
    } else {
      sampleLine =
        'vec4 colorImage = texture(image, vec2(fract(float(' +
        count +
        ') * st.s ' +
        direction +
        ' time), fract(st.t)));';
    }

    return (
      'czm_material czm_getMaterial(czm_materialInput materialInput)\n' +
      '{\n' +
      '  czm_material material = czm_getDefaultMaterial(materialInput);\n' +
      '  vec2 st = materialInput.st;\n' +
      '  ' +
      sampleLine +
      '\n' +
      '  vec4 fragColor;\n' +
      '  fragColor.rgb = (colorImage.rgb + color.rgb) / 1.0;\n' +
      '  fragColor = czm_gammaCorrect(fragColor);\n' +
      '  material.diffuse = colorImage.rgb;\n' +
      '  material.alpha = colorImage.a;\n' +
      '  material.emission = fragColor.rgb;\n' +
      '  return material;\n' +
      '}\n'
    );
  }

  function ensureMaterial(options) {
    if (registered) {
      return;
    }
    Cesium.Material._materialCache.addMaterial(MATERIAL_TYPE, {
      fabric: {
        type: MATERIAL_TYPE,
        uniforms: {
          color: new Cesium.Color(1.0, 0.0, 0.0, 0.1),
          image: Cesium.Material.DefaultImageId,
          time: 0.0,
        },
        source: buildWallShader(options || {}),
      },
      translucent: function () {
        return true;
      },
    });
    registered = true;
  }

  /**
   * Re-register fabric source when scroll mode changes before first use.
   * Call Cesium.DynamicWallMaterialProperty.configure({ freely, direction, count }) once if needed.
   */
  function configure(options) {
    if (registered) {
      console.warn(
        '[DynamicWallMaterialProperty] configure() ignored after first material registration'
      );
      return;
    }
    ensureMaterial(options);
  }

  function DynamicWallMaterialProperty(options) {
    options = options || {};
    ensureMaterial(options);

    this._definitionChanged = new Cesium.Event();
    this._color = undefined;
    this._colorSubscription = undefined;
    this.color = options.color || Cesium.Color.BLUE;
    this.duration = options.duration || 1000;
    this.trailImage = options.trailImage;
    this._time = Date.now();
    this._scene = options.scene; // optional: for requestRenderMode
  }

  Object.defineProperties(DynamicWallMaterialProperty.prototype, {
    isConstant: {
      get: function () {
        return false;
      },
    },
    definitionChanged: {
      get: function () {
        return this._definitionChanged;
      },
    },
    color: Cesium.createPropertyDescriptor('color'),
  });

  DynamicWallMaterialProperty.prototype.getType = function () {
    return MATERIAL_TYPE;
  };

  DynamicWallMaterialProperty.prototype.getValue = function (time, result) {
    if (!Cesium.defined(result)) {
      result = {};
    }
    result.color = Cesium.Property.getValueOrClonedDefault(
      this._color,
      time,
      Cesium.Color.WHITE,
      result.color
    );
    result.image = this.trailImage;
    if (this.duration) {
      result.time = ((Date.now() - this._time) % this.duration) / this.duration;
    }
    if (this._scene && this._scene.requestRender) {
      this._scene.requestRender();
    }
    return result;
  };

  DynamicWallMaterialProperty.prototype.equals = function (other) {
    return (
      this === other ||
      (other instanceof DynamicWallMaterialProperty &&
        Cesium.Property.equals(this._color, other._color) &&
        this.trailImage === other.trailImage)
    );
  };

  DynamicWallMaterialProperty.configure = configure;
  Cesium.DynamicWallMaterialProperty = DynamicWallMaterialProperty;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DynamicWallMaterialProperty;
  }
})(typeof window !== 'undefined' ? window : globalThis);
