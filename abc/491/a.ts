import * as fs from 'fs';

const input = fs.readFileSync('/dev/stdin', 'utf-8');
const lines = input.trim().split('\n');

const [S1, V1] = lines[0].split(' ');
const [S2, V2] = lines[1].split(' ');

const score1 = Number(V1);
const score2 = Number(V2);

if (score1 === score2) {
  console.log('DRAW');
} else if (score1 > score2) {
  console.log(S1);
} else {
  console.log(S2);
}
