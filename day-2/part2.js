import { fetchInput } from '../helper-functions/fetchInput.js';
import { mapData } from '../helper-functions/mapData.js';

const data = (
  await fetchInput('https://adventofcode.com/2026/day/2/input')
).trim();

const map = mapData(data);

const robotJourney2 = (map) => {};
