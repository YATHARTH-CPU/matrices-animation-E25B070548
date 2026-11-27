// Smooth easing and timeline helper utilities

export function clamp(x, min = 0, max = 1) {
  return Math.max(min, Math.min(max, x));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function smoothstep(t) {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
}

export function easeOutCubic(t) {
  const x = clamp(t);
  return 1 - Math.pow(1 - x, 3);
}

export function easeInOutCubic(t) {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeOutBack(t) {
  const x = clamp(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

/** Normalized linear progress in [0, 1] for t within [start, end]. */
export function seg(t, start, end) {
  if (end <= start) return t >= start ? 1 : 0;
  return clamp((t - start) / (end - start));
}

/** Smooth alpha envelope: fades in [t0..t1], holds 1, fades out [t2..t3]. */
export function fadeWindow(t, t0, t1, t2, t3) {
  if (t <= t0 || t >= t3) return 0;
  if (t < t1) return easeOutCubic(seg(t, t0, t1));
  if (t > t2) return 1 - easeOutCubic(seg(t, t2, t3));
  return 1;
}

export function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}
