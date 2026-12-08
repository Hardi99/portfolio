import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";

import { StatCounter } from "./stat-counter";

const m = vi.hoisted(() => ({ reduced: false }));

vi.mock("motion/react", async (orig) => ({
  ...(await orig<typeof import("motion/react")>()),
  useReducedMotion: () => m.reduced,
}));

describe("StatCounter", () => {
  test("valeur finale lisible par les lecteurs d'écran", () => {
    m.reduced = false;
    render(<StatCounter value={23} label="événements depuis 2024" />);
    expect(screen.getByText("23 événements depuis 2024")).toHaveClass("sr-only");
  });

  test("reduced motion : valeur finale affichée directement", () => {
    m.reduced = true;
    render(<StatCounter value={23} label="x" />);
    expect(screen.getByTestId("stat-visual")).toHaveTextContent("23");
  });

  test("sans reduced motion : la valeur visible finit à la valeur finale", async () => {
    m.reduced = false;
    render(<StatCounter value={23} label="x" />);
    await waitFor(() => expect(screen.getByTestId("stat-visual")).toHaveTextContent("23"), {
      timeout: 3000,
    });
  });
});
