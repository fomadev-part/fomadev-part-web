export function formatUsd(value: number): string {
  const n = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 }).format(value);
  return `${n}\u00A0$`;
}