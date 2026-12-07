import { fetchInput } from '../helper-functions/fetchInput.js';
import { mapData } from '../helper-functions/mapData.js';

const data = await fetchInput('https://adventofcode.com/2026/day/1/input');

const map = mapData(data);

const part2 = (map: Map<string, number>) => {
  const sortedMap = new Map([...map.entries()].sort((a, b) => a[1] - b[1]));
  const keys = Array.from(sortedMap.keys()).slice(0, 3);

  let output = 1;
  for (let el of keys) {
    output *= +el;
  }
  return output;
};

console.log(part2(map));
