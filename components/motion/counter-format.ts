/** Shared deterministic formatting for both entry and reversible counters. */
export function formatCounter(value: number, progress = 1, decimals = 0) {
  const safeProgress = Math.max(0, Math.min(1, progress));
  return new Intl.NumberFormat("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value * safeProgress);
}
