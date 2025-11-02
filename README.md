# saral-merge-time-ranges

A minimal Node.js module that merges discontinuous time ranges (half-open [start, end) intervals) using a "max gap" threshold.

- Overlapping and touching ranges merge.
- Gaps with size <= threshold (in milliseconds) merge.
- Input ranges may be unsorted and even inverted (we normalize them).

## API

```js
/**
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged (must be >= 0)
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */
const { mergeTimeRanges } = require('./my-module.js');
```

## Usage

```js
const { mergeTimeRanges } = require('./my-module.js');

const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold = 200;

console.log(mergeTimeRanges(ranges, threshold));
// → [ [1000, 2000], [2500, 4100], [8000, 9500] ]
```

## Examples (from assignment)

1) Example 1
```js
const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold = 200;
// => [ [1000, 2000], [2500, 4100], [8000, 9500] ]
```

2) Example 2
```js
const ranges = [
  [0, 10],
  [15, 20],
  [25, 30]
];
const threshold = 4;
// => [ [0, 10], [15, 20], [25, 30] ]
```

3) Example 3
```js
const ranges = [
  [0, 10],
  [12, 15],
  [17, 25],
  [27, 35]
];
const threshold = 3;
// => [ [0, 35] ]
```

## Run tests

```sh
npm test
```

## Notes

- Intervals are half-open: [start, end) — end is excluded.
- We treat overlapping (negative gap) and touching intervals as continuous. If `threshold` is 0, touching intervals still merge.
- Invalid inputs (non-arrays, non-numbers, negative threshold) will throw errors.

