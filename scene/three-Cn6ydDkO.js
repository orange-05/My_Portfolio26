/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const hi = "170", ki = 2;
const Ri = 1009;
const Fi = 1023, ai = "", St = "srgb", oi = "srgb-linear", ui = "linear", Yt = "srgb";
class Vt {
  addEventListener(t, i) {
    this._listeners === void 0 && (this._listeners = {});
    const e = this._listeners;
    e[t] === void 0 && (e[t] = []), e[t].indexOf(i) === -1 && e[t].push(i);
  }
  hasEventListener(t, i) {
    if (this._listeners === void 0) return !1;
    const e = this._listeners;
    return e[t] !== void 0 && e[t].indexOf(i) !== -1;
  }
  removeEventListener(t, i) {
    if (this._listeners === void 0) return;
    const s = this._listeners[t];
    if (s !== void 0) {
      const n = s.indexOf(i);
      n !== -1 && s.splice(n, 1);
    }
  }
  dispatchEvent(t) {
    if (this._listeners === void 0) return;
    const e = this._listeners[t.type];
    if (e !== void 0) {
      t.target = this;
      const s = e.slice(0);
      for (let n = 0, r = s.length; n < r; n++)
        s[n].call(this, t);
      t.target = null;
    }
  }
}
const F = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
function Ft() {
  const y = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, i = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0;
  return (F[y & 255] + F[y >> 8 & 255] + F[y >> 16 & 255] + F[y >> 24 & 255] + "-" + F[t & 255] + F[t >> 8 & 255] + "-" + F[t >> 16 & 15 | 64] + F[t >> 24 & 255] + "-" + F[i & 63 | 128] + F[i >> 8 & 255] + "-" + F[i >> 16 & 255] + F[i >> 24 & 255] + F[e & 255] + F[e >> 8 & 255] + F[e >> 16 & 255] + F[e >> 24 & 255]).toLowerCase();
}
function V(y, t, i) {
  return Math.max(t, Math.min(i, y));
}
function ct(y, t) {
  switch (t.constructor) {
    case Float32Array:
      return y;
    case Uint32Array:
      return y / 4294967295;
    case Uint16Array:
      return y / 65535;
    case Uint8Array:
      return y / 255;
    case Int32Array:
      return Math.max(y / 2147483647, -1);
    case Int16Array:
      return Math.max(y / 32767, -1);
    case Int8Array:
      return Math.max(y / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function U(y, t) {
  switch (t.constructor) {
    case Float32Array:
      return y;
    case Uint32Array:
      return Math.round(y * 4294967295);
    case Uint16Array:
      return Math.round(y * 65535);
    case Uint8Array:
      return Math.round(y * 255);
    case Int32Array:
      return Math.round(y * 2147483647);
    case Int16Array:
      return Math.round(y * 32767);
    case Int8Array:
      return Math.round(y * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
class W {
  constructor(t = 0, i = 0) {
    W.prototype.isVector2 = !0, this.x = t, this.y = i;
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, i) {
    return this.x = t, this.y = i, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setComponent(t, i) {
    switch (t) {
      case 0:
        this.x = i;
        break;
      case 1:
        this.y = i;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  addVectors(t, i) {
    return this.x = t.x + i.x, this.y = t.y + i.y, this;
  }
  addScaledVector(t, i) {
    return this.x += t.x * i, this.y += t.y * i, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  subVectors(t, i) {
    return this.x = t.x - i.x, this.y = t.y - i.y, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    const i = this.x, e = this.y, s = t.elements;
    return this.x = s[0] * i + s[3] * e + s[6], this.y = s[1] * i + s[4] * e + s[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, i) {
    return this.x = Math.max(t.x, Math.min(i.x, this.x)), this.y = Math.max(t.y, Math.min(i.y, this.y)), this;
  }
  clampScalar(t, i) {
    return this.x = Math.max(t, Math.min(i, this.x)), this.y = Math.max(t, Math.min(i, this.y)), this;
  }
  clampLength(t, i) {
    const e = this.length();
    return this.divideScalar(e || 1).multiplyScalar(Math.max(t, Math.min(i, e)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(t) {
    const i = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (i === 0) return Math.PI / 2;
    const e = this.dot(t) / i;
    return Math.acos(V(e, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const i = this.x - t.x, e = this.y - t.y;
    return i * i + e * e;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, i) {
    return this.x += (t.x - this.x) * i, this.y += (t.y - this.y) * i, this;
  }
  lerpVectors(t, i, e) {
    return this.x = t.x + (i.x - t.x) * e, this.y = t.y + (i.y - t.y) * e, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, i = 0) {
    return this.x = t[i], this.y = t[i + 1], this;
  }
  toArray(t = [], i = 0) {
    return t[i] = this.x, t[i + 1] = this.y, t;
  }
  fromBufferAttribute(t, i) {
    return this.x = t.getX(i), this.y = t.getY(i), this;
  }
  rotateAround(t, i) {
    const e = Math.cos(i), s = Math.sin(i), n = this.x - t.x, r = this.y - t.y;
    return this.x = n * e - r * s + t.x, this.y = n * s + r * e + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class J {
  constructor(t, i, e, s, n, r, a, h, o) {
    J.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, i, e, s, n, r, a, h, o);
  }
  set(t, i, e, s, n, r, a, h, o) {
    const u = this.elements;
    return u[0] = t, u[1] = s, u[2] = a, u[3] = i, u[4] = n, u[5] = h, u[6] = e, u[7] = r, u[8] = o, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  copy(t) {
    const i = this.elements, e = t.elements;
    return i[0] = e[0], i[1] = e[1], i[2] = e[2], i[3] = e[3], i[4] = e[4], i[5] = e[5], i[6] = e[6], i[7] = e[7], i[8] = e[8], this;
  }
  extractBasis(t, i, e) {
    return t.setFromMatrix3Column(this, 0), i.setFromMatrix3Column(this, 1), e.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(t) {
    const i = t.elements;
    return this.set(
      i[0],
      i[4],
      i[8],
      i[1],
      i[5],
      i[9],
      i[2],
      i[6],
      i[10]
    ), this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, i) {
    const e = t.elements, s = i.elements, n = this.elements, r = e[0], a = e[3], h = e[6], o = e[1], u = e[4], l = e[7], m = e[2], c = e[5], d = e[8], p = s[0], M = s[3], g = s[6], f = s[1], _ = s[4], b = s[7], w = s[2], S = s[5], A = s[8];
    return n[0] = r * p + a * f + h * w, n[3] = r * M + a * _ + h * S, n[6] = r * g + a * b + h * A, n[1] = o * p + u * f + l * w, n[4] = o * M + u * _ + l * S, n[7] = o * g + u * b + l * A, n[2] = m * p + c * f + d * w, n[5] = m * M + c * _ + d * S, n[8] = m * g + c * b + d * A, this;
  }
  multiplyScalar(t) {
    const i = this.elements;
    return i[0] *= t, i[3] *= t, i[6] *= t, i[1] *= t, i[4] *= t, i[7] *= t, i[2] *= t, i[5] *= t, i[8] *= t, this;
  }
  determinant() {
    const t = this.elements, i = t[0], e = t[1], s = t[2], n = t[3], r = t[4], a = t[5], h = t[6], o = t[7], u = t[8];
    return i * r * u - i * a * o - e * n * u + e * a * h + s * n * o - s * r * h;
  }
  invert() {
    const t = this.elements, i = t[0], e = t[1], s = t[2], n = t[3], r = t[4], a = t[5], h = t[6], o = t[7], u = t[8], l = u * r - a * o, m = a * h - u * n, c = o * n - r * h, d = i * l + e * m + s * c;
    if (d === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const p = 1 / d;
    return t[0] = l * p, t[1] = (s * o - u * e) * p, t[2] = (a * e - s * r) * p, t[3] = m * p, t[4] = (u * i - s * h) * p, t[5] = (s * n - a * i) * p, t[6] = c * p, t[7] = (e * h - o * i) * p, t[8] = (r * i - e * n) * p, this;
  }
  transpose() {
    let t;
    const i = this.elements;
    return t = i[1], i[1] = i[3], i[3] = t, t = i[2], i[2] = i[6], i[6] = t, t = i[5], i[5] = i[7], i[7] = t, this;
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    const i = this.elements;
    return t[0] = i[0], t[1] = i[3], t[2] = i[6], t[3] = i[1], t[4] = i[4], t[5] = i[7], t[6] = i[2], t[7] = i[5], t[8] = i[8], this;
  }
  setUvTransform(t, i, e, s, n, r, a) {
    const h = Math.cos(n), o = Math.sin(n);
    return this.set(
      e * h,
      e * o,
      -e * (h * r + o * a) + r + t,
      -s * o,
      s * h,
      -s * (-o * r + h * a) + a + i,
      0,
      0,
      1
    ), this;
  }
  //
  scale(t, i) {
    return this.premultiply(Pt.makeScale(t, i)), this;
  }
  rotate(t) {
    return this.premultiply(Pt.makeRotation(-t)), this;
  }
  translate(t, i) {
    return this.premultiply(Pt.makeTranslation(t, i)), this;
  }
  // for 2D Transforms
  makeTranslation(t, i) {
    return t.isVector2 ? this.set(
      1,
      0,
      t.x,
      0,
      1,
      t.y,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      t,
      0,
      1,
      i,
      0,
      0,
      1
    ), this;
  }
  makeRotation(t) {
    const i = Math.cos(t), e = Math.sin(t);
    return this.set(
      i,
      -e,
      0,
      e,
      i,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(t, i) {
    return this.set(
      t,
      0,
      0,
      0,
      i,
      0,
      0,
      0,
      1
    ), this;
  }
  //
  equals(t) {
    const i = this.elements, e = t.elements;
    for (let s = 0; s < 9; s++)
      if (i[s] !== e[s]) return !1;
    return !0;
  }
  fromArray(t, i = 0) {
    for (let e = 0; e < 9; e++)
      this.elements[e] = t[e + i];
    return this;
  }
  toArray(t = [], i = 0) {
    const e = this.elements;
    return t[i] = e[0], t[i + 1] = e[1], t[i + 2] = e[2], t[i + 3] = e[3], t[i + 4] = e[4], t[i + 5] = e[5], t[i + 6] = e[6], t[i + 7] = e[7], t[i + 8] = e[8], t;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const Pt = /* @__PURE__ */ new J();
function mi(y) {
  for (let t = y.length - 1; t >= 0; --t)
    if (y[t] >= 65535) return !0;
  return !1;
}
function Gt(y) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", y);
}
const di = {
  enabled: !0,
  workingColorSpace: oi,
  /**
   * Implementations of supported color spaces.
   *
   * Required:
   *	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
   *	- whitePoint: reference white [ x y ]
   *	- transfer: transfer function (pre-defined)
   *	- toXYZ: Matrix3 RGB to XYZ transform
   *	- fromXYZ: Matrix3 XYZ to RGB transform
   *	- luminanceCoefficients: RGB luminance coefficients
   *
   * Optional:
   *  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace }
   *  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
   *
   * Reference:
   * - https://www.russellcottrell.com/photo/matrixCalculator.htm
   */
  spaces: {},
  convert: function(y, t, i) {
    return this.enabled === !1 || t === i || !t || !i || (this.spaces[t].transfer === Yt && (y.r = ut(y.r), y.g = ut(y.g), y.b = ut(y.b)), this.spaces[t].primaries !== this.spaces[i].primaries && (y.applyMatrix3(this.spaces[t].toXYZ), y.applyMatrix3(this.spaces[i].fromXYZ)), this.spaces[i].transfer === Yt && (y.r = Nt(y.r), y.g = Nt(y.g), y.b = Nt(y.b))), y;
  },
  fromWorkingColorSpace: function(y, t) {
    return this.convert(y, this.workingColorSpace, t);
  },
  toWorkingColorSpace: function(y, t) {
    return this.convert(y, t, this.workingColorSpace);
  },
  getPrimaries: function(y) {
    return this.spaces[y].primaries;
  },
  getTransfer: function(y) {
    return y === ai ? ui : this.spaces[y].transfer;
  },
  getLuminanceCoefficients: function(y, t = this.workingColorSpace) {
    return y.fromArray(this.spaces[t].luminanceCoefficients);
  },
  define: function(y) {
    Object.assign(this.spaces, y);
  },
  // Internal APIs
  _getMatrix: function(y, t, i) {
    return y.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ);
  },
  _getDrawingBufferColorSpace: function(y) {
    return this.spaces[y].outputColorSpaceConfig.drawingBufferColorSpace;
  },
  _getUnpackColorSpace: function(y = this.workingColorSpace) {
    return this.spaces[y].workingColorSpaceConfig.unpackColorSpace;
  }
};
function ut(y) {
  return y < 0.04045 ? y * 0.0773993808 : Math.pow(y * 0.9478672986 + 0.0521327014, 2.4);
}
function Nt(y) {
  return y < 31308e-7 ? y * 12.92 : 1.055 * Math.pow(y, 0.41666) - 0.055;
}
const vt = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], jt = [0.2126, 0.7152, 0.0722], Ht = [0.3127, 0.329], Jt = /* @__PURE__ */ new J().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), $t = /* @__PURE__ */ new J().set(
  3.2409699,
  -1.5373832,
  -0.4986108,
  -0.9692436,
  1.8759675,
  0.0415551,
  0.0556301,
  -0.203977,
  1.0569715
);
di.define({
  [oi]: {
    primaries: vt,
    whitePoint: Ht,
    transfer: ui,
    toXYZ: Jt,
    fromXYZ: $t,
    luminanceCoefficients: jt,
    workingColorSpaceConfig: { unpackColorSpace: St },
    outputColorSpaceConfig: { drawingBufferColorSpace: St }
  },
  [St]: {
    primaries: vt,
    whitePoint: Ht,
    transfer: Yt,
    toXYZ: Jt,
    fromXYZ: $t,
    luminanceCoefficients: jt,
    outputColorSpaceConfig: { drawingBufferColorSpace: St }
  }
});
let it;
class yi {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let i;
    if (t instanceof HTMLCanvasElement)
      i = t;
    else {
      it === void 0 && (it = Gt("canvas")), it.width = t.width, it.height = t.height;
      const e = it.getContext("2d");
      t instanceof ImageData ? e.putImageData(t, 0, 0) : e.drawImage(t, 0, 0, t.width, t.height), i = it;
    }
    return i.width > 2048 || i.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), i.toDataURL("image/jpeg", 0.6)) : i.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const i = Gt("canvas");
      i.width = t.width, i.height = t.height;
      const e = i.getContext("2d");
      e.drawImage(t, 0, 0, t.width, t.height);
      const s = e.getImageData(0, 0, t.width, t.height), n = s.data;
      for (let r = 0; r < n.length; r++)
        n[r] = ut(n[r] / 255) * 255;
      return e.putImageData(s, 0, 0), i;
    } else if (t.data) {
      const i = t.data.slice(0);
      for (let e = 0; e < i.length; e++)
        i instanceof Uint8Array || i instanceof Uint8ClampedArray ? i[e] = Math.floor(ut(i[e] / 255) * 255) : i[e] = ut(i[e]);
      return {
        data: i,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let pi = 0;
class xi {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: pi++ }), this.uuid = Ft(), this.data = t, this.dataReady = !0, this.version = 0;
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  toJSON(t) {
    const i = t === void 0 || typeof t == "string";
    if (!i && t.images[this.uuid] !== void 0)
      return t.images[this.uuid];
    const e = {
      uuid: this.uuid,
      url: ""
    }, s = this.data;
    if (s !== null) {
      let n;
      if (Array.isArray(s)) {
        n = [];
        for (let r = 0, a = s.length; r < a; r++)
          s[r].isDataTexture ? n.push(Ot(s[r].image)) : n.push(Ot(s[r]));
      } else
        n = Ot(s);
      e.url = n;
    }
    return i || (t.images[this.uuid] = e), e;
  }
}
function Ot(y) {
  return typeof HTMLImageElement < "u" && y instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && y instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && y instanceof ImageBitmap ? yi.getDataURL(y) : y.data ? {
    data: Array.from(y.data),
    width: y.width,
    height: y.height,
    type: y.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let fi = 0;
class K extends Vt {
  constructor(t = K.DEFAULT_IMAGE, i = K.DEFAULT_MAPPING, e = 1001, s = 1001, n = 1006, r = 1008, a = 1023, h = 1009, o = K.DEFAULT_ANISOTROPY, u = ai) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: fi++ }), this.uuid = Ft(), this.name = "", this.source = new xi(t), this.mipmaps = [], this.mapping = i, this.channel = 0, this.wrapS = e, this.wrapT = s, this.magFilter = n, this.minFilter = r, this.anisotropy = o, this.format = a, this.internalFormat = null, this.type = h, this.offset = new W(0, 0), this.repeat = new W(1, 1), this.center = new W(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new J(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
  }
  get image() {
    return this.source.data;
  }
  set image(t = null) {
    this.source.data = t;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this;
  }
  toJSON(t) {
    const i = t === void 0 || typeof t == "string";
    if (!i && t.textures[this.uuid] !== void 0)
      return t.textures[this.uuid];
    const e = {
      metadata: {
        version: 4.6,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(t).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (e.userData = this.userData), i || (t.textures[this.uuid] = e), e;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(t) {
    if (this.mapping !== 300) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1)
      switch (this.wrapS) {
        case 1e3:
          t.x = t.x - Math.floor(t.x);
          break;
        case 1001:
          t.x = t.x < 0 ? 0 : 1;
          break;
        case 1002:
          Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
          break;
      }
    if (t.y < 0 || t.y > 1)
      switch (this.wrapT) {
        case 1e3:
          t.y = t.y - Math.floor(t.y);
          break;
        case 1001:
          t.y = t.y < 0 ? 0 : 1;
          break;
        case 1002:
          Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
          break;
      }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  set needsUpdate(t) {
    t === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  set needsPMREMUpdate(t) {
    t === !0 && this.pmremVersion++;
  }
}
K.DEFAULT_IMAGE = null;
K.DEFAULT_MAPPING = 300;
K.DEFAULT_ANISOTROPY = 1;
class xt {
  constructor(t = 0, i = 0, e = 0, s = 1) {
    this.isQuaternion = !0, this._x = t, this._y = i, this._z = e, this._w = s;
  }
  static slerpFlat(t, i, e, s, n, r, a) {
    let h = e[s + 0], o = e[s + 1], u = e[s + 2], l = e[s + 3];
    const m = n[r + 0], c = n[r + 1], d = n[r + 2], p = n[r + 3];
    if (a === 0) {
      t[i + 0] = h, t[i + 1] = o, t[i + 2] = u, t[i + 3] = l;
      return;
    }
    if (a === 1) {
      t[i + 0] = m, t[i + 1] = c, t[i + 2] = d, t[i + 3] = p;
      return;
    }
    if (l !== p || h !== m || o !== c || u !== d) {
      let M = 1 - a;
      const g = h * m + o * c + u * d + l * p, f = g >= 0 ? 1 : -1, _ = 1 - g * g;
      if (_ > Number.EPSILON) {
        const w = Math.sqrt(_), S = Math.atan2(w, g * f);
        M = Math.sin(M * S) / w, a = Math.sin(a * S) / w;
      }
      const b = a * f;
      if (h = h * M + m * b, o = o * M + c * b, u = u * M + d * b, l = l * M + p * b, M === 1 - a) {
        const w = 1 / Math.sqrt(h * h + o * o + u * u + l * l);
        h *= w, o *= w, u *= w, l *= w;
      }
    }
    t[i] = h, t[i + 1] = o, t[i + 2] = u, t[i + 3] = l;
  }
  static multiplyQuaternionsFlat(t, i, e, s, n, r) {
    const a = e[s], h = e[s + 1], o = e[s + 2], u = e[s + 3], l = n[r], m = n[r + 1], c = n[r + 2], d = n[r + 3];
    return t[i] = a * d + u * l + h * c - o * m, t[i + 1] = h * d + u * m + o * l - a * c, t[i + 2] = o * d + u * c + a * m - h * l, t[i + 3] = u * d - a * l - h * m - o * c, t;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  set(t, i, e, s) {
    return this._x = t, this._y = i, this._z = e, this._w = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, i = !0) {
    const e = t._x, s = t._y, n = t._z, r = t._order, a = Math.cos, h = Math.sin, o = a(e / 2), u = a(s / 2), l = a(n / 2), m = h(e / 2), c = h(s / 2), d = h(n / 2);
    switch (r) {
      case "XYZ":
        this._x = m * u * l + o * c * d, this._y = o * c * l - m * u * d, this._z = o * u * d + m * c * l, this._w = o * u * l - m * c * d;
        break;
      case "YXZ":
        this._x = m * u * l + o * c * d, this._y = o * c * l - m * u * d, this._z = o * u * d - m * c * l, this._w = o * u * l + m * c * d;
        break;
      case "ZXY":
        this._x = m * u * l - o * c * d, this._y = o * c * l + m * u * d, this._z = o * u * d + m * c * l, this._w = o * u * l - m * c * d;
        break;
      case "ZYX":
        this._x = m * u * l - o * c * d, this._y = o * c * l + m * u * d, this._z = o * u * d - m * c * l, this._w = o * u * l + m * c * d;
        break;
      case "YZX":
        this._x = m * u * l + o * c * d, this._y = o * c * l + m * u * d, this._z = o * u * d - m * c * l, this._w = o * u * l - m * c * d;
        break;
      case "XZY":
        this._x = m * u * l - o * c * d, this._y = o * c * l - m * u * d, this._z = o * u * d + m * c * l, this._w = o * u * l + m * c * d;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + r);
    }
    return i === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, i) {
    const e = i / 2, s = Math.sin(e);
    return this._x = t.x * s, this._y = t.y * s, this._z = t.z * s, this._w = Math.cos(e), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    const i = t.elements, e = i[0], s = i[4], n = i[8], r = i[1], a = i[5], h = i[9], o = i[2], u = i[6], l = i[10], m = e + a + l;
    if (m > 0) {
      const c = 0.5 / Math.sqrt(m + 1);
      this._w = 0.25 / c, this._x = (u - h) * c, this._y = (n - o) * c, this._z = (r - s) * c;
    } else if (e > a && e > l) {
      const c = 2 * Math.sqrt(1 + e - a - l);
      this._w = (u - h) / c, this._x = 0.25 * c, this._y = (s + r) / c, this._z = (n + o) / c;
    } else if (a > l) {
      const c = 2 * Math.sqrt(1 + a - e - l);
      this._w = (n - o) / c, this._x = (s + r) / c, this._y = 0.25 * c, this._z = (h + u) / c;
    } else {
      const c = 2 * Math.sqrt(1 + l - e - a);
      this._w = (r - s) / c, this._x = (n + o) / c, this._y = (h + u) / c, this._z = 0.25 * c;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, i) {
    let e = t.dot(i) + 1;
    return e < Number.EPSILON ? (e = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = e) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = e)) : (this._x = t.y * i.z - t.z * i.y, this._y = t.z * i.x - t.x * i.z, this._z = t.x * i.y - t.y * i.x, this._w = e), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(V(this.dot(t), -1, 1)));
  }
  rotateTowards(t, i) {
    const e = this.angleTo(t);
    if (e === 0) return this;
    const s = Math.min(1, i / e);
    return this.slerp(t, s), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, i) {
    const e = t._x, s = t._y, n = t._z, r = t._w, a = i._x, h = i._y, o = i._z, u = i._w;
    return this._x = e * u + r * a + s * o - n * h, this._y = s * u + r * h + n * a - e * o, this._z = n * u + r * o + e * h - s * a, this._w = r * u - e * a - s * h - n * o, this._onChangeCallback(), this;
  }
  slerp(t, i) {
    if (i === 0) return this;
    if (i === 1) return this.copy(t);
    const e = this._x, s = this._y, n = this._z, r = this._w;
    let a = r * t._w + e * t._x + s * t._y + n * t._z;
    if (a < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, a = -a) : this.copy(t), a >= 1)
      return this._w = r, this._x = e, this._y = s, this._z = n, this;
    const h = 1 - a * a;
    if (h <= Number.EPSILON) {
      const c = 1 - i;
      return this._w = c * r + i * this._w, this._x = c * e + i * this._x, this._y = c * s + i * this._y, this._z = c * n + i * this._z, this.normalize(), this;
    }
    const o = Math.sqrt(h), u = Math.atan2(o, a), l = Math.sin((1 - i) * u) / o, m = Math.sin(i * u) / o;
    return this._w = r * l + this._w * m, this._x = e * l + this._x * m, this._y = s * l + this._y * m, this._z = n * l + this._z * m, this._onChangeCallback(), this;
  }
  slerpQuaternions(t, i, e) {
    return this.copy(t).slerp(i, e);
  }
  random() {
    const t = 2 * Math.PI * Math.random(), i = 2 * Math.PI * Math.random(), e = Math.random(), s = Math.sqrt(1 - e), n = Math.sqrt(e);
    return this.set(
      s * Math.sin(t),
      s * Math.cos(t),
      n * Math.sin(i),
      n * Math.cos(i)
    );
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  fromArray(t, i = 0) {
    return this._x = t[i], this._y = t[i + 1], this._z = t[i + 2], this._w = t[i + 3], this._onChangeCallback(), this;
  }
  toArray(t = [], i = 0) {
    return t[i] = this._x, t[i + 1] = this._y, t[i + 2] = this._z, t[i + 3] = this._w, t;
  }
  fromBufferAttribute(t, i) {
    return this._x = t.getX(i), this._y = t.getY(i), this._z = t.getZ(i), this._w = t.getW(i), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class x {
  constructor(t = 0, i = 0, e = 0) {
    x.prototype.isVector3 = !0, this.x = t, this.y = i, this.z = e;
  }
  set(t, i, e) {
    return e === void 0 && (e = this.z), this.x = t, this.y = i, this.z = e, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setComponent(t, i) {
    switch (t) {
      case 0:
        this.x = i;
        break;
      case 1:
        this.y = i;
        break;
      case 2:
        this.z = i;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  addVectors(t, i) {
    return this.x = t.x + i.x, this.y = t.y + i.y, this.z = t.z + i.z, this;
  }
  addScaledVector(t, i) {
    return this.x += t.x * i, this.y += t.y * i, this.z += t.z * i, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  subVectors(t, i) {
    return this.x = t.x - i.x, this.y = t.y - i.y, this.z = t.z - i.z, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  multiplyVectors(t, i) {
    return this.x = t.x * i.x, this.y = t.y * i.y, this.z = t.z * i.z, this;
  }
  applyEuler(t) {
    return this.applyQuaternion(Qt.setFromEuler(t));
  }
  applyAxisAngle(t, i) {
    return this.applyQuaternion(Qt.setFromAxisAngle(t, i));
  }
  applyMatrix3(t) {
    const i = this.x, e = this.y, s = this.z, n = t.elements;
    return this.x = n[0] * i + n[3] * e + n[6] * s, this.y = n[1] * i + n[4] * e + n[7] * s, this.z = n[2] * i + n[5] * e + n[8] * s, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    const i = this.x, e = this.y, s = this.z, n = t.elements, r = 1 / (n[3] * i + n[7] * e + n[11] * s + n[15]);
    return this.x = (n[0] * i + n[4] * e + n[8] * s + n[12]) * r, this.y = (n[1] * i + n[5] * e + n[9] * s + n[13]) * r, this.z = (n[2] * i + n[6] * e + n[10] * s + n[14]) * r, this;
  }
  applyQuaternion(t) {
    const i = this.x, e = this.y, s = this.z, n = t.x, r = t.y, a = t.z, h = t.w, o = 2 * (r * s - a * e), u = 2 * (a * i - n * s), l = 2 * (n * e - r * i);
    return this.x = i + h * o + r * l - a * u, this.y = e + h * u + a * o - n * l, this.z = s + h * l + n * u - r * o, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    const i = this.x, e = this.y, s = this.z, n = t.elements;
    return this.x = n[0] * i + n[4] * e + n[8] * s, this.y = n[1] * i + n[5] * e + n[9] * s, this.z = n[2] * i + n[6] * e + n[10] * s, this.normalize();
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  clamp(t, i) {
    return this.x = Math.max(t.x, Math.min(i.x, this.x)), this.y = Math.max(t.y, Math.min(i.y, this.y)), this.z = Math.max(t.z, Math.min(i.z, this.z)), this;
  }
  clampScalar(t, i) {
    return this.x = Math.max(t, Math.min(i, this.x)), this.y = Math.max(t, Math.min(i, this.y)), this.z = Math.max(t, Math.min(i, this.z)), this;
  }
  clampLength(t, i) {
    const e = this.length();
    return this.divideScalar(e || 1).multiplyScalar(Math.max(t, Math.min(i, e)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  // TODO lengthSquared?
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, i) {
    return this.x += (t.x - this.x) * i, this.y += (t.y - this.y) * i, this.z += (t.z - this.z) * i, this;
  }
  lerpVectors(t, i, e) {
    return this.x = t.x + (i.x - t.x) * e, this.y = t.y + (i.y - t.y) * e, this.z = t.z + (i.z - t.z) * e, this;
  }
  cross(t) {
    return this.crossVectors(this, t);
  }
  crossVectors(t, i) {
    const e = t.x, s = t.y, n = t.z, r = i.x, a = i.y, h = i.z;
    return this.x = s * h - n * a, this.y = n * r - e * h, this.z = e * a - s * r, this;
  }
  projectOnVector(t) {
    const i = t.lengthSq();
    if (i === 0) return this.set(0, 0, 0);
    const e = t.dot(this) / i;
    return this.copy(t).multiplyScalar(e);
  }
  projectOnPlane(t) {
    return Wt.copy(this).projectOnVector(t), this.sub(Wt);
  }
  reflect(t) {
    return this.sub(Wt.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const i = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (i === 0) return Math.PI / 2;
    const e = this.dot(t) / i;
    return Math.acos(V(e, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const i = this.x - t.x, e = this.y - t.y, s = this.z - t.z;
    return i * i + e * e + s * s;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, i, e) {
    const s = Math.sin(i) * t;
    return this.x = s * Math.sin(e), this.y = Math.cos(i) * t, this.z = s * Math.cos(e), this;
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, i, e) {
    return this.x = t * Math.sin(i), this.y = e, this.z = t * Math.cos(i), this;
  }
  setFromMatrixPosition(t) {
    const i = t.elements;
    return this.x = i[12], this.y = i[13], this.z = i[14], this;
  }
  setFromMatrixScale(t) {
    const i = this.setFromMatrixColumn(t, 0).length(), e = this.setFromMatrixColumn(t, 1).length(), s = this.setFromMatrixColumn(t, 2).length();
    return this.x = i, this.y = e, this.z = s, this;
  }
  setFromMatrixColumn(t, i) {
    return this.fromArray(t.elements, i * 4);
  }
  setFromMatrix3Column(t, i) {
    return this.fromArray(t.elements, i * 3);
  }
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, i = 0) {
    return this.x = t[i], this.y = t[i + 1], this.z = t[i + 2], this;
  }
  toArray(t = [], i = 0) {
    return t[i] = this.x, t[i + 1] = this.y, t[i + 2] = this.z, t;
  }
  fromBufferAttribute(t, i) {
    return this.x = t.getX(i), this.y = t.getY(i), this.z = t.getZ(i), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const t = Math.random() * Math.PI * 2, i = Math.random() * 2 - 1, e = Math.sqrt(1 - i * i);
    return this.x = e * Math.cos(t), this.y = i, this.z = e * Math.sin(t), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const Wt = /* @__PURE__ */ new x(), Qt = /* @__PURE__ */ new xt();
class ft {
  constructor(t = new x(1 / 0, 1 / 0, 1 / 0), i = new x(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = i;
  }
  set(t, i) {
    return this.min.copy(t), this.max.copy(i), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let i = 0, e = t.length; i < e; i += 3)
      this.expandByPoint(q.fromArray(t, i));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let i = 0, e = t.count; i < e; i++)
      this.expandByPoint(q.fromBufferAttribute(t, i));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let i = 0, e = t.length; i < e; i++)
      this.expandByPoint(t[i]);
    return this;
  }
  setFromCenterAndSize(t, i) {
    const e = q.copy(i).multiplyScalar(0.5);
    return this.min.copy(t).sub(e), this.max.copy(t).add(e), this;
  }
  setFromObject(t, i = !1) {
    return this.makeEmpty(), this.expandByObject(t, i);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  expandByObject(t, i = !1) {
    t.updateWorldMatrix(!1, !1);
    const e = t.geometry;
    if (e !== void 0) {
      const n = e.getAttribute("position");
      if (i === !0 && n !== void 0 && t.isInstancedMesh !== !0)
        for (let r = 0, a = n.count; r < a; r++)
          t.isMesh === !0 ? t.getVertexPosition(r, q) : q.fromBufferAttribute(n, r), q.applyMatrix4(t.matrixWorld), this.expandByPoint(q);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), Bt.copy(t.boundingBox)) : (e.boundingBox === null && e.computeBoundingBox(), Bt.copy(e.boundingBox)), Bt.applyMatrix4(t.matrixWorld), this.union(Bt);
    }
    const s = t.children;
    for (let n = 0, r = s.length; n < r; n++)
      this.expandByObject(s[n], i);
    return this;
  }
  containsPoint(t) {
    return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  getParameter(t, i) {
    return i.set(
      (t.x - this.min.x) / (this.max.x - this.min.x),
      (t.y - this.min.y) / (this.max.y - this.min.y),
      (t.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  intersectsBox(t) {
    return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
  }
  intersectsSphere(t) {
    return this.clampPoint(t.center, q), q.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let i, e;
    return t.normal.x > 0 ? (i = t.normal.x * this.min.x, e = t.normal.x * this.max.x) : (i = t.normal.x * this.max.x, e = t.normal.x * this.min.x), t.normal.y > 0 ? (i += t.normal.y * this.min.y, e += t.normal.y * this.max.y) : (i += t.normal.y * this.max.y, e += t.normal.y * this.min.y), t.normal.z > 0 ? (i += t.normal.z * this.min.z, e += t.normal.z * this.max.z) : (i += t.normal.z * this.max.z, e += t.normal.z * this.min.z), i <= -t.constant && e >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(mt), Ct.subVectors(this.max, mt), et.subVectors(t.a, mt), st.subVectors(t.b, mt), nt.subVectors(t.c, mt), G.subVectors(st, et), v.subVectors(nt, st), $.subVectors(et, nt);
    let i = [
      0,
      -G.z,
      G.y,
      0,
      -v.z,
      v.y,
      0,
      -$.z,
      $.y,
      G.z,
      0,
      -G.x,
      v.z,
      0,
      -v.x,
      $.z,
      0,
      -$.x,
      -G.y,
      G.x,
      0,
      -v.y,
      v.x,
      0,
      -$.y,
      $.x,
      0
    ];
    return !qt(i, et, st, nt, Ct) || (i = [1, 0, 0, 0, 1, 0, 0, 0, 1], !qt(i, et, st, nt, Ct)) ? !1 : (Et.crossVectors(G, v), i = [Et.x, Et.y, Et.z], qt(i, et, st, nt, Ct));
  }
  clampPoint(t, i) {
    return i.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, q).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(q).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (D[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), D[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), D[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), D[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), D[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), D[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), D[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), D[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(D), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const D = [
  /* @__PURE__ */ new x(),
  /* @__PURE__ */ new x(),
  /* @__PURE__ */ new x(),
  /* @__PURE__ */ new x(),
  /* @__PURE__ */ new x(),
  /* @__PURE__ */ new x(),
  /* @__PURE__ */ new x(),
  /* @__PURE__ */ new x()
], q = /* @__PURE__ */ new x(), Bt = /* @__PURE__ */ new ft(), et = /* @__PURE__ */ new x(), st = /* @__PURE__ */ new x(), nt = /* @__PURE__ */ new x(), G = /* @__PURE__ */ new x(), v = /* @__PURE__ */ new x(), $ = /* @__PURE__ */ new x(), mt = /* @__PURE__ */ new x(), Ct = /* @__PURE__ */ new x(), Et = /* @__PURE__ */ new x(), Q = /* @__PURE__ */ new x();
function qt(y, t, i, e, s) {
  for (let n = 0, r = y.length - 3; n <= r; n += 3) {
    Q.fromArray(y, n);
    const a = s.x * Math.abs(Q.x) + s.y * Math.abs(Q.y) + s.z * Math.abs(Q.z), h = t.dot(Q), o = i.dot(Q), u = e.dot(Q);
    if (Math.max(-Math.max(h, o, u), Math.min(h, o, u)) > a)
      return !1;
  }
  return !0;
}
const gi = /* @__PURE__ */ new ft(), dt = /* @__PURE__ */ new x(), Lt = /* @__PURE__ */ new x();
class _i {
  constructor(t = new x(), i = -1) {
    this.isSphere = !0, this.center = t, this.radius = i;
  }
  set(t, i) {
    return this.center.copy(t), this.radius = i, this;
  }
  setFromPoints(t, i) {
    const e = this.center;
    i !== void 0 ? e.copy(i) : gi.setFromPoints(t).getCenter(e);
    let s = 0;
    for (let n = 0, r = t.length; n < r; n++)
      s = Math.max(s, e.distanceToSquared(t[n]));
    return this.radius = Math.sqrt(s), this;
  }
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    const i = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= i * i;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, i) {
    const e = this.center.distanceToSquared(t);
    return i.copy(t), e > this.radius * this.radius && (i.sub(this.center).normalize(), i.multiplyScalar(this.radius).add(this.center)), i;
  }
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  translate(t) {
    return this.center.add(t), this;
  }
  expandByPoint(t) {
    if (this.isEmpty())
      return this.center.copy(t), this.radius = 0, this;
    dt.subVectors(t, this.center);
    const i = dt.lengthSq();
    if (i > this.radius * this.radius) {
      const e = Math.sqrt(i), s = (e - this.radius) * 0.5;
      this.center.addScaledVector(dt, s / e), this.radius += s;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (Lt.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(dt.copy(t.center).add(Lt)), this.expandByPoint(dt.copy(t.center).sub(Lt))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class X {
  constructor(t, i, e, s, n, r, a, h, o, u, l, m, c, d, p, M) {
    X.prototype.isMatrix4 = !0, this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, i, e, s, n, r, a, h, o, u, l, m, c, d, p, M);
  }
  set(t, i, e, s, n, r, a, h, o, u, l, m, c, d, p, M) {
    const g = this.elements;
    return g[0] = t, g[4] = i, g[8] = e, g[12] = s, g[1] = n, g[5] = r, g[9] = a, g[13] = h, g[2] = o, g[6] = u, g[10] = l, g[14] = m, g[3] = c, g[7] = d, g[11] = p, g[15] = M, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  clone() {
    return new X().fromArray(this.elements);
  }
  copy(t) {
    const i = this.elements, e = t.elements;
    return i[0] = e[0], i[1] = e[1], i[2] = e[2], i[3] = e[3], i[4] = e[4], i[5] = e[5], i[6] = e[6], i[7] = e[7], i[8] = e[8], i[9] = e[9], i[10] = e[10], i[11] = e[11], i[12] = e[12], i[13] = e[13], i[14] = e[14], i[15] = e[15], this;
  }
  copyPosition(t) {
    const i = this.elements, e = t.elements;
    return i[12] = e[12], i[13] = e[13], i[14] = e[14], this;
  }
  setFromMatrix3(t) {
    const i = t.elements;
    return this.set(
      i[0],
      i[3],
      i[6],
      0,
      i[1],
      i[4],
      i[7],
      0,
      i[2],
      i[5],
      i[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractBasis(t, i, e) {
    return t.setFromMatrixColumn(this, 0), i.setFromMatrixColumn(this, 1), e.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(t, i, e) {
    return this.set(
      t.x,
      i.x,
      e.x,
      0,
      t.y,
      i.y,
      e.y,
      0,
      t.z,
      i.z,
      e.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractRotation(t) {
    const i = this.elements, e = t.elements, s = 1 / rt.setFromMatrixColumn(t, 0).length(), n = 1 / rt.setFromMatrixColumn(t, 1).length(), r = 1 / rt.setFromMatrixColumn(t, 2).length();
    return i[0] = e[0] * s, i[1] = e[1] * s, i[2] = e[2] * s, i[3] = 0, i[4] = e[4] * n, i[5] = e[5] * n, i[6] = e[6] * n, i[7] = 0, i[8] = e[8] * r, i[9] = e[9] * r, i[10] = e[10] * r, i[11] = 0, i[12] = 0, i[13] = 0, i[14] = 0, i[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const i = this.elements, e = t.x, s = t.y, n = t.z, r = Math.cos(e), a = Math.sin(e), h = Math.cos(s), o = Math.sin(s), u = Math.cos(n), l = Math.sin(n);
    if (t.order === "XYZ") {
      const m = r * u, c = r * l, d = a * u, p = a * l;
      i[0] = h * u, i[4] = -h * l, i[8] = o, i[1] = c + d * o, i[5] = m - p * o, i[9] = -a * h, i[2] = p - m * o, i[6] = d + c * o, i[10] = r * h;
    } else if (t.order === "YXZ") {
      const m = h * u, c = h * l, d = o * u, p = o * l;
      i[0] = m + p * a, i[4] = d * a - c, i[8] = r * o, i[1] = r * l, i[5] = r * u, i[9] = -a, i[2] = c * a - d, i[6] = p + m * a, i[10] = r * h;
    } else if (t.order === "ZXY") {
      const m = h * u, c = h * l, d = o * u, p = o * l;
      i[0] = m - p * a, i[4] = -r * l, i[8] = d + c * a, i[1] = c + d * a, i[5] = r * u, i[9] = p - m * a, i[2] = -r * o, i[6] = a, i[10] = r * h;
    } else if (t.order === "ZYX") {
      const m = r * u, c = r * l, d = a * u, p = a * l;
      i[0] = h * u, i[4] = d * o - c, i[8] = m * o + p, i[1] = h * l, i[5] = p * o + m, i[9] = c * o - d, i[2] = -o, i[6] = a * h, i[10] = r * h;
    } else if (t.order === "YZX") {
      const m = r * h, c = r * o, d = a * h, p = a * o;
      i[0] = h * u, i[4] = p - m * l, i[8] = d * l + c, i[1] = l, i[5] = r * u, i[9] = -a * u, i[2] = -o * u, i[6] = c * l + d, i[10] = m - p * l;
    } else if (t.order === "XZY") {
      const m = r * h, c = r * o, d = a * h, p = a * o;
      i[0] = h * u, i[4] = -l, i[8] = o * u, i[1] = m * l + p, i[5] = r * u, i[9] = c * l - d, i[2] = d * l - c, i[6] = a * u, i[10] = p * l + m;
    }
    return i[3] = 0, i[7] = 0, i[11] = 0, i[12] = 0, i[13] = 0, i[14] = 0, i[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(Mi, t, bi);
  }
  lookAt(t, i, e) {
    const s = this.elements;
    return P.subVectors(t, i), P.lengthSq() === 0 && (P.z = 1), P.normalize(), j.crossVectors(e, P), j.lengthSq() === 0 && (Math.abs(e.z) === 1 ? P.x += 1e-4 : P.z += 1e-4, P.normalize(), j.crossVectors(e, P)), j.normalize(), Tt.crossVectors(P, j), s[0] = j.x, s[4] = Tt.x, s[8] = P.x, s[1] = j.y, s[5] = Tt.y, s[9] = P.y, s[2] = j.z, s[6] = Tt.z, s[10] = P.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, i) {
    const e = t.elements, s = i.elements, n = this.elements, r = e[0], a = e[4], h = e[8], o = e[12], u = e[1], l = e[5], m = e[9], c = e[13], d = e[2], p = e[6], M = e[10], g = e[14], f = e[3], _ = e[7], b = e[11], w = e[15], S = s[0], A = s[4], z = s[8], B = s[12], C = s[1], E = s[5], I = s[9], R = s[13], Z = s[2], gt = s[6], _t = s[10], Mt = s[14], bt = s[3], zt = s[7], wt = s[11], At = s[15];
    return n[0] = r * S + a * C + h * Z + o * bt, n[4] = r * A + a * E + h * gt + o * zt, n[8] = r * z + a * I + h * _t + o * wt, n[12] = r * B + a * R + h * Mt + o * At, n[1] = u * S + l * C + m * Z + c * bt, n[5] = u * A + l * E + m * gt + c * zt, n[9] = u * z + l * I + m * _t + c * wt, n[13] = u * B + l * R + m * Mt + c * At, n[2] = d * S + p * C + M * Z + g * bt, n[6] = d * A + p * E + M * gt + g * zt, n[10] = d * z + p * I + M * _t + g * wt, n[14] = d * B + p * R + M * Mt + g * At, n[3] = f * S + _ * C + b * Z + w * bt, n[7] = f * A + _ * E + b * gt + w * zt, n[11] = f * z + _ * I + b * _t + w * wt, n[15] = f * B + _ * R + b * Mt + w * At, this;
  }
  multiplyScalar(t) {
    const i = this.elements;
    return i[0] *= t, i[4] *= t, i[8] *= t, i[12] *= t, i[1] *= t, i[5] *= t, i[9] *= t, i[13] *= t, i[2] *= t, i[6] *= t, i[10] *= t, i[14] *= t, i[3] *= t, i[7] *= t, i[11] *= t, i[15] *= t, this;
  }
  determinant() {
    const t = this.elements, i = t[0], e = t[4], s = t[8], n = t[12], r = t[1], a = t[5], h = t[9], o = t[13], u = t[2], l = t[6], m = t[10], c = t[14], d = t[3], p = t[7], M = t[11], g = t[15];
    return d * (+n * h * l - s * o * l - n * a * m + e * o * m + s * a * c - e * h * c) + p * (+i * h * c - i * o * m + n * r * m - s * r * c + s * o * u - n * h * u) + M * (+i * o * l - i * a * c - n * r * l + e * r * c + n * a * u - e * o * u) + g * (-s * a * u - i * h * l + i * a * m + s * r * l - e * r * m + e * h * u);
  }
  transpose() {
    const t = this.elements;
    let i;
    return i = t[1], t[1] = t[4], t[4] = i, i = t[2], t[2] = t[8], t[8] = i, i = t[6], t[6] = t[9], t[9] = i, i = t[3], t[3] = t[12], t[12] = i, i = t[7], t[7] = t[13], t[13] = i, i = t[11], t[11] = t[14], t[14] = i, this;
  }
  setPosition(t, i, e) {
    const s = this.elements;
    return t.isVector3 ? (s[12] = t.x, s[13] = t.y, s[14] = t.z) : (s[12] = t, s[13] = i, s[14] = e), this;
  }
  invert() {
    const t = this.elements, i = t[0], e = t[1], s = t[2], n = t[3], r = t[4], a = t[5], h = t[6], o = t[7], u = t[8], l = t[9], m = t[10], c = t[11], d = t[12], p = t[13], M = t[14], g = t[15], f = l * M * o - p * m * o + p * h * c - a * M * c - l * h * g + a * m * g, _ = d * m * o - u * M * o - d * h * c + r * M * c + u * h * g - r * m * g, b = u * p * o - d * l * o + d * a * c - r * p * c - u * a * g + r * l * g, w = d * l * h - u * p * h - d * a * m + r * p * m + u * a * M - r * l * M, S = i * f + e * _ + s * b + n * w;
    if (S === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const A = 1 / S;
    return t[0] = f * A, t[1] = (p * m * n - l * M * n - p * s * c + e * M * c + l * s * g - e * m * g) * A, t[2] = (a * M * n - p * h * n + p * s * o - e * M * o - a * s * g + e * h * g) * A, t[3] = (l * h * n - a * m * n - l * s * o + e * m * o + a * s * c - e * h * c) * A, t[4] = _ * A, t[5] = (u * M * n - d * m * n + d * s * c - i * M * c - u * s * g + i * m * g) * A, t[6] = (d * h * n - r * M * n - d * s * o + i * M * o + r * s * g - i * h * g) * A, t[7] = (r * m * n - u * h * n + u * s * o - i * m * o - r * s * c + i * h * c) * A, t[8] = b * A, t[9] = (d * l * n - u * p * n - d * e * c + i * p * c + u * e * g - i * l * g) * A, t[10] = (r * p * n - d * a * n + d * e * o - i * p * o - r * e * g + i * a * g) * A, t[11] = (u * a * n - r * l * n - u * e * o + i * l * o + r * e * c - i * a * c) * A, t[12] = w * A, t[13] = (u * p * s - d * l * s + d * e * m - i * p * m - u * e * M + i * l * M) * A, t[14] = (d * a * s - r * p * s - d * e * h + i * p * h + r * e * M - i * a * M) * A, t[15] = (r * l * s - u * a * s + u * e * h - i * l * h - r * e * m + i * a * m) * A, this;
  }
  scale(t) {
    const i = this.elements, e = t.x, s = t.y, n = t.z;
    return i[0] *= e, i[4] *= s, i[8] *= n, i[1] *= e, i[5] *= s, i[9] *= n, i[2] *= e, i[6] *= s, i[10] *= n, i[3] *= e, i[7] *= s, i[11] *= n, this;
  }
  getMaxScaleOnAxis() {
    const t = this.elements, i = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], e = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(i, e, s));
  }
  makeTranslation(t, i, e) {
    return t.isVector3 ? this.set(
      1,
      0,
      0,
      t.x,
      0,
      1,
      0,
      t.y,
      0,
      0,
      1,
      t.z,
      0,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      0,
      t,
      0,
      1,
      0,
      i,
      0,
      0,
      1,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationX(t) {
    const i = Math.cos(t), e = Math.sin(t);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      i,
      -e,
      0,
      0,
      e,
      i,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationY(t) {
    const i = Math.cos(t), e = Math.sin(t);
    return this.set(
      i,
      0,
      e,
      0,
      0,
      1,
      0,
      0,
      -e,
      0,
      i,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationZ(t) {
    const i = Math.cos(t), e = Math.sin(t);
    return this.set(
      i,
      -e,
      0,
      0,
      e,
      i,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationAxis(t, i) {
    const e = Math.cos(i), s = Math.sin(i), n = 1 - e, r = t.x, a = t.y, h = t.z, o = n * r, u = n * a;
    return this.set(
      o * r + e,
      o * a - s * h,
      o * h + s * a,
      0,
      o * a + s * h,
      u * a + e,
      u * h - s * r,
      0,
      o * h - s * a,
      u * h + s * r,
      n * h * h + e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(t, i, e) {
    return this.set(
      t,
      0,
      0,
      0,
      0,
      i,
      0,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeShear(t, i, e, s, n, r) {
    return this.set(
      1,
      e,
      n,
      0,
      t,
      1,
      r,
      0,
      i,
      s,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  compose(t, i, e) {
    const s = this.elements, n = i._x, r = i._y, a = i._z, h = i._w, o = n + n, u = r + r, l = a + a, m = n * o, c = n * u, d = n * l, p = r * u, M = r * l, g = a * l, f = h * o, _ = h * u, b = h * l, w = e.x, S = e.y, A = e.z;
    return s[0] = (1 - (p + g)) * w, s[1] = (c + b) * w, s[2] = (d - _) * w, s[3] = 0, s[4] = (c - b) * S, s[5] = (1 - (m + g)) * S, s[6] = (M + f) * S, s[7] = 0, s[8] = (d + _) * A, s[9] = (M - f) * A, s[10] = (1 - (m + p)) * A, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this;
  }
  decompose(t, i, e) {
    const s = this.elements;
    let n = rt.set(s[0], s[1], s[2]).length();
    const r = rt.set(s[4], s[5], s[6]).length(), a = rt.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (n = -n), t.x = s[12], t.y = s[13], t.z = s[14], L.copy(this);
    const o = 1 / n, u = 1 / r, l = 1 / a;
    return L.elements[0] *= o, L.elements[1] *= o, L.elements[2] *= o, L.elements[4] *= u, L.elements[5] *= u, L.elements[6] *= u, L.elements[8] *= l, L.elements[9] *= l, L.elements[10] *= l, i.setFromRotationMatrix(L), e.x = n, e.y = r, e.z = a, this;
  }
  makePerspective(t, i, e, s, n, r, a = 2e3) {
    const h = this.elements, o = 2 * n / (i - t), u = 2 * n / (e - s), l = (i + t) / (i - t), m = (e + s) / (e - s);
    let c, d;
    if (a === 2e3)
      c = -(r + n) / (r - n), d = -2 * r * n / (r - n);
    else if (a === 2001)
      c = -r / (r - n), d = -r * n / (r - n);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return h[0] = o, h[4] = 0, h[8] = l, h[12] = 0, h[1] = 0, h[5] = u, h[9] = m, h[13] = 0, h[2] = 0, h[6] = 0, h[10] = c, h[14] = d, h[3] = 0, h[7] = 0, h[11] = -1, h[15] = 0, this;
  }
  makeOrthographic(t, i, e, s, n, r, a = 2e3) {
    const h = this.elements, o = 1 / (i - t), u = 1 / (e - s), l = 1 / (r - n), m = (i + t) * o, c = (e + s) * u;
    let d, p;
    if (a === 2e3)
      d = (r + n) * l, p = -2 * l;
    else if (a === 2001)
      d = n * l, p = -1 * l;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return h[0] = 2 * o, h[4] = 0, h[8] = 0, h[12] = -m, h[1] = 0, h[5] = 2 * u, h[9] = 0, h[13] = -c, h[2] = 0, h[6] = 0, h[10] = p, h[14] = -d, h[3] = 0, h[7] = 0, h[11] = 0, h[15] = 1, this;
  }
  equals(t) {
    const i = this.elements, e = t.elements;
    for (let s = 0; s < 16; s++)
      if (i[s] !== e[s]) return !1;
    return !0;
  }
  fromArray(t, i = 0) {
    for (let e = 0; e < 16; e++)
      this.elements[e] = t[e + i];
    return this;
  }
  toArray(t = [], i = 0) {
    const e = this.elements;
    return t[i] = e[0], t[i + 1] = e[1], t[i + 2] = e[2], t[i + 3] = e[3], t[i + 4] = e[4], t[i + 5] = e[5], t[i + 6] = e[6], t[i + 7] = e[7], t[i + 8] = e[8], t[i + 9] = e[9], t[i + 10] = e[10], t[i + 11] = e[11], t[i + 12] = e[12], t[i + 13] = e[13], t[i + 14] = e[14], t[i + 15] = e[15], t;
  }
}
const rt = /* @__PURE__ */ new x(), L = /* @__PURE__ */ new X(), Mi = /* @__PURE__ */ new x(0, 0, 0), bi = /* @__PURE__ */ new x(1, 1, 1), j = /* @__PURE__ */ new x(), Tt = /* @__PURE__ */ new x(), P = /* @__PURE__ */ new x(), Kt = /* @__PURE__ */ new X(), ti = /* @__PURE__ */ new xt();
class It {
  constructor(t = 0, i = 0, e = 0, s = It.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = t, this._y = i, this._z = e, this._order = s;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  set(t, i, e, s = this._order) {
    return this._x = t, this._y = i, this._z = e, this._order = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, i = this._order, e = !0) {
    const s = t.elements, n = s[0], r = s[4], a = s[8], h = s[1], o = s[5], u = s[9], l = s[2], m = s[6], c = s[10];
    switch (i) {
      case "XYZ":
        this._y = Math.asin(V(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-u, c), this._z = Math.atan2(-r, n)) : (this._x = Math.atan2(m, o), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-V(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(a, c), this._z = Math.atan2(h, o)) : (this._y = Math.atan2(-l, n), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(V(m, -1, 1)), Math.abs(m) < 0.9999999 ? (this._y = Math.atan2(-l, c), this._z = Math.atan2(-r, o)) : (this._y = 0, this._z = Math.atan2(h, n));
        break;
      case "ZYX":
        this._y = Math.asin(-V(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(m, c), this._z = Math.atan2(h, n)) : (this._x = 0, this._z = Math.atan2(-r, o));
        break;
      case "YZX":
        this._z = Math.asin(V(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._x = Math.atan2(-u, o), this._y = Math.atan2(-l, n)) : (this._x = 0, this._y = Math.atan2(a, c));
        break;
      case "XZY":
        this._z = Math.asin(-V(r, -1, 1)), Math.abs(r) < 0.9999999 ? (this._x = Math.atan2(m, o), this._y = Math.atan2(a, n)) : (this._x = Math.atan2(-u, c), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + i);
    }
    return this._order = i, e === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, i, e) {
    return Kt.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Kt, i, e);
  }
  setFromVector3(t, i = this._order) {
    return this.set(t.x, t.y, t.z, i);
  }
  reorder(t) {
    return ti.setFromEuler(this), this.setFromQuaternion(ti, t);
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  toArray(t = [], i = 0) {
    return t[i] = this._x, t[i + 1] = this._y, t[i + 2] = this._z, t[i + 3] = this._order, t;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
It.DEFAULT_ORDER = "XYZ";
class zi {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
}
let wi = 0;
const ii = /* @__PURE__ */ new x(), ht = /* @__PURE__ */ new xt(), Y = /* @__PURE__ */ new X(), kt = /* @__PURE__ */ new x(), yt = /* @__PURE__ */ new x(), Ai = /* @__PURE__ */ new x(), Si = /* @__PURE__ */ new xt(), ei = /* @__PURE__ */ new x(1, 0, 0), si = /* @__PURE__ */ new x(0, 1, 0), ni = /* @__PURE__ */ new x(0, 0, 1), ri = { type: "added" }, Bi = { type: "removed" }, at = { type: "childadded", child: null }, Xt = { type: "childremoved", child: null };
class H extends Vt {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: wi++ }), this.uuid = Ft(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = H.DEFAULT_UP.clone();
    const t = new x(), i = new It(), e = new xt(), s = new x(1, 1, 1);
    function n() {
      e.setFromEuler(i, !1);
    }
    function r() {
      i.setFromQuaternion(e, void 0, !1);
    }
    i._onChange(n), e._onChange(r), Object.defineProperties(this, {
      position: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: i
      },
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      scale: {
        configurable: !0,
        enumerable: !0,
        value: s
      },
      modelViewMatrix: {
        value: new X()
      },
      normalMatrix: {
        value: new J()
      }
    }), this.matrix = new X(), this.matrixWorld = new X(), this.matrixAutoUpdate = H.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = H.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new zi(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  setRotationFromAxisAngle(t, i) {
    this.quaternion.setFromAxisAngle(t, i);
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, !0);
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  rotateOnAxis(t, i) {
    return ht.setFromAxisAngle(t, i), this.quaternion.multiply(ht), this;
  }
  rotateOnWorldAxis(t, i) {
    return ht.setFromAxisAngle(t, i), this.quaternion.premultiply(ht), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(ei, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(si, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(ni, t);
  }
  translateOnAxis(t, i) {
    return ii.copy(t).applyQuaternion(this.quaternion), this.position.add(ii.multiplyScalar(i)), this;
  }
  translateX(t) {
    return this.translateOnAxis(ei, t);
  }
  translateY(t) {
    return this.translateOnAxis(si, t);
  }
  translateZ(t) {
    return this.translateOnAxis(ni, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(Y.copy(this.matrixWorld).invert());
  }
  lookAt(t, i, e) {
    t.isVector3 ? kt.copy(t) : kt.set(t, i, e);
    const s = this.parent;
    this.updateWorldMatrix(!0, !1), yt.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Y.lookAt(yt, kt, this.up) : Y.lookAt(kt, yt, this.up), this.quaternion.setFromRotationMatrix(Y), s && (Y.extractRotation(s.matrixWorld), ht.setFromRotationMatrix(Y), this.quaternion.premultiply(ht.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let i = 0; i < arguments.length; i++)
        this.add(arguments[i]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(ri), at.child = t, this.dispatchEvent(at), at.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.remove(arguments[e]);
      return this;
    }
    const i = this.children.indexOf(t);
    return i !== -1 && (t.parent = null, this.children.splice(i, 1), t.dispatchEvent(Bi), Xt.child = t, this.dispatchEvent(Xt), Xt.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), Y.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), Y.multiply(t.parent.matrixWorld)), t.applyMatrix4(Y), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(ri), at.child = t, this.dispatchEvent(at), at.child = null, this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, i) {
    if (this[t] === i) return this;
    for (let e = 0, s = this.children.length; e < s; e++) {
      const r = this.children[e].getObjectByProperty(t, i);
      if (r !== void 0)
        return r;
    }
  }
  getObjectsByProperty(t, i, e = []) {
    this[t] === i && e.push(this);
    const s = this.children;
    for (let n = 0, r = s.length; n < r; n++)
      s[n].getObjectsByProperty(t, i, e);
    return e;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(yt, t, Ai), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(yt, Si, t), t;
  }
  getWorldDirection(t) {
    this.updateWorldMatrix(!0, !1);
    const i = this.matrixWorld.elements;
    return t.set(i[8], i[9], i[10]).normalize();
  }
  raycast() {
  }
  traverse(t) {
    t(this);
    const i = this.children;
    for (let e = 0, s = i.length; e < s; e++)
      i[e].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === !1) return;
    t(this);
    const i = this.children;
    for (let e = 0, s = i.length; e < s; e++)
      i[e].traverseVisible(t);
  }
  traverseAncestors(t) {
    const i = this.parent;
    i !== null && (t(i), i.traverseAncestors(t));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0);
    const i = this.children;
    for (let e = 0, s = i.length; e < s; e++)
      i[e].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, i) {
    const e = this.parent;
    if (t === !0 && e !== null && e.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), i === !0) {
      const s = this.children;
      for (let n = 0, r = s.length; n < r; n++)
        s[n].updateWorldMatrix(!1, !0);
    }
  }
  toJSON(t) {
    const i = t === void 0 || typeof t == "string", e = {};
    i && (t = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, e.metadata = {
      version: 4.6,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const s = {};
    s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.castShadow === !0 && (s.castShadow = !0), this.receiveShadow === !0 && (s.receiveShadow = !0), this.visible === !1 && (s.visible = !1), this.frustumCulled === !1 && (s.frustumCulled = !1), this.renderOrder !== 0 && (s.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.visibility = this._visibility, s.active = this._active, s.bounds = this._bounds.map((a) => ({
      boxInitialized: a.boxInitialized,
      boxMin: a.box.min.toArray(),
      boxMax: a.box.max.toArray(),
      sphereInitialized: a.sphereInitialized,
      sphereRadius: a.sphere.radius,
      sphereCenter: a.sphere.center.toArray()
    })), s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.geometryCount = this._geometryCount, s.matricesTexture = this._matricesTexture.toJSON(t), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (s.boundingSphere = {
      center: s.boundingSphere.center.toArray(),
      radius: s.boundingSphere.radius
    }), this.boundingBox !== null && (s.boundingBox = {
      min: s.boundingBox.min.toArray(),
      max: s.boundingBox.max.toArray()
    }));
    function n(a, h) {
      return a[h.uuid] === void 0 && (a[h.uuid] = h.toJSON(t)), h.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (s.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = n(t.geometries, this.geometry);
      const a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        const h = a.shapes;
        if (Array.isArray(h))
          for (let o = 0, u = h.length; o < u; o++) {
            const l = h[o];
            n(t.shapes, l);
          }
        else
          n(t.shapes, h);
      }
    }
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (n(t.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const a = [];
        for (let h = 0, o = this.material.length; h < o; h++)
          a.push(n(t.materials, this.material[h]));
        s.material = a;
      } else
        s.material = n(t.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let a = 0; a < this.children.length; a++)
        s.children.push(this.children[a].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const h = this.animations[a];
        s.animations.push(n(t.animations, h));
      }
    }
    if (i) {
      const a = r(t.geometries), h = r(t.materials), o = r(t.textures), u = r(t.images), l = r(t.shapes), m = r(t.skeletons), c = r(t.animations), d = r(t.nodes);
      a.length > 0 && (e.geometries = a), h.length > 0 && (e.materials = h), o.length > 0 && (e.textures = o), u.length > 0 && (e.images = u), l.length > 0 && (e.shapes = l), m.length > 0 && (e.skeletons = m), c.length > 0 && (e.animations = c), d.length > 0 && (e.nodes = d);
    }
    return e.object = s, e;
    function r(a) {
      const h = [];
      for (const o in a) {
        const u = a[o];
        delete u.metadata, h.push(u);
      }
      return h;
    }
  }
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  copy(t, i = !0) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), i === !0)
      for (let e = 0; e < t.children.length; e++) {
        const s = t.children[e];
        this.add(s.clone());
      }
    return this;
  }
}
H.DEFAULT_UP = /* @__PURE__ */ new x(0, 1, 0);
H.DEFAULT_MATRIX_AUTO_UPDATE = !0;
H.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const T = /* @__PURE__ */ new x(), Rt = /* @__PURE__ */ new W();
class lt {
  constructor(t, i, e = !1) {
    if (Array.isArray(t))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, this.name = "", this.array = t, this.itemSize = i, this.count = t !== void 0 ? t.length / i : 0, this.normalized = e, this.usage = 35044, this.updateRanges = [], this.gpuType = 1015, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, i) {
    this.updateRanges.push({ start: t, count: i });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this;
  }
  copyAt(t, i, e) {
    t *= this.itemSize, e *= i.itemSize;
    for (let s = 0, n = this.itemSize; s < n; s++)
      this.array[t + s] = i.array[e + s];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2)
      for (let i = 0, e = this.count; i < e; i++)
        Rt.fromBufferAttribute(this, i), Rt.applyMatrix3(t), this.setXY(i, Rt.x, Rt.y);
    else if (this.itemSize === 3)
      for (let i = 0, e = this.count; i < e; i++)
        T.fromBufferAttribute(this, i), T.applyMatrix3(t), this.setXYZ(i, T.x, T.y, T.z);
    return this;
  }
  applyMatrix4(t) {
    for (let i = 0, e = this.count; i < e; i++)
      T.fromBufferAttribute(this, i), T.applyMatrix4(t), this.setXYZ(i, T.x, T.y, T.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let i = 0, e = this.count; i < e; i++)
      T.fromBufferAttribute(this, i), T.applyNormalMatrix(t), this.setXYZ(i, T.x, T.y, T.z);
    return this;
  }
  transformDirection(t) {
    for (let i = 0, e = this.count; i < e; i++)
      T.fromBufferAttribute(this, i), T.transformDirection(t), this.setXYZ(i, T.x, T.y, T.z);
    return this;
  }
  set(t, i = 0) {
    return this.array.set(t, i), this;
  }
  getComponent(t, i) {
    let e = this.array[t * this.itemSize + i];
    return this.normalized && (e = ct(e, this.array)), e;
  }
  setComponent(t, i, e) {
    return this.normalized && (e = U(e, this.array)), this.array[t * this.itemSize + i] = e, this;
  }
  getX(t) {
    let i = this.array[t * this.itemSize];
    return this.normalized && (i = ct(i, this.array)), i;
  }
  setX(t, i) {
    return this.normalized && (i = U(i, this.array)), this.array[t * this.itemSize] = i, this;
  }
  getY(t) {
    let i = this.array[t * this.itemSize + 1];
    return this.normalized && (i = ct(i, this.array)), i;
  }
  setY(t, i) {
    return this.normalized && (i = U(i, this.array)), this.array[t * this.itemSize + 1] = i, this;
  }
  getZ(t) {
    let i = this.array[t * this.itemSize + 2];
    return this.normalized && (i = ct(i, this.array)), i;
  }
  setZ(t, i) {
    return this.normalized && (i = U(i, this.array)), this.array[t * this.itemSize + 2] = i, this;
  }
  getW(t) {
    let i = this.array[t * this.itemSize + 3];
    return this.normalized && (i = ct(i, this.array)), i;
  }
  setW(t, i) {
    return this.normalized && (i = U(i, this.array)), this.array[t * this.itemSize + 3] = i, this;
  }
  setXY(t, i, e) {
    return t *= this.itemSize, this.normalized && (i = U(i, this.array), e = U(e, this.array)), this.array[t + 0] = i, this.array[t + 1] = e, this;
  }
  setXYZ(t, i, e, s) {
    return t *= this.itemSize, this.normalized && (i = U(i, this.array), e = U(e, this.array), s = U(s, this.array)), this.array[t + 0] = i, this.array[t + 1] = e, this.array[t + 2] = s, this;
  }
  setXYZW(t, i, e, s, n) {
    return t *= this.itemSize, this.normalized && (i = U(i, this.array), e = U(e, this.array), s = U(s, this.array), n = U(n, this.array)), this.array[t + 0] = i, this.array[t + 1] = e, this.array[t + 2] = s, this.array[t + 3] = n, this;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const t = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (t.name = this.name), this.usage !== 35044 && (t.usage = this.usage), t;
  }
}
class Ci extends lt {
  constructor(t, i, e) {
    super(new Uint16Array(t), i, e);
  }
}
class Ei extends lt {
  constructor(t, i, e) {
    super(new Uint32Array(t), i, e);
  }
}
class tt extends lt {
  constructor(t, i, e) {
    super(new Float32Array(t), i, e);
  }
}
let Ti = 0;
const O = /* @__PURE__ */ new X(), Dt = /* @__PURE__ */ new H(), ot = /* @__PURE__ */ new x(), N = /* @__PURE__ */ new ft(), pt = /* @__PURE__ */ new ft(), k = /* @__PURE__ */ new x();
class Ut extends Vt {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Ti++ }), this.uuid = Ft(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (mi(t) ? Ei : Ci)(t, 1) : this.index = t, this;
  }
  setIndirect(t) {
    return this.indirect = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(t) {
    return this.attributes[t];
  }
  setAttribute(t, i) {
    return this.attributes[t] = i, this;
  }
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  addGroup(t, i, e = 0) {
    this.groups.push({
      start: t,
      count: i,
      materialIndex: e
    });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(t, i) {
    this.drawRange.start = t, this.drawRange.count = i;
  }
  applyMatrix4(t) {
    const i = this.attributes.position;
    i !== void 0 && (i.applyMatrix4(t), i.needsUpdate = !0);
    const e = this.attributes.normal;
    if (e !== void 0) {
      const n = new J().getNormalMatrix(t);
      e.applyNormalMatrix(n), e.needsUpdate = !0;
    }
    const s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(t), s.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return O.makeRotationFromQuaternion(t), this.applyMatrix4(O), this;
  }
  rotateX(t) {
    return O.makeRotationX(t), this.applyMatrix4(O), this;
  }
  rotateY(t) {
    return O.makeRotationY(t), this.applyMatrix4(O), this;
  }
  rotateZ(t) {
    return O.makeRotationZ(t), this.applyMatrix4(O), this;
  }
  translate(t, i, e) {
    return O.makeTranslation(t, i, e), this.applyMatrix4(O), this;
  }
  scale(t, i, e) {
    return O.makeScale(t, i, e), this.applyMatrix4(O), this;
  }
  lookAt(t) {
    return Dt.lookAt(t), Dt.updateMatrix(), this.applyMatrix4(Dt.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(ot).negate(), this.translate(ot.x, ot.y, ot.z), this;
  }
  setFromPoints(t) {
    const i = this.getAttribute("position");
    if (i === void 0) {
      const e = [];
      for (let s = 0, n = t.length; s < n; s++) {
        const r = t[s];
        e.push(r.x, r.y, r.z || 0);
      }
      this.setAttribute("position", new tt(e, 3));
    } else {
      for (let e = 0, s = i.count; e < s; e++) {
        const n = t[e];
        i.setXYZ(e, n.x, n.y, n.z || 0);
      }
      t.length > i.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), i.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new ft());
    const t = this.attributes.position, i = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new x(-1 / 0, -1 / 0, -1 / 0),
        new x(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), i)
        for (let e = 0, s = i.length; e < s; e++) {
          const n = i[e];
          N.setFromBufferAttribute(n), this.morphTargetsRelative ? (k.addVectors(this.boundingBox.min, N.min), this.boundingBox.expandByPoint(k), k.addVectors(this.boundingBox.max, N.max), this.boundingBox.expandByPoint(k)) : (this.boundingBox.expandByPoint(N.min), this.boundingBox.expandByPoint(N.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new _i());
    const t = this.attributes.position, i = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new x(), 1 / 0);
      return;
    }
    if (t) {
      const e = this.boundingSphere.center;
      if (N.setFromBufferAttribute(t), i)
        for (let n = 0, r = i.length; n < r; n++) {
          const a = i[n];
          pt.setFromBufferAttribute(a), this.morphTargetsRelative ? (k.addVectors(N.min, pt.min), N.expandByPoint(k), k.addVectors(N.max, pt.max), N.expandByPoint(k)) : (N.expandByPoint(pt.min), N.expandByPoint(pt.max));
        }
      N.getCenter(e);
      let s = 0;
      for (let n = 0, r = t.count; n < r; n++)
        k.fromBufferAttribute(t, n), s = Math.max(s, e.distanceToSquared(k));
      if (i)
        for (let n = 0, r = i.length; n < r; n++) {
          const a = i[n], h = this.morphTargetsRelative;
          for (let o = 0, u = a.count; o < u; o++)
            k.fromBufferAttribute(a, o), h && (ot.fromBufferAttribute(t, o), k.add(ot)), s = Math.max(s, e.distanceToSquared(k));
        }
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const t = this.index, i = this.attributes;
    if (t === null || i.position === void 0 || i.normal === void 0 || i.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const e = i.position, s = i.normal, n = i.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new lt(new Float32Array(4 * e.count), 4));
    const r = this.getAttribute("tangent"), a = [], h = [];
    for (let z = 0; z < e.count; z++)
      a[z] = new x(), h[z] = new x();
    const o = new x(), u = new x(), l = new x(), m = new W(), c = new W(), d = new W(), p = new x(), M = new x();
    function g(z, B, C) {
      o.fromBufferAttribute(e, z), u.fromBufferAttribute(e, B), l.fromBufferAttribute(e, C), m.fromBufferAttribute(n, z), c.fromBufferAttribute(n, B), d.fromBufferAttribute(n, C), u.sub(o), l.sub(o), c.sub(m), d.sub(m);
      const E = 1 / (c.x * d.y - d.x * c.y);
      isFinite(E) && (p.copy(u).multiplyScalar(d.y).addScaledVector(l, -c.y).multiplyScalar(E), M.copy(l).multiplyScalar(c.x).addScaledVector(u, -d.x).multiplyScalar(E), a[z].add(p), a[B].add(p), a[C].add(p), h[z].add(M), h[B].add(M), h[C].add(M));
    }
    let f = this.groups;
    f.length === 0 && (f = [{
      start: 0,
      count: t.count
    }]);
    for (let z = 0, B = f.length; z < B; ++z) {
      const C = f[z], E = C.start, I = C.count;
      for (let R = E, Z = E + I; R < Z; R += 3)
        g(
          t.getX(R + 0),
          t.getX(R + 1),
          t.getX(R + 2)
        );
    }
    const _ = new x(), b = new x(), w = new x(), S = new x();
    function A(z) {
      w.fromBufferAttribute(s, z), S.copy(w);
      const B = a[z];
      _.copy(B), _.sub(w.multiplyScalar(w.dot(B))).normalize(), b.crossVectors(S, B);
      const E = b.dot(h[z]) < 0 ? -1 : 1;
      r.setXYZW(z, _.x, _.y, _.z, E);
    }
    for (let z = 0, B = f.length; z < B; ++z) {
      const C = f[z], E = C.start, I = C.count;
      for (let R = E, Z = E + I; R < Z; R += 3)
        A(t.getX(R + 0)), A(t.getX(R + 1)), A(t.getX(R + 2));
    }
  }
  computeVertexNormals() {
    const t = this.index, i = this.getAttribute("position");
    if (i !== void 0) {
      let e = this.getAttribute("normal");
      if (e === void 0)
        e = new lt(new Float32Array(i.count * 3), 3), this.setAttribute("normal", e);
      else
        for (let m = 0, c = e.count; m < c; m++)
          e.setXYZ(m, 0, 0, 0);
      const s = new x(), n = new x(), r = new x(), a = new x(), h = new x(), o = new x(), u = new x(), l = new x();
      if (t)
        for (let m = 0, c = t.count; m < c; m += 3) {
          const d = t.getX(m + 0), p = t.getX(m + 1), M = t.getX(m + 2);
          s.fromBufferAttribute(i, d), n.fromBufferAttribute(i, p), r.fromBufferAttribute(i, M), u.subVectors(r, n), l.subVectors(s, n), u.cross(l), a.fromBufferAttribute(e, d), h.fromBufferAttribute(e, p), o.fromBufferAttribute(e, M), a.add(u), h.add(u), o.add(u), e.setXYZ(d, a.x, a.y, a.z), e.setXYZ(p, h.x, h.y, h.z), e.setXYZ(M, o.x, o.y, o.z);
        }
      else
        for (let m = 0, c = i.count; m < c; m += 3)
          s.fromBufferAttribute(i, m + 0), n.fromBufferAttribute(i, m + 1), r.fromBufferAttribute(i, m + 2), u.subVectors(r, n), l.subVectors(s, n), u.cross(l), e.setXYZ(m + 0, u.x, u.y, u.z), e.setXYZ(m + 1, u.x, u.y, u.z), e.setXYZ(m + 2, u.x, u.y, u.z);
      this.normalizeNormals(), e.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let i = 0, e = t.count; i < e; i++)
      k.fromBufferAttribute(t, i), k.normalize(), t.setXYZ(i, k.x, k.y, k.z);
  }
  toNonIndexed() {
    function t(a, h) {
      const o = a.array, u = a.itemSize, l = a.normalized, m = new o.constructor(h.length * u);
      let c = 0, d = 0;
      for (let p = 0, M = h.length; p < M; p++) {
        a.isInterleavedBufferAttribute ? c = h[p] * a.data.stride + a.offset : c = h[p] * u;
        for (let g = 0; g < u; g++)
          m[d++] = o[c++];
      }
      return new lt(m, u, l);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const i = new Ut(), e = this.index.array, s = this.attributes;
    for (const a in s) {
      const h = s[a], o = t(h, e);
      i.setAttribute(a, o);
    }
    const n = this.morphAttributes;
    for (const a in n) {
      const h = [], o = n[a];
      for (let u = 0, l = o.length; u < l; u++) {
        const m = o[u], c = t(m, e);
        h.push(c);
      }
      i.morphAttributes[a] = h;
    }
    i.morphTargetsRelative = this.morphTargetsRelative;
    const r = this.groups;
    for (let a = 0, h = r.length; a < h; a++) {
      const o = r[a];
      i.addGroup(o.start, o.count, o.materialIndex);
    }
    return i;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) {
      const h = this.parameters;
      for (const o in h)
        h[o] !== void 0 && (t[o] = h[o]);
      return t;
    }
    t.data = { attributes: {} };
    const i = this.index;
    i !== null && (t.data.index = {
      type: i.array.constructor.name,
      array: Array.prototype.slice.call(i.array)
    });
    const e = this.attributes;
    for (const h in e) {
      const o = e[h];
      t.data.attributes[h] = o.toJSON(t.data);
    }
    const s = {};
    let n = !1;
    for (const h in this.morphAttributes) {
      const o = this.morphAttributes[h], u = [];
      for (let l = 0, m = o.length; l < m; l++) {
        const c = o[l];
        u.push(c.toJSON(t.data));
      }
      u.length > 0 && (s[h] = u, n = !0);
    }
    n && (t.data.morphAttributes = s, t.data.morphTargetsRelative = this.morphTargetsRelative);
    const r = this.groups;
    r.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(r)));
    const a = this.boundingSphere;
    return a !== null && (t.data.boundingSphere = {
      center: a.center.toArray(),
      radius: a.radius
    }), t;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const i = {};
    this.name = t.name;
    const e = t.index;
    e !== null && this.setIndex(e.clone(i));
    const s = t.attributes;
    for (const o in s) {
      const u = s[o];
      this.setAttribute(o, u.clone(i));
    }
    const n = t.morphAttributes;
    for (const o in n) {
      const u = [], l = n[o];
      for (let m = 0, c = l.length; m < c; m++)
        u.push(l[m].clone(i));
      this.morphAttributes[o] = u;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    const r = t.groups;
    for (let o = 0, u = r.length; o < u; o++) {
      const l = r[o];
      this.addGroup(l.start, l.count, l.materialIndex);
    }
    const a = t.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    const h = t.boundingSphere;
    return h !== null && (this.boundingSphere = h.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class li extends Ut {
  constructor(t = 1, i = 1, e = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: i,
      widthSegments: e,
      heightSegments: s
    };
    const n = t / 2, r = i / 2, a = Math.floor(e), h = Math.floor(s), o = a + 1, u = h + 1, l = t / a, m = i / h, c = [], d = [], p = [], M = [];
    for (let g = 0; g < u; g++) {
      const f = g * m - r;
      for (let _ = 0; _ < o; _++) {
        const b = _ * l - n;
        d.push(b, -f, 0), p.push(0, 0, 1), M.push(_ / a), M.push(1 - g / h);
      }
    }
    for (let g = 0; g < h; g++)
      for (let f = 0; f < a; f++) {
        const _ = f + o * g, b = f + o * (g + 1), w = f + 1 + o * (g + 1), S = f + 1 + o * g;
        c.push(_, b, S), c.push(b, w, S);
      }
    this.setIndex(c), this.setAttribute("position", new tt(d, 3)), this.setAttribute("normal", new tt(p, 3)), this.setAttribute("uv", new tt(M, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new li(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
class Zt extends Ut {
  constructor(t = [], i = [], e = 1, s = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = {
      vertices: t,
      indices: i,
      radius: e,
      detail: s
    };
    const n = [], r = [];
    a(s), o(e), u(), this.setAttribute("position", new tt(n, 3)), this.setAttribute("normal", new tt(n.slice(), 3)), this.setAttribute("uv", new tt(r, 2)), s === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function a(f) {
      const _ = new x(), b = new x(), w = new x();
      for (let S = 0; S < i.length; S += 3)
        c(i[S + 0], _), c(i[S + 1], b), c(i[S + 2], w), h(_, b, w, f);
    }
    function h(f, _, b, w) {
      const S = w + 1, A = [];
      for (let z = 0; z <= S; z++) {
        A[z] = [];
        const B = f.clone().lerp(b, z / S), C = _.clone().lerp(b, z / S), E = S - z;
        for (let I = 0; I <= E; I++)
          I === 0 && z === S ? A[z][I] = B : A[z][I] = B.clone().lerp(C, I / E);
      }
      for (let z = 0; z < S; z++)
        for (let B = 0; B < 2 * (S - z) - 1; B++) {
          const C = Math.floor(B / 2);
          B % 2 === 0 ? (m(A[z][C + 1]), m(A[z + 1][C]), m(A[z][C])) : (m(A[z][C + 1]), m(A[z + 1][C + 1]), m(A[z + 1][C]));
        }
    }
    function o(f) {
      const _ = new x();
      for (let b = 0; b < n.length; b += 3)
        _.x = n[b + 0], _.y = n[b + 1], _.z = n[b + 2], _.normalize().multiplyScalar(f), n[b + 0] = _.x, n[b + 1] = _.y, n[b + 2] = _.z;
    }
    function u() {
      const f = new x();
      for (let _ = 0; _ < n.length; _ += 3) {
        f.x = n[_ + 0], f.y = n[_ + 1], f.z = n[_ + 2];
        const b = M(f) / 2 / Math.PI + 0.5, w = g(f) / Math.PI + 0.5;
        r.push(b, 1 - w);
      }
      d(), l();
    }
    function l() {
      for (let f = 0; f < r.length; f += 6) {
        const _ = r[f + 0], b = r[f + 2], w = r[f + 4], S = Math.max(_, b, w), A = Math.min(_, b, w);
        S > 0.9 && A < 0.1 && (_ < 0.2 && (r[f + 0] += 1), b < 0.2 && (r[f + 2] += 1), w < 0.2 && (r[f + 4] += 1));
      }
    }
    function m(f) {
      n.push(f.x, f.y, f.z);
    }
    function c(f, _) {
      const b = f * 3;
      _.x = t[b + 0], _.y = t[b + 1], _.z = t[b + 2];
    }
    function d() {
      const f = new x(), _ = new x(), b = new x(), w = new x(), S = new W(), A = new W(), z = new W();
      for (let B = 0, C = 0; B < n.length; B += 9, C += 6) {
        f.set(n[B + 0], n[B + 1], n[B + 2]), _.set(n[B + 3], n[B + 4], n[B + 5]), b.set(n[B + 6], n[B + 7], n[B + 8]), S.set(r[C + 0], r[C + 1]), A.set(r[C + 2], r[C + 3]), z.set(r[C + 4], r[C + 5]), w.copy(f).add(_).add(b).divideScalar(3);
        const E = M(w);
        p(S, C + 0, f, E), p(A, C + 2, _, E), p(z, C + 4, b, E);
      }
    }
    function p(f, _, b, w) {
      w < 0 && f.x === 1 && (r[_] = f.x - 1), b.x === 0 && b.z === 0 && (r[_] = w / 2 / Math.PI + 0.5);
    }
    function M(f) {
      return Math.atan2(f.z, -f.x);
    }
    function g(f) {
      return Math.atan2(-f.y, Math.sqrt(f.x * f.x + f.z * f.z));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Zt(t.vertices, t.indices, t.radius, t.details);
  }
}
class ci extends Zt {
  constructor(t = 1, i = 0) {
    const e = (1 + Math.sqrt(5)) / 2, s = [
      -1,
      e,
      0,
      1,
      e,
      0,
      -1,
      -e,
      0,
      1,
      -e,
      0,
      0,
      -1,
      e,
      0,
      1,
      e,
      0,
      -1,
      -e,
      0,
      1,
      -e,
      e,
      0,
      -1,
      e,
      0,
      1,
      -e,
      0,
      -1,
      -e,
      0,
      1
    ], n = [
      0,
      11,
      5,
      0,
      5,
      1,
      0,
      1,
      7,
      0,
      7,
      10,
      0,
      10,
      11,
      1,
      5,
      9,
      5,
      11,
      4,
      11,
      10,
      2,
      10,
      7,
      6,
      7,
      1,
      8,
      3,
      9,
      4,
      3,
      4,
      2,
      3,
      2,
      6,
      3,
      6,
      8,
      3,
      8,
      9,
      4,
      9,
      5,
      2,
      4,
      11,
      6,
      2,
      10,
      8,
      6,
      7,
      9,
      8,
      1
    ];
    super(s, n, t, i), this.type = "IcosahedronGeometry", this.parameters = {
      radius: t,
      detail: i
    };
  }
  static fromJSON(t) {
    return new ci(t.radius, t.detail);
  }
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: hi
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = hi);
export {
  ki as A,
  ci as I,
  zi as L,
  X as M,
  li as P,
  xt as Q,
  Fi as R,
  Ri as U,
  x as V
};
