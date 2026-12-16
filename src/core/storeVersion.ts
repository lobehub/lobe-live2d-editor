export const VERSION_RE = /^\d{1,6}\.\d{1,6}\.\d{1,6}$/;

/** the next patch version after the highest one already submitted under an id (1.0.0 for a new one) */
export const nextVersion = (mine: { versions: { version: string }[] } | undefined): string => {
  const all = (mine?.versions ?? []).map((v) => v.version).filter((v) => VERSION_RE.test(v)).map((v) => v.split('.').map(Number) as [number, number, number]);
  if (!all.length) return '1.0.0';
  const top = all.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]).at(-1)!;
  return `${top[0]}.${top[1]}.${top[2] + 1}`;
};
