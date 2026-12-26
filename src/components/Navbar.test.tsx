import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { Navbar } from "./Navbar";

const headerHeight = () => document.documentElement.style.getPropertyValue("--header-height");

describe("Navbar", () => {
  let resize: () => void;
  const disconnect = vi.fn();

  beforeEach(() => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: () => void) {
          resize = callback;
        }
        observe() {
          resize();
        }
        disconnect = disconnect;
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    document.documentElement.style.removeProperty("--header-height");
  });

  test("publishes its height, also when its content wraps to another row", () => {
    const height = vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(57);
    const { unmount } = render(<Navbar />);
    expect(headerHeight()).toBe("57px");

    height.mockReturnValue(97);
    act(() => resize());
    expect(headerHeight()).toBe("97px");

    unmount();
    expect(disconnect).toHaveBeenCalledOnce();
  });
});
