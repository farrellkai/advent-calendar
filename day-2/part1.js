import { fetchInput } from '../helper-functions/fetchInput.js';

const data = (
  await fetchInput('https://adventofcode.com/2026/day/2/input')
).trim();

const robotJourney1 = (program) => {
  const sequence = 'roygbv';
  let count = 0;

  let start = true;
  let robotI = 0;
  let programI = 0;
  while (programI < program.length) {
    if (start) {
      robotI++;
      count++;
      start = false;
    }
    if (robotI === sequence.length) robotI = 0;
    if (sequence[robotI] !== program[programI]) {
      robotI++;
      count++;
    } else {
      programI++;
      start = true;
    }
  }
  return count;
};

console.log(robotJourney1('roygbv'));
console.log(robotJourney1('vbgyor'));
console.log(robotJourney1('vvvvvv'));
console.log(robotJourney1(data));
