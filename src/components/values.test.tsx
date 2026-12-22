import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Values } from "./values";

describe("Values", () => {
  it("renders all five guiding values with their descriptions", () => {
    render(<Values />);

    for (const value of ["Healing", "Accountability", "Opportunity", "Community", "Empowerment"]) {
      expect(screen.getByRole("heading", { name: value, level: 3 })).toBeVisible();
    }
    expect(screen.getByText(/meaningful repair/i)).toBeVisible();
  });
});
