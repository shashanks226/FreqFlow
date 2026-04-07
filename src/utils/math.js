// 🎯 Normalize value (0–255 → 0–1)
export function normalize(value) {
  return value / 255;
}

// 🎯 Average frequency
export function getAverage(data) {
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    sum += data[i];
  }
  return sum / data.length;
}

// 🎯 Smooth interpolation (LERP)
export function lerp(current, target, factor = 0.1) {
  return current + (target - current) * factor;
}

// 🎯 Clamp value
export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}