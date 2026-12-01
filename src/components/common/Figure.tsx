/**
 * A result figure such as "12% → <1%". Kept as one component so every
 * figure on the site is set the same way.
 */
export function Figure({ value }: { value: string }) {
  return <>{value}</>;
}
