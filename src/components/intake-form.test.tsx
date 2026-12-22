import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { IntakeForm } from "./intake-form";

describe("IntakeForm", () => {
  it("requires a valid name and email before showing the preview confirmation", () => {
    render(<IntakeForm />);

    fireEvent.click(screen.getByRole("button", { name: /send an inquiry/i }));
    expect(screen.queryByRole("status")).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/your name/i), { target: { value: "Jordan Lee" } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: "jordan@example.org" } });
    fireEvent.click(screen.getByRole("button", { name: /send an inquiry/i }));

    expect(screen.getByRole("status")).toHaveTextContent(/not connected and nothing has been sent/i);
  });

  it("requires an organization on the community partner referral tab", () => {
    render(<IntakeForm />);
    fireEvent.click(screen.getByRole("tab", { name: /make a referral/i }));

    expect(screen.getByLabelText(/school or organization/i)).toBeRequired();
    expect(screen.getByRole("tab", { name: /make a referral/i })).toHaveAttribute("aria-selected", "true");
  });
});
