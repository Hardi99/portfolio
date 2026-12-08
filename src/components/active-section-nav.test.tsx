import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { ActiveSectionNav } from "./active-section-nav";

const m = vi.hoisted(() => ({ pathname: "/projets" }));
vi.mock("next/navigation", () => ({ usePathname: () => m.pathname }));

const observed: string[] = [];
let callback: IntersectionObserverCallback;

beforeEach(() => {
  observed.length = 0;
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(cb: IntersectionObserverCallback) {
        callback = cb;
      }
      observe(el: Element) {
        observed.push(el.id);
      }
      disconnect() {}
    },
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

const items = [{ href: "/#competences", label: "Compétences" }];

test("ré-observe les sections quand le chemin change (navigation client)", () => {
  m.pathname = "/projets";
  const { rerender } = render(<ActiveSectionNav items={items} />);
  expect(observed).toEqual([]);

  const section = document.createElement("section");
  section.id = "competences";
  document.body.appendChild(section);
  m.pathname = "/";
  rerender(<ActiveSectionNav items={items} />);
  expect(observed).toEqual(["competences"]);

  callback([{ isIntersecting: true, target: section } as unknown as IntersectionObserverEntry], {} as IntersectionObserver);
  rerender(<ActiveSectionNav items={items} />);
  expect(screen.getByRole("link", { name: "Compétences" })).toHaveAttribute("aria-current", "true");

  m.pathname = "/projets";
  rerender(<ActiveSectionNav items={items} />);
  expect(screen.getByRole("link", { name: "Compétences" })).not.toHaveAttribute("aria-current");
});
