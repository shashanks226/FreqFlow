// ⚡ Limit FPS (optional)
export function limitFPS(callback, fps = 60) {
  let lastTime = 0;

  return function (time) {
    if (time - lastTime >= 1000 / fps) {
      lastTime = time;
      callback(time);
    }
  };
}

// ⚡ Throttle function
export function throttle(fn, delay) {
  let lastCall = 0;

  return (...args) => {
    const now = Date.now();
    if (now - lastCall < delay) return;
    lastCall = now;
    return fn(...args);
  };
}

// ⚡ Measure performance
export function measure(label, fn) {
  console.time(label);
  const result = fn();
  console.timeEnd(label);
  return result;
}