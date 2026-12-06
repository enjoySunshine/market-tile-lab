"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Direction: () => Direction,
  Grid: () => Grid,
  Hex: () => Hex,
  Orientation: () => Orientation,
  Rotation: () => Rotation,
  completeCube: () => completeCube,
  concat: () => concat,
  createHexDimensions: () => createHexDimensions,
  createHexOrigin: () => createHexOrigin,
  defaultHexSettings: () => defaultHexSettings,
  defineHex: () => defineHex,
  distance: () => distance,
  equals: () => equals,
  fromCoordinates: () => fromCoordinates,
  hexToOffset: () => hexToOffset,
  hexToPoint: () => hexToPoint,
  isAxial: () => isAxial,
  isOffset: () => isOffset,
  isPoint: () => isPoint,
  isTuple: () => isTuple,
  line: () => line,
  move: () => move,
  neighborOf: () => neighborOf,
  offsetFromZero: () => offsetFromZero,
  offsetToCube: () => offsetToCube,
  offsetToCubeFlat: () => offsetToCubeFlat,
  offsetToCubePointy: () => offsetToCubePointy,
  pointToCube: () => pointToCube,
  rectangle: () => rectangle,
  repeat: () => repeat,
  repeatWith: () => repeatWith,
  ring: () => ring,
  round: () => round,
  spiral: () => spiral,
  toCube: () => toCube,
  translate: () => translate,
  tupleToCube: () => tupleToCube
});
module.exports = __toCommonJS(index_exports);

// src/utils/isNumber.ts
var isNumber = (value) => Number.isFinite(value) && !Number.isNaN(value);

// src/utils/isObject.ts
var isObject = (value) => typeof value === "object" && value !== null;

// src/utils/isAxial.ts
var isAxial = (value) => isObject(value) && isNumber(value.q) && isNumber(value.r);

// src/utils/isFunction.ts
var isFunction = (value) => typeof value === "function";

// src/utils/isOffset.ts
var isOffset = (value) => isObject(value) && isNumber(value.col) && isNumber(value.row);

// src/utils/isPoint.ts
var isPoint = (value) => isObject(value) && isNumber(value.x) && isNumber(value.y);

// src/utils/isTuple.ts
var isTuple = (value) => Array.isArray(value) && isNumber(value[0]) && isNumber(value[1]);

// src/utils/offsetFromZero.ts
var offsetFromZero = (offset, distance2) => distance2 + offset * (distance2 & 1) >> 1;

// src/utils/signedModulo.ts
function signedModulo(dividend, divisor) {
  return (dividend % divisor + divisor) % divisor;
}

// src/utils/rotate.ts
var rotate = (direction, steps) => signedModulo(direction + steps, 8);

// src/utils/tupleToCube.ts
var tupleToCube = ([q, r, s = -q - r]) => ({ q, r, s });

// src/hex/functions/completeCube.ts
function completeCube({ q, r, s }) {
  const validQ = isNumber(q);
  const validR = isNumber(r);
  const validS = isNumber(s);
  if (validQ && validR && validS) return { q, r, s };
  if (validQ && validR) return { q, r, s: -q - r };
  if (validQ && validS) return { q, r: -q - s, s };
  if (validR && validS) return { q: -r - s, r, s };
  throw new TypeError(
    `Can't determine three cube coordinates from less than two coordinates. Received: { q: ${q}, r: ${r}, s: ${s} }.`
  );
}

// src/hex/types.ts
var Orientation = /* @__PURE__ */ ((Orientation2) => {
  Orientation2["FLAT"] = "FLAT";
  Orientation2["POINTY"] = "POINTY";
  return Orientation2;
})(Orientation || {});

// src/hex/functions/createHexDimensions.ts
function createHexDimensions(input, orientation) {
  if (isObject(input) && input.xRadius > 0 && input.yRadius > 0) {
    return input;
  }
  if (isObject(input) && input.width > 0 && input.height > 0) {
    const { width, height } = input;
    return orientation === "POINTY" /* POINTY */ ? { xRadius: width / Math.sqrt(3), yRadius: height / 2 } : { xRadius: width / 2, yRadius: height / Math.sqrt(3) };
  }
  if (input > 0) {
    return { xRadius: input, yRadius: input };
  }
  throw new TypeError(
    `Invalid dimensions: ${JSON.stringify(
      input
    )}. Dimensions must be expressed as an Ellipse ({ xRadius: number, yRadius: number }), a Rectangle ({ width: number, height: number }) or a number.`
  );
}

// src/hex/functions/createHexOrigin.ts
function createHexOrigin(input, boundingBox) {
  if (isPoint(input)) return input;
  if (!boundingBox)
    throw new TypeError(
      `Supply a bounding box ({ width: number, height: number }). Received: ${JSON.stringify(boundingBox)}`
    );
  if (input === "topLeft") return { x: boundingBox.width * -0.5, y: boundingBox.height * -0.5 };
  throw new TypeError(
    `Invalid origin: ${JSON.stringify(
      input
    )}. Origin must be expressed as a Point ({ x: number, y: number }) or the string 'topLeft'.`
  );
}

// src/hex/hex.ts
var Hex = class {
  static get settings() {
    const { dimensions, orientation, origin, offset } = this.prototype;
    return { dimensions, orientation, origin, offset };
  }
  /**
   * This returns a point relative to the __top left corner__ of the hex with coordinates `[0, 0]`, ignoring any `origin` you may have set.
   *
   * @deprecated This probably doesn't do what you expect. If you want the center coordinates of a hex, use `hex.x` and `hex.y` instead.
   */
  get center() {
    const { width, height, x, y } = this;
    return { x: width / 2 - x, y: height / 2 - y };
  }
  get col() {
    return hexToOffset(this).col;
  }
  // todo: add to docs that this always returns corners relative to Hex(0, 0)
  get corners() {
    const { orientation, width, height, x, y } = this;
    return orientation === "POINTY" /* POINTY */ ? cornersPointy(width, height, x, y) : cornersFlat(width, height, x, y);
  }
  get dimensions() {
    return defaultHexSettings.dimensions;
  }
  get height() {
    const {
      orientation,
      dimensions: { yRadius }
    } = this;
    return orientation === "POINTY" /* POINTY */ ? yRadius * 2 : yRadius * Math.sqrt(3);
  }
  get isFlat() {
    return this.orientation === "FLAT" /* FLAT */;
  }
  get isPointy() {
    return this.orientation === "POINTY" /* POINTY */;
  }
  get orientation() {
    return defaultHexSettings.orientation;
  }
  get origin() {
    return defaultHexSettings.origin;
  }
  get offset() {
    return defaultHexSettings.offset;
  }
  get row() {
    return hexToOffset(this).row;
  }
  get width() {
    const {
      orientation,
      dimensions: { xRadius }
    } = this;
    return orientation === "POINTY" /* POINTY */ ? xRadius * Math.sqrt(3) : xRadius * 2;
  }
  get x() {
    return hexToPoint(this).x;
  }
  get y() {
    return hexToPoint(this).y;
  }
  get s() {
    return -this.q - this.r;
  }
  q;
  r;
  constructor(coordinates = [0, 0]) {
    const { q, r } = toCube(this, coordinates);
    this.q = q;
    this.r = r;
  }
  clone(newProps = this) {
    return new this.constructor(newProps);
  }
  equals(coordinates) {
    return equals(this, isOffset(coordinates) ? offsetToCube(this, coordinates) : coordinates);
  }
  toString() {
    return `${this.constructor.name}(${this.q},${this.r})`;
  }
  translate(delta) {
    return translate(this, delta);
  }
};
var defaultHexSettings = {
  dimensions: { xRadius: 1, yRadius: 1 },
  orientation: "POINTY" /* POINTY */,
  origin: { x: 0, y: 0 },
  offset: -1
};
var cornersPointy = (width, height, x, y) => [
  { x: x + width * 0.5, y: y - height * 0.25 },
  { x: x + width * 0.5, y: y + height * 0.25 },
  { x, y: y + height * 0.5 },
  { x: x - width * 0.5, y: y + height * 0.25 },
  { x: x - width * 0.5, y: y - height * 0.25 },
  { x, y: y - height * 0.5 }
];
var cornersFlat = (width, height, x, y) => [
  { x: x + width * 0.25, y: y - height * 0.5 },
  { x: x + width * 0.5, y },
  { x: x + width * 0.25, y: y + height * 0.5 },
  { x: x - width * 0.25, y: y + height * 0.5 },
  { x: x - width * 0.5, y },
  { x: x - width * 0.25, y: y - height * 0.5 }
];

// src/hex/functions/defineHex.ts
function defineHex(hexOptions) {
  const { dimensions, orientation, origin, offset } = { ...defaultHexSettings, ...hexOptions };
  return class extends Hex {
    get dimensions() {
      return createHexDimensions(dimensions, orientation);
    }
    get orientation() {
      return orientation;
    }
    get origin() {
      return createHexOrigin(origin, this);
    }
    get offset() {
      return offset;
    }
  };
}

// src/hex/functions/equals.ts
function equals(a, b) {
  if (isOffset(a) && isOffset(b)) {
    return a.col === b.col && a.row === b.row;
  }
  if (Object.hasOwn(a, "col") || Object.hasOwn(b, "col")) {
    throw new Error(
      `Can't compare coordinates where one are offset coordinates. Either pass two offset coordinates or two axial/cube coordinates. Received: ${JSON.stringify(
        a
      )} and ${JSON.stringify(b)}`
    );
  }
  const cubeA = isTuple(a) ? tupleToCube(a) : a;
  const cubeB = isTuple(b) ? tupleToCube(b) : b;
  return cubeA.q === cubeB.q && cubeA.r === cubeB.r;
}

// src/hex/functions/hexToOffset.ts
var hexToOffsetPointy = (q, r, offset) => ({
  col: q + offsetFromZero(offset, r),
  row: r
});
var hexToOffsetFlat = (q, r, offset) => ({
  col: q,
  row: r + offsetFromZero(offset, q)
});
var hexToOffset = ({ q, r, offset, isPointy }) => isPointy ? hexToOffsetPointy(q, r, offset) : hexToOffsetFlat(q, r, offset);

// src/hex/functions/hexToPoint.ts
var hexToPoint = ({ orientation, dimensions: { xRadius, yRadius }, origin: { x, y }, q, r }) => orientation === "POINTY" /* POINTY */ ? {
  x: xRadius * Math.sqrt(3) * (q + r / 2) - x,
  y: yRadius * 3 / 2 * r - y
} : {
  x: xRadius * 3 / 2 * q - x,
  y: yRadius * Math.sqrt(3) * (r + q / 2) - y
};

// src/hex/functions/offsetToCube.ts
var offsetToCubePointy = (col, row, offset) => {
  const q = col - offsetFromZero(offset, row);
  const r = row;
  const s = -q - r;
  return { q, r, s };
};
var offsetToCubeFlat = (col, row, offset) => {
  const q = col;
  const r = row - offsetFromZero(offset, col);
  const s = -q - r;
  return { q, r, s };
};
var offsetToCube = ({ offset, orientation }, { col, row }) => orientation === "POINTY" /* POINTY */ ? offsetToCubePointy(col, row, offset) : offsetToCubeFlat(col, row, offset);

// src/hex/functions/round.ts
var round = (coordinates) => {
  const { q, r, s } = completeCube(coordinates);
  let roundedQ = Math.round(q);
  let roundedR = Math.round(r);
  let roundedS = Math.round(s);
  const diffQ = Math.abs(q - roundedQ);
  const diffR = Math.abs(r - roundedR);
  const diffS = Math.abs(s - roundedS);
  if (diffQ > diffR && diffQ > diffS) {
    roundedQ = -roundedR - roundedS;
  } else if (diffR > diffS) {
    roundedR = -roundedQ - roundedS;
  } else {
    roundedS = -roundedQ - roundedR;
  }
  return { q: roundedQ, r: roundedR, s: roundedS };
};

// src/hex/functions/pointToCube.ts
var pointToCube = ({ dimensions: { xRadius, yRadius }, origin, orientation }, { x, y }) => {
  x += origin.x;
  y += origin.y;
  if (orientation === "POINTY" /* POINTY */) {
    return round({ q: Math.sqrt(3) * x / (3 * xRadius) - y / (3 * yRadius), r: 2 / 3 * (y / yRadius) });
  }
  return round({ q: 2 / 3 * (x / xRadius), r: Math.sqrt(3) * y / (3 * yRadius) - x / (3 * xRadius) });
};

// src/hex/functions/toCube.ts
function toCube(hexSettings, coordinates) {
  return isTuple(coordinates) ? tupleToCube(coordinates) : isOffset(coordinates) ? offsetToCube(hexSettings, coordinates) : completeCube(coordinates);
}

// src/hex/functions/translate.ts
function translate(input, delta) {
  const { q, r, s } = completeCube(input);
  const { q: deltaQ, r: deltaR, s: deltaS } = completeCube(delta);
  const translation = { q: q + deltaQ, r: r + deltaR, s: s + deltaS };
  return input instanceof Hex ? input.clone(translation) : translation;
}

// src/grid/functions/distance.ts
function distance(hexSettings, from, to) {
  const { q: fromQ, r: fromR, s: fromS } = toCube(hexSettings, from);
  const { q: toQ, r: toR, s: toS } = toCube(hexSettings, to);
  return Math.max(Math.abs(fromQ - toQ), Math.abs(fromR - toR), Math.abs(fromS - toS));
}

// src/grid/types.ts
var Rotation = /* @__PURE__ */ ((Rotation3) => {
  Rotation3["CLOCKWISE"] = "CLOCKWISE";
  Rotation3["COUNTERCLOCKWISE"] = "COUNTERCLOCKWISE";
  return Rotation3;
})(Rotation || {});
var Direction = /* @__PURE__ */ ((Direction2) => {
  Direction2[Direction2["N"] = 0] = "N";
  Direction2[Direction2["NE"] = 1] = "NE";
  Direction2[Direction2["E"] = 2] = "E";
  Direction2[Direction2["SE"] = 3] = "SE";
  Direction2[Direction2["S"] = 4] = "S";
  Direction2[Direction2["SW"] = 5] = "SW";
  Direction2[Direction2["W"] = 6] = "W";
  Direction2[Direction2["NW"] = 7] = "NW";
  return Direction2;
})(Direction || {});

// src/grid/functions/neighborOf.ts
var DIRECTIONS_POINTY = [
  null,
  // ambiguous
  { q: 1, r: -1 },
  // NE
  { q: 1, r: 0 },
  // E
  { q: 0, r: 1 },
  // SE
  null,
  // ambiguous
  { q: -1, r: 1 },
  // SW
  { q: -1, r: 0 },
  // W
  { q: 0, r: -1 }
  // NW
];
var DIRECTIONS_FLAT = [
  { q: 0, r: -1 },
  // N
  { q: 1, r: -1 },
  // NE
  null,
  // ambiguous
  { q: 1, r: 0 },
  // SE
  { q: 0, r: 1 },
  // S
  { q: -1, r: 1 },
  // SW
  null,
  // ambiguous
  { q: -1, r: 0 }
  // NW
];
var neighborOfPointy = ({ offset, q, r, col, row }, direction) => {
  if (direction === 4 /* S */ || direction === 0 /* N */) {
    const nextRow = direction === 4 /* S */ ? row + 1 : row - 1;
    return offsetToCubePointy(col, nextRow, offset);
  }
  const neighbor = DIRECTIONS_POINTY[direction];
  return { q: q + neighbor.q, r: r + neighbor.r };
};
var neighborOfFlat = ({ offset, q, r, col, row }, direction) => {
  if (direction === 2 /* E */ || direction === 6 /* W */) {
    const nextCol = direction === 2 /* E */ ? col + 1 : col - 1;
    return offsetToCubeFlat(nextCol, row, offset);
  }
  const neighbor = DIRECTIONS_FLAT[direction];
  return { q: q + neighbor.q, r: r + neighbor.r };
};
var neighborOf = (hex, direction) => hex.clone(hex.isPointy ? neighborOfPointy(hex, direction) : neighborOfFlat(hex, direction));

// src/grid/traversers/concat.ts
function concat(traversers) {
  if (!Array.isArray(traversers)) {
    return traversers;
  }
  return function concatTraverser(createHex, cursor) {
    const hexes = [];
    let _cursor = cursor;
    for (const traverser of traversers) {
      for (const nextCursor of traverser(createHex, _cursor)) {
        hexes.push(_cursor = nextCursor);
      }
    }
    return hexes;
  };
}

// src/grid/traversers/fromCoordinates.ts
var fromCoordinates = (...coordinates) => (createHex) => coordinates.map(createHex);

// src/grid/traversers/line.ts
function line(options) {
  return isLineVectorOptions(options) ? lineFromVectorOptions(options) : lineFromBetweenOptions(options);
}
function isLineVectorOptions(value) {
  return value.direction in Direction;
}
function lineFromVectorOptions({ start, direction, length }) {
  return function lineTraverser(createHex, cursor) {
    const hexes = [];
    const firstHex = createHex(start ?? cursor);
    let _cursor = firstHex;
    if (!start && cursor) {
      _cursor = neighborOf(_cursor, direction);
    }
    for (let i = 0; i < length; i++) {
      hexes.push(_cursor);
      _cursor = neighborOf(_cursor, direction);
    }
    return hexes;
  };
}
function lineFromBetweenOptions({ start, stop }) {
  return function lineTraverser(createHex, cursor) {
    const hexes = [];
    const firstHex = createHex(start ?? cursor);
    const nudgedStart = nudge(firstHex);
    const nudgedStop = nudge(toCube(firstHex, stop));
    const interpolate = lerp(nudgedStart, nudgedStop);
    const length = distance(firstHex, firstHex, stop);
    const step = 1 / Math.max(length, 1);
    let i = !start && cursor ? 1 : 0;
    for (i; i <= length; i++) {
      const coordinates = round(interpolate(step * i));
      hexes.push(createHex(coordinates));
    }
    return hexes;
  };
}
function nudge({ q, r, s }) {
  return { q: q + 1e-6, r: r + 1e-6, s: s + -2e-6 };
}
function lerp(a, b) {
  return (t) => {
    const q = a.q * (1 - t) + b.q * t;
    const r = a.r * (1 - t) + b.r * t;
    return { q, r };
  };
}

// src/grid/traversers/move.ts
var move = (direction) => (createHex, cursor) => [neighborOf(createHex(cursor), direction)];

// src/grid/traversers/repeatWith.ts
function repeatWith(sources, branches, { includeSource = true } = {}) {
  return function repeatWithTraverser(createHex, cursor) {
    const hexes = [];
    for (const sourceCursor of concat(sources)(createHex, cursor)) {
      if (includeSource) hexes.push(sourceCursor);
      for (const hex of concat(branches)(createHex, sourceCursor)) {
        hexes.push(hex);
      }
    }
    return hexes;
  };
}

// src/grid/traversers/rectangle.ts
function rectangle(optionsOrCornerA, cornerB) {
  return function rectangleTraverser(createHex, cursor) {
    const {
      width,
      height,
      start,
      direction = 2 /* E */
    } = cornerB ? optionsFromOpposingCorners(optionsOrCornerA, cornerB, createHex()) : optionsOrCornerA;
    const startCoordinates = start ?? cursor ?? [0, 0];
    const hexes = repeatWith(
      line({ start: startCoordinates, direction: rotate(direction, 2), length: height }),
      line({ direction, length: width - 1 })
    )(createHex, startCoordinates);
    return !start && cursor ? hexes.slice(1) : hexes;
  };
}
function optionsFromOpposingCorners(cornerA, cornerB, { isPointy, offset }) {
  const { col: cornerACol, row: cornerARow } = assertOffsetCoordinates(cornerA, isPointy, offset);
  const { col: cornerBCol, row: cornerBRow } = assertOffsetCoordinates(cornerB, isPointy, offset);
  const smallestCol = cornerACol < cornerBCol ? "A" : "B";
  const smallestRow = cornerARow < cornerBRow ? "A" : "B";
  const smallestColRow = smallestCol + smallestRow;
  const { swapWidthHeight, direction } = RULES_FOR_SMALLEST_COL_ROW[smallestColRow];
  const width = Math.abs(cornerACol - cornerBCol) + 1;
  const height = Math.abs(cornerARow - cornerBRow) + 1;
  return {
    width: swapWidthHeight ? height : width,
    height: swapWidthHeight ? width : height,
    start: cornerA,
    direction
  };
}
function assertOffsetCoordinates(coordinates, isPointy, offset) {
  if (isOffset(coordinates)) return coordinates;
  const { q, r } = isTuple(coordinates) ? tupleToCube(coordinates) : completeCube(coordinates);
  return hexToOffset({ q, r, isPointy, offset });
}
var RULES_FOR_SMALLEST_COL_ROW = {
  AA: {
    swapWidthHeight: false,
    direction: 2 /* E */
  },
  AB: {
    swapWidthHeight: true,
    direction: 0 /* N */
  },
  BA: {
    swapWidthHeight: true,
    direction: 4 /* S */
  },
  BB: {
    swapWidthHeight: false,
    direction: 6 /* W */
  }
};

// src/grid/traversers/repeat.ts
function repeat(times, traversers) {
  return concat(Array.from({ length: times }, () => concat(traversers)));
}

// src/grid/traversers/ring.ts
function ring(options) {
  const { center, rotation = "CLOCKWISE" /* CLOCKWISE */ } = options;
  return function ringTraverser(createHex, cursor) {
    const _rotation = rotation.toUpperCase();
    const hexes = [];
    let { radius } = options;
    const hasRadiusOption = isNumber(radius);
    let firstHex;
    if (hasRadiusOption) {
      firstHex = createHex(center).translate({ q: radius, s: -radius });
    } else {
      firstHex = createHex(options.start ?? cursor);
      radius = distance(firstHex, center, firstHex);
    }
    const { q, r, s } = toCube(firstHex, center);
    let _cursor = createHex({ q, r: r - radius, s: s + radius });
    if (_rotation === "CLOCKWISE" /* CLOCKWISE */) {
      for (let direction = 0; direction < 6; direction++) {
        for (let i = 0; i < radius; i++) {
          const { q: q2, r: r2 } = DIRECTION_COORDINATES[direction];
          _cursor = createHex({ q: _cursor.q + q2, r: _cursor.r + r2 });
          hexes.push(_cursor);
        }
      }
    } else {
      for (let direction = 5; direction >= 0; direction--) {
        for (let i = 0; i < radius; i++) {
          const { q: q2, r: r2 } = DIRECTION_COORDINATES[direction];
          _cursor = createHex({ q: _cursor.q - q2, r: _cursor.r - r2 });
          hexes.push(_cursor);
        }
      }
    }
    const skipFirstHex = hasRadiusOption ? false : !options.start && cursor;
    const startIndex = hexes.findIndex((hex) => hex.equals(firstHex));
    return hexes.slice(startIndex + (skipFirstHex ? 1 : 0)).concat(hexes.slice(0, startIndex));
  };
}
var DIRECTION_COORDINATES = [
  { q: 1, r: 0 },
  { q: 0, r: 1 },
  { q: -1, r: 1 },
  { q: -1, r: 0 },
  { q: 0, r: -1 },
  { q: 1, r: -1 }
];

// src/grid/traversers/spiral.ts
function spiral({ radius, start, rotation }) {
  return function spiralTraverser(createHex, cursor) {
    const center = start ?? cursor ?? [0, 0];
    const length = !start && cursor ? radius : radius + 1;
    return repeatWith(line({ start, direction: 0 /* N */, length }), ring({ center, rotation }))(createHex, cursor);
  };
}

// src/grid/grid.ts
var Grid = class _Grid {
  static fromIterable(hexes) {
    const firstHex = hexes[Symbol.iterator]().next().value;
    if (!firstHex) {
      throw new TypeError(`Can't create grid from empty iterable: ${JSON.stringify(hexes)}`);
    }
    return new _Grid(firstHex.constructor, hexes);
  }
  static fromJSON({ hexSettings, coordinates }, hexFactory) {
    if (hexFactory) {
      const hexes = coordinates.map(hexFactory);
      const HexClass2 = hexes.length > 0 ? hexes[0].constructor : hexFactory({ q: 0, r: 0 }, 0, [{ q: 0, r: 0 }]).constructor;
      return new _Grid(HexClass2, hexes);
    }
    const HexClass = defineHex(hexSettings);
    return new _Grid(
      HexClass,
      coordinates.map((coordinates2) => new HexClass(coordinates2))
    );
  }
  get size() {
    return this.#hexes.size;
  }
  get pixelWidth() {
    if (this.size === 0) return 0;
    const { isPointy, width } = this.hexPrototype;
    const hexes = this.toArray();
    const {
      0: mostLeft,
      length,
      [length - 1]: mostRight
    } = isPointy ? hexes.sort((a, b) => b.s - a.s || a.q - b.q) : hexes.sort((a, b) => a.q - b.q);
    return mostRight.x - mostLeft.x + width;
  }
  get pixelHeight() {
    if (this.size === 0) return 0;
    const { isPointy, height } = this.hexPrototype;
    const hexes = this.toArray();
    const {
      0: mostTop,
      length,
      [length - 1]: mostBottom
    } = isPointy ? hexes.sort((a, b) => a.r - b.r) : hexes.sort((a, b) => b.s - a.s || a.r - b.r);
    return mostBottom.y - mostTop.y + height;
  }
  [Symbol.iterator]() {
    return this.#hexes.values();
  }
  get hexPrototype() {
    return this.#hexClass.prototype;
  }
  #hexClass;
  #hexes = /* @__PURE__ */ new Map();
  constructor(hexClassOrGrid, input = []) {
    if (hexClassOrGrid instanceof _Grid) {
      this.#hexClass = hexClassOrGrid.#hexClass;
      this.setHexes(hexClassOrGrid);
      return;
    }
    this.#hexClass = hexClassOrGrid;
    this.setHexes(this.#createHexesFromIterableOrTraversers(input));
  }
  createHex(coordinates) {
    return new this.#hexClass(coordinates);
  }
  getHex(coordinates) {
    const hex = this.createHex(coordinates);
    return this.#hexes.get(hex.toString());
  }
  hasHex(hex) {
    return this.#hexes.has(hex.toString());
  }
  setHexes(hexesOrCoordinates) {
    for (const hexOrCoordinates of hexesOrCoordinates) {
      const hex = hexOrCoordinates instanceof Hex ? hexOrCoordinates : new this.#hexClass(hexOrCoordinates);
      this.#setHex(hex);
    }
    return this;
  }
  filter(predicate) {
    const result = new _Grid(this.#hexClass);
    for (const hex of this) {
      if (predicate(hex)) result.#setHex(hex);
    }
    return result;
  }
  map(fn) {
    const result = new _Grid(this.#hexClass);
    for (const hex of this) {
      result.#setHex(fn(hex));
    }
    return result;
  }
  traverse(input, { bail = false } = {}) {
    const result = new _Grid(this.#hexClass);
    for (const hex of this.#createHexesFromIterableOrTraversers(input)) {
      const foundHex = this.getHex(hex);
      if (foundHex) {
        result.#setHex(foundHex);
      } else if (bail) {
        return result;
      }
    }
    return result;
  }
  forEach(fn) {
    for (const hex of this) {
      fn(hex);
    }
    return this;
  }
  reduce(reducer, initialValue) {
    if (initialValue === void 0) {
      let result2, previousHex, currentHex;
      for (const hex of this) {
        previousHex = currentHex;
        currentHex = hex;
        if (!previousHex) continue;
        result2 = reducer(previousHex, currentHex);
      }
      return result2;
    }
    let result = initialValue;
    for (const hex of this) {
      result = reducer(result, hex);
    }
    return result;
  }
  toArray() {
    return Array.from(this);
  }
  toJSON() {
    const { dimensions, orientation, origin, offset } = this.hexPrototype;
    return { hexSettings: { dimensions, orientation, origin, offset }, coordinates: this.toArray() };
  }
  toString() {
    return `${this.constructor.name}(${this.size})`;
  }
  pointToHex(point, { allowOutside = true } = {}) {
    const coordinates = pointToCube(this.hexPrototype, point);
    const foundHex = this.getHex(coordinates);
    return allowOutside ? foundHex ?? this.createHex(coordinates) : foundHex;
  }
  distance(from, to, { allowOutside = true } = {}) {
    if (allowOutside) return distance(this.hexPrototype, from, to);
    const fromHex = this.getHex(from);
    const toHex = this.getHex(to);
    if (!fromHex || !toHex) return;
    return distance(this.hexPrototype, fromHex, toHex);
  }
  neighborOf(coordinates, direction, { allowOutside = true } = {}) {
    const neighbor = neighborOf(this.createHex(coordinates), direction);
    const foundHex = this.getHex(neighbor);
    return allowOutside ? foundHex ?? neighbor : foundHex;
  }
  #setHex(hex) {
    this.#hexes.set(hex.toString(), hex);
  }
  #createHexesFromIterableOrTraversers(input) {
    return this.#isTraverser(input) ? this.#callTraverser(input) : Array.isArray(input) && this.#isTraverser(input[0]) ? this.#callTraverser(concat(input)) : input;
  }
  #isTraverser(value) {
    return isFunction(value);
  }
  #callTraverser(traverser) {
    return traverser(this.createHex.bind(this));
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Direction,
  Grid,
  Hex,
  Orientation,
  Rotation,
  completeCube,
  concat,
  createHexDimensions,
  createHexOrigin,
  defaultHexSettings,
  defineHex,
  distance,
  equals,
  fromCoordinates,
  hexToOffset,
  hexToPoint,
  isAxial,
  isOffset,
  isPoint,
  isTuple,
  line,
  move,
  neighborOf,
  offsetFromZero,
  offsetToCube,
  offsetToCubeFlat,
  offsetToCubePointy,
  pointToCube,
  rectangle,
  repeat,
  repeatWith,
  ring,
  round,
  spiral,
  toCube,
  translate,
  tupleToCube
});
