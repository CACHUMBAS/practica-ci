// @vitest-environment jsdom

import { describe, expect, it } from "vitest";

import { Section } from "./section.js";

describe("Section", () => {
  it("crea una sección con su título", () => {
    const section = Section("Hola");

    expect(section.tagName).toBe("SECTION");
    expect(section.querySelector("h").textContent).toBe("Hola");
  });
});
