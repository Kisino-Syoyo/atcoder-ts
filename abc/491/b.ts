import * as fs from 'fs';

const input = fs.readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

const N = Number(lines[0]);
const A: number[] = lines[1].split(' ').map(Number);

let maxPrice: number = 0;
let answer: number = -1;
for (let i = 0; i <= N; i++) {
  let flag: boolean = false;
  for (let j = 0; j <= N; j++) {
    if (i !== j && A[i] === A[j]) {
      flag = true;
      break;
    }
  }
  if (!flag && A[i] > maxPrice) {
    maxPrice = A[i];
    answer = i + 1;
  }
}

console.log(answer);
