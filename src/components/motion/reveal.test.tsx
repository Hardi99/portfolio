import { act, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";

import { Reveal } from "./reveal";

// Observateur factice : le test déclenche lui-même l'entrée dans la fenêtre.
let trigger: (isIntersecting: boolean) => void = () => {};
const disconnect = vi.fn();

vi.stubGlobal(
  "IntersectionObserver",
  class {
    constructor(callback: IntersectionObserverCallback) {
      trigger = (isIntersecting) =>
        callback([{ isIntersecting } as IntersectionObserverEntry], this as never);
    }
    observe() {}
    unobserve() {}
    disconnect = disconnect;
  },
);

beforeEach(() => disconnect.mockClear());

describe("Reveal", () => {
  test("rendu masqué par la classe CSS, avec la balise demandée", () => {
    render(
      <Reveal as="section" className="x">
        <p>contenu</p>
      </Reveal>,
    );
    const wrapper = screen.getByText("contenu").parentElement as HTMLElement;
    expect(wrapper.tagName).toBe("SECTION");
    expect(wrapper).toHaveClass("reveal", "x");
    expect(wrapper).not.toHaveAttribute("data-visible");
  });

  test("devient visible en entrant dans la fenêtre, puis cesse d'observer", () => {
    render(
      <Reveal>
        <p>contenu</p>
      </Reveal>,
    );
    const wrapper = screen.getByText("contenu").parentElement as HTMLElement;
    act(() => trigger(false));
    expect(wrapper).not.toHaveAttribute("data-visible");
    act(() => trigger(true));
    expect(wrapper).toHaveAttribute("data-visible");
    expect(disconnect).toHaveBeenCalled();
  });

  test("le délai passe par transition-delay", () => {
    render(
      <Reveal delay={0.2}>
        <p>contenu</p>
      </Reveal>,
    );
    const wrapper = screen.getByText("contenu").parentElement as HTMLElement;
    expect(wrapper.style.transitionDelay).toBe("0.2s");
  });
});
