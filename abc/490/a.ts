import * as fs from 'fs';

const input = fs.readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

const [A, B, X, Y] = lines[0].split(' ').map(Number);

console.log(`${A * X + B * Y}`);
