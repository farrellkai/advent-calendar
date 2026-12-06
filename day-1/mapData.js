const mapData = (data) => {
  const map = new Map();
  const sorted = data.split(/\r?\n/);

  for (let el of sorted) {
    if (el === '') continue;
    !map.has(el) ? map.set(el, 1) : map.set(el, map.get(el) + 1);
  }

  return map;
};

export { mapData };
