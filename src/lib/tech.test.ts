import { describe, expect, test } from "vitest";

import { techSlug } from "./tech";

describe("techSlug", () => {
  test("minuscules et tirets", () => {
    expect(techSlug("Tailwind CSS")).toBe("tailwind-css");
  });

  test("retire les accents", () => {
    expect(techSlug("Accessibilité")).toBe("accessibilite");
    expect(techSlug("Données Été")).toBe("donnees-ete");
  });

  test("conserve . + # et encode # dans l'URL", () => {
    expect(techSlug("Next.js")).toBe("next.js");
    expect(techSlug("C#")).toBe("c#");
    expect(encodeURIComponent(techSlug("C#"))).toBe("c%23");
  });
});
