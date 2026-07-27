/**
 * Circle wave / ripple MaterialProperty for Entity ellipse/ellipse-like surfaces.
 * WebGL2-safe fabric source (czm_getMaterial, constant loop, no texture2D).
 * Requires global Cesium.
 *
 * Usage:
 *   material: new Cesium.CircleWaveMaterialProperty({
 *     color: '#FFCB33', duration: 3000, gradient: 0, count: 4
 *   })
 */
(function (global) {
  'use strict';

  function CircleWaveMaterialProperty(options) {
    options = options || {};
    this._definitionChanged = new Cesium.Event();
    if (typeof options.color === 'string') {
      this.color = Cesium.Color.fromCssColorString(options.color);
    } else {
      this.color = Cesium.defaultValue(options.color, Cesium.Color.RED);
    }
    this.duration = Cesium.defaultValue(options.duration, 1000);
    this.count = Cesium.defaultValue(options.count, 2);
    if (this.count <= 0) {
      this.count = 1;
    }
    this.gradient = Cesium.defaultValue(options.gradient, 0.1);
    if (this.gradient > 1) {
      this.gradient = 1;
    }
    this._time = Date.now();
  }

  Object.defineProperties(CircleWaveMaterialProperty.prototype, {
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
    gradient: Cesium.createPropertyDescriptor('gradient'),
    duration: Cesium.createPropertyDescriptor('duration'),
    count: Cesium.createPropertyDescriptor('count'),
  });

  CircleWaveMaterialProperty.prototype.getType = function () {
    return Cesium.Material.CircleWaveMaterialType;
  };

  CircleWaveMaterialProperty.prototype.getValue = function (time, result) {
    if (!Cesium.defined(result)) {
      result = {};
    }
    result.color = Cesium.Property.getValueOrClonedDefault(
      this.color,
      time,
      Cesium.Color.WHITE,
      result.color
    );
    result.time = ((Date.now() - this._time) % this.duration) / this.duration;
    result.count = this.count;
    result.gradient = 1 + 10 * (1 - this.gradient);
    return result;
  };

  CircleWaveMaterialProperty.prototype.equals = function (other) {
    return (
      this === other ||
      (other instanceof CircleWaveMaterialProperty &&
        Cesium.Property.equals(this.color, other.color) &&
        Cesium.Property.equals(this.duration, other.duration) &&
        Cesium.Property.equals(this.count, other.count) &&
        Cesium.Property.equals(this.gradient, other.gradient))
    );
  };

  Cesium.CircleWaveMaterialProperty = CircleWaveMaterialProperty;
  Cesium.Material.CircleWaveMaterialType = 'CircleWaveMaterial';
  Cesium.Material.CircleWaveSource =
    'czm_material czm_getMaterial(czm_materialInput materialInput)\n' +
    '{\n' +
    '  czm_material material = czm_getDefaultMaterial(materialInput);\n' +
    '  material.diffuse = 1.5 * color.rgb;\n' +
    '  vec2 st = materialInput.st;\n' +
    '  vec3 str = materialInput.str;\n' +
    '  float dis = distance(st, vec2(0.5, 0.5));\n' +
    '  float per = fract(time);\n' +
    '  if (abs(str.z) > 0.001) {\n' +
    '    discard;\n' +
    '  }\n' +
    '  if (dis > 0.5) {\n' +
    '    discard;\n' +
    '  } else {\n' +
    '    float perDis = 0.5 / count;\n' +
    '    float disNum;\n' +
    '    float bl = 0.0;\n' +
    '    for (int i = 0; i <= 9; i++) {\n' +
    '      if (float(i) <= count) {\n' +
    '        disNum = perDis * float(i) - dis + per / count;\n' +
    '        if (disNum > 0.0) {\n' +
    '          if (disNum < perDis) {\n' +
    '            bl = 1.0 - disNum / perDis;\n' +
    '          } else if (disNum - perDis < perDis) {\n' +
    '            bl = 1.0 - abs(1.0 - disNum / perDis);\n' +
    '          }\n' +
    '          material.alpha = pow(bl, gradient);\n' +
    '        }\n' +
    '      }\n' +
    '    }\n' +
    '  }\n' +
    '  return material;\n' +
    '}\n';

  Cesium.Material._materialCache.addMaterial(Cesium.Material.CircleWaveMaterialType, {
    fabric: {
      type: Cesium.Material.CircleWaveMaterialType,
      uniforms: {
        color: new Cesium.Color(181 / 255, 241 / 255, 254 / 255, 1.0),
        time: 1.0,
        count: 1.0,
        gradient: 0.1,
      },
      source: Cesium.Material.CircleWaveSource,
    },
    translucent: function () {
      return true;
    },
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CircleWaveMaterialProperty;
  }
})(typeof window !== 'undefined' ? window : globalThis);
