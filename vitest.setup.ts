import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { afterEach, vi } from "vitest";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

vi.mock("next/font/google", () => {
  const font = () => ({ variable: "font-var", className: "font-class" });
  return { Space_Grotesk: font, Inter: font, JetBrains_Mono: font };
});

// Di tes tidak ada app router; Link transisi diganti <a> biasa.
vi.mock("next-view-transitions", () => ({
  Link: ({ href, children, ...rest }: { href: string; children: ReactNode }) =>
    createElement("a", { href, ...rest }, children),
  ViewTransitions: ({ children }: { children: ReactNode }) => children,
}));
