function task(object) {
  if (object === null) return 'thenestbit';

  let depth = 0;
  let prototype = Object.getPrototypeOf(object);
  while (prototype !== null) {
    depth++;
    prototype = Object.getPrototypeOf(prototype);
  }
  return depth;
}
