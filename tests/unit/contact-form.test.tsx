import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/shared/ContactForm";

vi.mock("@/actions/contact", () => ({
  submitConsultationRequest: vi.fn(async () => ({
    success: true,
    data: { referenceId: "NK-TEST123", receivedAt: "2026-12-06T00:00:00.000Z" },
  })),
}));

describe("ContactForm", () => {
  it("shows accessible validation errors on empty submit", async () => {
    render(<ContactForm />);

    fireEvent.click(
      screen.getByRole("button", { name: /Request AI Consultation/i })
    );

    expect(
      await screen.findByText(/Please enter your full name/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Please enter a valid work email/i)
    ).toBeInTheDocument();
  });

  it("submits valid input and displays reference confirmation", async () => {
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: "Ananya Iyer" },
    });
    fireEvent.change(screen.getByLabelText(/Work Email/i), {
      target: { value: "ananya@clinicsgroup.com" },
    });
    fireEvent.change(screen.getByLabelText(/Company \/ Organization/i), {
      target: { value: "Clinics Group" },
    });
    fireEvent.change(screen.getByLabelText(/Project Scope & Objectives/i), {
      target: {
        value:
          "We need a private RAG copilot and patient recall engine for 5 branches.",
      },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /Request AI Consultation/i })
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Consultation request received/i)
      ).toBeInTheDocument();
    });
    expect(screen.getByText(/NK-TEST123/i)).toBeInTheDocument();
  });
});
