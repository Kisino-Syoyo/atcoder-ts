import * as fs from "fs";

const input = fs.readFileSync("/dev/stdin", "utf8");
const lines = input.trim().split("\n");

const N = Number(lines[0]);

let A: number[] = new Array(N).fill(0);
let B: number[] = new Array(N).fill(0);

A = lines[1].split(' ').map(Number);
B = lines[2].split(' ').map(Number);

let maxCount = 0;
for (let shift = 0; shift <= N; shift++) {
  let count = 0;

  for (let i = 0; i < N; i++) {
    if (A[i] == B[(i + shift) % N]) {
      count++;
    }
  }

  maxCount = Math.max(maxCount, count);
}

console.log(maxCount);
