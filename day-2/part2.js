import { fetchInput } from '../helper-functions/fetchInput.js';
import { robotJourney } from './part1.js';

const data = (
  await fetchInput('https://adventofcode.com/2026/day/2/input')
).trim();

const mapData = (str) => {
  const map = new Map();

  let i = 0;
  while (i < str.length) {
    !map.has(str[i])
      ? map.set(str[i], 1)
      : map.set(str[i], map.get(str[i]) + 1);
    i++;
  }
  return map;
};

const map = mapData(data);

const createLongerJourney = (map) => {
  let output = '';
  const sequence = 'roygbv';

  let i = 0;
  while (map.size > 0) {
    if (map.has(sequence[i])) {
      while (map.get(sequence[i]) > 0) {
        output += sequence[i];
        map.set(sequence[i], map.get(sequence[i]) - 1);
      }
      map.delete(sequence[i]);
    }
    i = i === 0 ? sequence.length - 1 : i - 1;
  }
  return output;
};

const alteredProgram = createLongerJourney(map);

console.log(robotJourney(alteredProgram));
