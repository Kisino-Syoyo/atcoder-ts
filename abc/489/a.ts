import * as fs from 'fs';

const input = fs.readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

const D: number = Number(lines[0]);

const totalDoors: number = 24;

console.log(totalDoors - D);
