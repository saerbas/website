import { describe, expect, it } from "vitest";

import { byRecency, formatPeriod } from "@/lib/experience";

describe("formatPeriod", () => {
  it("marks the current position", () => {
    expect(formatPeriod({ start: 2022 })).toBe("seit 2022");
  });

  it("shows a single year once", () => {
    expect(formatPeriod({ start: 2020, end: 2020 })).toBe("2020");
  });

  it("shows a range", () => {
    expect(formatPeriod({ start: 2017, end: 2020 })).toBe("2017 – 2020");
  });
});

describe("byRecency", () => {
  it("puts the current position first, then the latest end and start", () => {
    const stations = [
      { start: 2016, end: 2017 },
      { start: 2020, end: 2022 },
      { start: 2022 },
      { start: 2022, end: 2022 },
    ];
    expect(stations.sort(byRecency)).toEqual([
      { start: 2022 },
      { start: 2022, end: 2022 },
      { start: 2020, end: 2022 },
      { start: 2016, end: 2017 },
    ]);
  });
});
