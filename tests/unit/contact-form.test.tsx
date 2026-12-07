import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { submitConsultationRequest } from "@/actions/contact";
import { ContactForm } from "@/components/shared/ContactForm";

vi.mock("@/actions/contact", () => ({
  submitConsultationRequest: vi.fn(async () => ({
    success: true,
    data: {
      referenceId: "NK-TEST123",
      receivedAt: "2026-12-07T00:00:00.000Z",
      persistedToDatabase: true,
      deduplicated: false,
    },
  })),
}));

describe("ContactForm", () => {
  it("renders paused notice with verified tel and WhatsApp links when backend is unconfigured", () => {
    render(<ContactForm isBackendConfigured={false} />);

    expect(
      screen.getByText(/Direct Telephone & WhatsApp Enquiries Active/i)
    ).toBeInTheDocument();
    const callLink = screen.getByRole("link", {
      name: /Call \+91 92135 60608/i,
    });
    expect(callLink).toHaveAttribute("href", "tel:+919213560608");
    const whatsappLink = screen.getByRole("link", {
      name: /WhatsApp \+91 90231 00608/i,
    });
    expect(whatsappLink).toHaveAttribute(
      "href",
      expect.stringMatching(/^https:\/\/wa\.me\/919023100608(\?text=.*)?$/)
    );
    expect(
      screen.queryByRole("button", { name: /Discuss My Project/i })
    ).not.toBeInTheDocument();
  });

  it("shows accessible validation errors and confidential-data warning when backend is active", async () => {
    render(<ContactForm isBackendConfigured={true} />);

    expect(
      screen.getByText(
        /Please do not include confidential business records or sensitive patient information in your enquiry./i
      )
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Discuss My Project/i }));

    expect(
      await screen.findByText(/Please enter your full name/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Please enter a valid email address/i)
    ).toBeInTheDocument();
  });

  it("submits valid input and displays exact confirmation message when backend persists", async () => {
    render(<ContactForm isBackendConfigured={true} />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: "Ananya Iyer" },
    });
    fireEvent.change(screen.getByLabelText(/Company \/ Business Name/i), {
      target: { value: "Care Clinic Group" },
    });
    fireEvent.change(screen.getByLabelText(/Your Email Address/i), {
      target: { value: "ananya@clinicsgroup.example" },
    });
    fireEvent.change(screen.getByLabelText(/Your Phone Number/i), {
      target: { value: "+91 91234 56789" },
    });
    fireEvent.change(
      screen.getByLabelText(/Project or Business Requirements/i),
      {
        target: {
          value:
            "We want to discuss multi-branch appointment scheduling and intake forms.",
        },
      }
    );

    fireEvent.click(screen.getByRole("button", { name: /Discuss My Project/i }));

    await waitFor(() => {
      expect(
        screen.getByText(
          /Thank you for sharing your requirements\. Your enquiry has been received\./i
        )
      ).toBeInTheDocument();
    });
    expect(screen.getByText(/NK-TEST123/i)).toBeInTheDocument();
  });

  it("preserves entered values and displays Phone & WhatsApp fallback links on server error", async () => {
    vi.mocked(submitConsultationRequest).mockResolvedValueOnce({
      success: false,
      error:
        "We couldn't submit your enquiry. Please try again or contact us by phone or WhatsApp.",
    });

    render(<ContactForm isBackendConfigured={true} />);

    const nameInput = screen.getByLabelText(/Full Name/i) as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: "Vikram Mehta" } });
    fireEvent.change(screen.getByLabelText(/Company \/ Business Name/i), {
      target: { value: "Mehta Textiles" },
    });
    fireEvent.change(screen.getByLabelText(/Your Email Address/i), {
      target: { value: "vikram@mehtatextiles.example" },
    });
    fireEvent.change(screen.getByLabelText(/Your Phone Number/i), {
      target: { value: "+91 98200 12345" },
    });
    fireEvent.change(
      screen.getByLabelText(/Project or Business Requirements/i),
      {
        target: {
          value: "Interested in an ERP and dispatch automation workflow.",
        },
      }
    );

    fireEvent.click(screen.getByRole("button", { name: /Discuss My Project/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/We couldn't submit your enquiry/i)
      ).toBeInTheDocument();
    });

    // Entered data must remain intact
    expect(nameInput.value).toBe("Vikram Mehta");
    expect(
      screen.getByRole("link", { name: /Call \+91 92135 60608/i })
    ).toHaveAttribute("href", "tel:+919213560608");
    expect(
      screen.getByRole("link", { name: /WhatsApp \+91 90231 00608/i })
    ).toHaveAttribute("href", expect.stringContaining("https://wa.me/919023100608"));
  });
});
