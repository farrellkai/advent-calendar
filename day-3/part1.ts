import { fetchInput } from '../helper-functions/fetchInput.js';

const data = (
  await fetchInput('https://adventofcode.com/2026/day/3/input')
).split(/\r?\n/);

if (data.at(-1) === '') data.pop();

const findSquares = (data: string[]) => {
  let squares = 0;

  let row = 0;
  while (row < data.length) {
    let collumn = 0;
    while (collumn < data[row].length) {
      if (data[row][collumn] === '#') {
        let count = 1;
        let i = collumn + 1;
        while (i < data[row].length) {
          if (data[row][i] === '#') {
            if (
              row + count < data.length &&
              data[row + count][collumn] === '#' &&
              data[row + count][i] === '#'
            )
              squares++;
          }
          i++;
          count++;
        }
      }
      collumn++;
    }
    row++;
  }
  return squares;
};

console.log(findSquares(data));
