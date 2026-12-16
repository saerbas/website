interface Station {
  start: number;
  end?: number;
}

// "seit 2022", "2020", "2017 – 2020"
export function formatPeriod({ start, end }: Station): string {
  if (end === undefined) return `seit ${start}`;
  return start === end ? String(start) : `${start} – ${end}`;
}

// Current position first, then by end year, then by start year (newest first)
export function byRecency(a: Station, b: Station): number {
  return (b.end ?? Infinity) - (a.end ?? Infinity) || b.start - a.start;
}
