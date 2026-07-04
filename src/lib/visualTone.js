// Deterministic "tone" picker used by Avatar / PlaceholderImage / Gallery
// so placeholder visuals get some variety instead of repeating one color.
const PALETTE = [
  { from: "#0f2a1e", to: "#062015", accent: "#34d399" },
  { from: "#153229", to: "#08130f", accent: "#2dd4bf" },
  { from: "#2a2a0f", to: "#141406", accent: "#a3e635" },
  { from: "#2a1f0a", to: "#140f04", accent: "#fbbf24" },
];

export function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

export function getTone(seed) {
  const idx = hashString(String(seed)) % PALETTE.length;
  return PALETTE[idx];
}
