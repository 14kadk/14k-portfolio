export function wrapIndex(index: number, count: number) {
  return count > 0 ? ((index % count) + count) % count : 0;
}

export function centerCycleIndex(rawIndex: number, count: number, center: number) {
  return center * count + wrapIndex(rawIndex, count);
}

export function shortestOffset(current: number, target: number, count: number) {
  const forward = wrapIndex(target - current, count);
  return forward > count / 2 ? forward - count : forward;
}
