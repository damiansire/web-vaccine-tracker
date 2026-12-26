import { afterEach, describe, expect, test, vi } from "vitest";
import type { Metric } from "web-vitals";
import { reportWebVitals } from "./reportWebVitals";

const METRICS = ["CLS", "INP", "LCP", "FCP", "TTFB"] as const;

afterEach(() => {
  vi.doUnmock("web-vitals");
  vi.restoreAllMocks();
});

describe("reportWebVitals", () => {
  test("logs the five metrics once the library loads", async () => {
    const subscribe = (name: Metric["name"]) => (onReport: (metric: Metric) => void) =>
      onReport({ name, value: 1.234, rating: "good" } as Metric);
    vi.doMock("web-vitals", () =>
      Object.fromEntries(METRICS.map((name) => [`on${name}`, subscribe(name)])),
    );
    const info = vi.spyOn(console, "info").mockImplementation(() => {});

    reportWebVitals();

    await vi.waitFor(() => expect(info).toHaveBeenCalledTimes(METRICS.length));
    expect(info.mock.calls.flat()).toEqual(
      METRICS.map((name) => `[web-vitals] ${name}=1.23 (rating: good)`),
    );
  });

  test("a library that does not load is logged and does not throw", async () => {
    vi.doMock("web-vitals", () => {
      throw new Error("chunk not found");
    });
    const error = vi.spyOn(console, "error").mockImplementation(() => {});

    reportWebVitals();

    await vi.waitFor(() => expect(error).toHaveBeenCalledOnce());
    expect(error.mock.calls[0]?.[0]).toContain("[web-vitals]");
  });
});
