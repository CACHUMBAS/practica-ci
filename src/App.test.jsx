// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import App from "./App.jsx";

const appCss = readFileSync("src/App.css", "utf8");
const indexCss = readFileSync("src/index.css", "utf8");

afterEach(() => {
  cleanup();
});

describe("Sección de contacto (OpenSpec: add-contact-section)", () => {
  it("Escenario 1: Renderizado inicial de la sección de contacto con título visible y encabezado semántico", () => {
    const { container } = render(<App />);

    const contactSection = screen.getByRole("region", { name: "Contacto" });
    expect(contactSection).toBeTruthy();
    expect(contactSection.id).toBe("contact");

    const mainHeading = screen.getByRole("heading", { level: 1 });
    const contactHeading = within(contactSection).getByRole("heading", {
      level: 2,
      name: "Contacto",
    });
    expect(mainHeading).toBeTruthy();
    expect(contactHeading.id).toBe("contact-heading");

    const sections = Array.from(container.querySelectorAll("section"));
    expect(sections.map((section) => section.id)).toEqual([
      "center",
      "next-steps",
      "contact",
      "spacer",
    ]);
  });

  it("Escenario 2: Visualización y activación del enlace de correo electrónico mediante mailto:", () => {
    render(<App />);

    const contactSection = screen.getByRole("region", { name: "Contacto" });
    const emailLink = within(contactSection).getByRole("link", {
      name: /contacto@ejemplo\.com/i,
    });

    expect(emailLink.textContent).toContain("contacto@ejemplo.com");
    expect(emailLink.getAttribute("href")).toBe("mailto:contacto@ejemplo.com");
  });

  it("Escenario 3: Visualización y activación del enlace telefónico mediante tel:", () => {
    render(<App />);

    const contactSection = screen.getByRole("region", { name: "Contacto" });
    const phoneLink = within(contactSection).getByRole("link", {
      name: /\+34 600 000 000/i,
    });

    expect(phoneLink.textContent).toContain("+34 600 000 000");
    expect(phoneLink.getAttribute("href")).toBe("tel:+34600000000");
  });

  it("Escenario 4: Lectura del horario de atención al público de lunes a viernes, de 9:00 a 18:00", () => {
    render(<App />);

    const contactSection = screen.getByRole("region", { name: "Contacto" });
    const hoursText = within(contactSection).getByText(
      /Lunes a viernes, de 9:00 a 18:00/i,
    );

    expect(hoursText.textContent).toContain("Lunes a viernes, de 9:00 a 18:00");
    expect(hoursText.closest("a")).toBeNull();
  });

  it("Escenario 5: Coherencia visual con el diseño actual en escritorio, móvil y modo claro/oscuro", () => {
    render(<App />);

    const contactSection = screen.getByRole("region", { name: "Contacto" });
    expect(contactSection.previousElementSibling?.className).toBe("ticks");
    expect(contactSection.nextElementSibling?.className).toBe("ticks");
    expect(contactSection.querySelector("svg.icon")).toBeTruthy();
    expect(
      contactSection.querySelectorAll("ul.contact-links > li > a"),
    ).toHaveLength(2);

    expect(indexCss).toContain("@media (prefers-color-scheme: dark)");
    for (const token of [
      "--border",
      "--text-h",
      "--text",
      "--accent",
      "--social-bg",
      "--shadow",
    ]) {
      expect(indexCss).toContain(token);
      expect(appCss).toContain(`var(${token})`);
    }

    const contactCssBlock = appCss.slice(appCss.indexOf("#contact {"));
    expect(contactCssBlock).toContain("border-top: 1px solid var(--border)");
    expect(contactCssBlock).toContain("&:hover");
    expect(contactCssBlock).toContain("&:focus-visible");
    expect(contactCssBlock).toContain("@media (max-width: 1024px)");
    expect(contactCssBlock).toContain("flex-direction: column");
    expect(contactCssBlock).toContain("width: 100%");
  });
});
