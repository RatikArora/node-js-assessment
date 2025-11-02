/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * Each range is [start, end) with end excluded. Ranges may be unsorted, overlap, or touch.
 * "Max gap" rule: if the gap between consecutive ranges is <= threshold (in ms), they are merged.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged (must be >= 0)
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */
const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges)) {
    throw new TypeError("ranges must be an array of [start, end] pairs");
  }
  if (typeof threshold !== "number" || !Number.isFinite(threshold)) {
    throw new TypeError("threshold must be a finite number");
  }
  if (threshold < 0) {
    throw new RangeError("threshold must be >= 0");
  }

  // Normalize and validate ranges
  const cleaned = [];
  for (const r of ranges) {
    if (!Array.isArray(r) || r.length !== 2) {
      throw new TypeError("each range must be a [start, end] pair");
    }
    let [start, end] = r;
    if (!Number.isFinite(start) || !Number.isFinite(end)) {
      throw new TypeError("range start and end must be finite numbers");
    }
    // Normalize inverted ranges by swapping
    if (end < start) {
      [start, end] = [end, start];
    }
    cleaned.push([start, end]);
  }

  if (cleaned.length === 0) return [];

  // Sort by start then end
  cleaned.sort((a, b) => (a[0] - b[0]) || (a[1] - b[1]));

  const result = [];
  let [curStart, curEnd] = cleaned[0];

  for (let i = 1; i < cleaned.length; i++) {
    const [nextStart, nextEnd] = cleaned[i];

    // If overlapping or within allowed gap (gap <= threshold), merge
    const gap = nextStart - curEnd; // may be negative (overlap)
    if (gap <= threshold) {
      // Extend the current range's end if needed
      if (nextEnd > curEnd) {
        curEnd = nextEnd;
      }
    } else {
      // Commit current and start a new one
      result.push([curStart, curEnd]);
      curStart = nextStart;
      curEnd = nextEnd;
    }
  }

  // Push the last accumulated range
  result.push([curStart, curEnd]);

  return result;
};

module.exports = {
  mergeTimeRanges,
};
