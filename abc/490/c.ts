import * as fs from "fs";

const input = fs.readFileSync("/dev/stdin", "utf8");
const lines = input.trim().split("\n");

const W = Number(lines[0]);
const S1 = lines[1];
const S2 = lines[2];

let none = 0;
let top = -Infinity;
let bottom = -Infinity;

for (let i = 0; i < W; i++) {
  const nextNone = Math.max(none, top, bottom);

  let nextTop = -Infinity;
  if (S1[i] === '.') {
    nextTop = Math.max(none, bottom) + 1;
  }

  let nextBottom = -Infinity;
  if (S2[i] === '.') {
    nextBottom = Math.max(none, top) + 1;
  }

  none = nextNone;
  top = nextTop;
  bottom = nextBottom;
}

console.log(Math.max(none, top, bottom));
