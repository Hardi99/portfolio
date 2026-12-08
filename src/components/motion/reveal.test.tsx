import { render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";

import { Reveal } from "./reveal";

const m = vi.hoisted(() => ({ reduced: false }));

vi.mock("motion/react", async (orig) => ({
  ...(await orig<typeof import("motion/react")>()),
  useReducedMotion: () => m.reduced,
}));

vi.stubGlobal(
  "IntersectionObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

describe("Reveal", () => {
  test("reduced motion : contenu rendu, overrides CSS et pas d'opacity 0 inline", () => {
    m.reduced = true;
    render(
      <Reveal className="x">
        <p>contenu</p>
      </Reveal>,
    );
    const wrapper = screen.getByText("contenu").parentElement as HTMLElement;
    expect(wrapper).toHaveClass("x", "motion-reduce:opacity-100!", "motion-reduce:transform-none!");
    expect(wrapper.style.opacity).not.toBe("0");
  });

  test("sans reduced motion : même balisage avec les overrides, contenu rendu", () => {
    m.reduced = false;
    render(
      <Reveal as="section">
        <p>contenu</p>
      </Reveal>,
    );
    const wrapper = screen.getByText("contenu").parentElement as HTMLElement;
    expect(wrapper.tagName).toBe("SECTION");
    expect(wrapper).toHaveClass("motion-reduce:opacity-100!");
  });
});
