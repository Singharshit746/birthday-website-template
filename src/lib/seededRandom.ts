/** Deterministic 0–1 value from an index (stable across re-renders). */
export function seededRandom(seed: number): number {
  const value = Math.sin(seed * 12.9898) * 43758.5453
  return value - Math.floor(value)
}
