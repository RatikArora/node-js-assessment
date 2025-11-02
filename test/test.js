/* eslint-disable no-console */
const assert = require('assert');
const { mergeTimeRanges } = require('..' + '/my-module.js');

// Helper to deep compare arrays
const deepEqual = (a, b) => {
  try {
    assert.deepStrictEqual(a, b);
    return true;
  } catch (e) {
    console.error('Expected:', JSON.stringify(b));
    console.error('Received:', JSON.stringify(a));
    throw e;
  }
};

console.log('Running tests...');

// Example 1
{
  const ranges = [
    [1000, 2000],
    [2500, 4000],
    [3900, 4100],
    [8000, 9000],
    [9050, 9500],
  ];
  const threshold = 200;
  const out = mergeTimeRanges(ranges, threshold);
  const expected = [
    [1000, 2000],
    [2500, 4100],
    [8000, 9500],
  ];
  deepEqual(out, expected);
}

// Example 2
{
  const ranges = [
    [0, 10],
    [15, 20],
    [25, 30],
  ];
  const threshold = 4;
  const out = mergeTimeRanges(ranges, threshold);
  const expected = [
    [0, 10],
    [15, 20],
    [25, 30],
  ];
  deepEqual(out, expected);
}

// Example 3
{
  const ranges = [
    [0, 10],
    [12, 15],
    [17, 25],
    [27, 35],
  ];
  const threshold = 3;
  const out = mergeTimeRanges(ranges, threshold);
  const expected = [
    [0, 35],
  ];
  deepEqual(out, expected);
}

// Touching intervals with threshold 0 should still merge (gap 0 <= 0)
{
  const ranges = [
    [10, 20],
    [20, 30],
    [30, 40],
  ];
  const threshold = 0;
  const out = mergeTimeRanges(ranges, threshold);
  const expected = [
    [10, 40],
  ];
  deepEqual(out, expected);
}

// Overlaps with negative gap always merge (regardless of threshold)
{
  const ranges = [
    [0, 10],
    [5, 15],
    [16, 20],
  ];
  const threshold = 0;
  const out = mergeTimeRanges(ranges, threshold);
  const expected = [
    [0, 15],
    [16, 20],
  ];
  deepEqual(out, expected);
}

// Unsorted and inverted ranges normalize
{
  const ranges = [
    [50, 40], // inverted
    [0, 10],
    [12, 13],
    [11, 12],
    [20, 20], // zero-length
  ];
  const threshold = 1;
  const out = mergeTimeRanges(ranges, threshold);
  const expected = [
    [0, 13],
    [20, 20],
    [40, 50],
  ];
  deepEqual(out, expected);
}

// Large threshold merges all
{
  const ranges = [
    [100, 200],
    [5000, 6000],
    [12000, 12500],
  ];
  const threshold = 1000000;
  const out = mergeTimeRanges(ranges, threshold);
  const expected = [
    [100, 12500],
  ];
  deepEqual(out, expected);
}

console.log('All tests passed.');
