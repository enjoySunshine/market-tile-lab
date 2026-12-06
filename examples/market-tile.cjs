const { defineHex, Grid } = require('../dist/honeycomb-grid.cjs.js');

const Tile = defineHex({ dimensions: 20 });
const east = new Tile([1, -2]);
east.mark = '甲';
east.tier = 3;
const west = new Tile([2, 1]);
west.mark = '乙';
west.tier = 0;
const bare = new Tile([0, 0]);
const board = new Grid(Tile, [east, west, bare]);

function show(name, hex) {
  console.log(name + '-q ' + hex.q);
  console.log(name + '-r ' + hex.r);
  console.log(name + '-mark ' + (hex.mark === undefined ? 'none' : hex.mark));
  console.log(name + '-tier ' + (hex.tier === undefined ? 'none' : hex.tier));
}

show('copy-east', east.clone());
show('copy-west', west.clone());
show('copy-bare', bare.clone());
const loaded = Grid.fromJSON(JSON.parse(JSON.stringify(board)));
show('load-east', loaded.getHex([1, -2]));
show('load-west', loaded.getHex([2, 1]));
show('load-bare', loaded.getHex([0, 0]));
console.log('size ' + board.size + ' ' + loaded.size);
console.log('width ' + east.width.toFixed(4) + ' ' + loaded.getHex([1, -2]).width.toFixed(4));
