const mapData = (data: string): Map<string, number> => {
  const map = new Map<string, number>();
  const sorted = data.split(/\r?\n/);

  for (let el of sorted) {
    if (el === '') continue;
    !map.has(el) ? map.set(el, 1) : map.set(el, (map.get(el) ?? 0) + 1);
  }

  return map;
};

export { mapData };
