import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "./site-header";

describe("SiteHeader", () => {
  it("provides labelled, navigable section links", () => {
    render(<SiteHeader />);

    expect(screen.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Our approach" })).toHaveAttribute("href", "#about");
    expect(screen.getByRole("link", { name: "Find support" })).toHaveAttribute("href", "#intake");
  });
});
