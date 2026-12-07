import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { submitConsultationRequest } from "@/actions/contact";
import { ContactForm } from "@/components/shared/ContactForm";

vi.mock("@/actions/contact", () => ({
  submitConsultationRequest: vi.fn(async () => ({
    success: true,
    data: {
      referenceId: "NK-TEST123",
      receivedAt: "2026-12-07T00:00:00.000Z",
      serviceInterest: "Website Development",
      persistedToDatabase: true,
      deduplicated: false,
    },
  })),
}));

function fillValidForm() {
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
          "Confidential project scope should never appear in WhatsApp URL.",
      },
    }
  );
}

describe("ContactForm (Phase 16 Addendum Redirect Workflow)", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    vi.clearAllMocks();
  });

  it("renders paused notice with verified tel and WhatsApp links when backend is unconfigured", () => {
    render(<ContactForm isBackendConfigured={false} />);

    expect(
      screen.getByText(/Direct Telephone & WhatsApp Enquiries Active/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Call \+91 92135 60608/i })
    ).toHaveAttribute("href", "tel:+919213560608");
    expect(
      screen.getByRole("link", { name: /WhatsApp \+91 90231 00608/i })
    ).toHaveAttribute(
      "href",
      expect.stringMatching(/^https:\/\/wa\.me\/919023100608(\?text=.*)?$/)
    );
    expect(
      screen.queryByRole("button", {
        name: /Send Enquiry & Continue to WhatsApp/i,
      })
    ).not.toBeInTheDocument();
  });

  it("displays transparent pre-submit WhatsApp notice, confidential warning, and validation errors without redirecting", async () => {
    const navigateSpy = vi.fn();
    render(
      <ContactForm
        isBackendConfigured={true}
        onNavigateToWhatsApp={navigateSpy}
      />
    );

    expect(
      screen.getByText(
        /After submitting your enquiry, you will be redirected to WhatsApp to continue your conversation with Navkriti AI\./i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Please do not include confidential business records or sensitive patient information in your enquiry./i
      )
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", {
        name: /Send Enquiry & Continue to WhatsApp/i,
      })
    );

    expect(
      await screen.findByText(/Please enter your full name/i)
    ).toBeInTheDocument();
    expect(navigateSpy).not.toHaveBeenCalled();
  });

  it("persists enquiry, emits events, redirects safely to WhatsApp without PII, and renders fallback + calling options", async () => {
    const events: Array<{ event: string }> = [];
    const listener = (e: Event) => {
      events.push((e as CustomEvent).detail as { event: string });
    };
    window.addEventListener("navkriti:conversion", listener);

    const navigateSpy = vi.fn();
    render(
      <ContactForm
        isBackendConfigured={true}
        onNavigateToWhatsApp={navigateSpy}
      />
    );

    fillValidForm();

    fireEvent.click(
      screen.getByRole("button", {
        name: /Send Enquiry & Continue to WhatsApp/i,
      })
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Thank you! Your enquiry has been received\./i)
      ).toBeInTheDocument();
    });

    expect(
      screen.getByText(
        /You are being redirected to WhatsApp to continue the conversation\./i
      )
    ).toBeInTheDocument();
    expect(screen.getByText(/NK-TEST123/i)).toBeInTheDocument();

    expect(navigateSpy).toHaveBeenCalledTimes(1);
    const redirectUrl = navigateSpy.mock.calls[0]?.[0] as string;
    expect(redirectUrl).toMatch(/^https:\/\/wa\.me\/919023100608\?text=/);
    expect(redirectUrl).not.toContain("9213560608");

    const decoded = decodeURIComponent(redirectUrl.split("?text=")[1] ?? "");
    expect(decoded).toContain("Enquiry Reference: NK-TEST123");
    expect(decoded).toContain("Service Interested In: Website Development");
    // Ensure sensitive/PII data is never added to WhatsApp URL
    expect(decoded).not.toContain("ananya@clinicsgroup.example");
    expect(decoded).not.toContain("91234 56789");
    expect(decoded).not.toContain("Confidential project scope");

    const fallbackBtn = screen.getByRole("link", {
      name: /Continue on WhatsApp/i,
    });
    expect(fallbackBtn).toHaveAttribute("href", redirectUrl);
    fireEvent.click(fallbackBtn);

    expect(
      screen.getByRole("link", { name: /Call \+91 92135 60608/i })
    ).toHaveAttribute("href", "tel:+919213560608");

    expect(events.map((e) => e.event)).toEqual([
      "contact_form_submit_success",
      "whatsapp_redirect_attempt",
      "whatsapp_fallback_click",
    ]);

    window.removeEventListener("navkriti:conversion", listener);
  });

  it("never redirects automatically when persistedToDatabase is false", async () => {
    vi.mocked(submitConsultationRequest).mockResolvedValueOnce({
      success: true,
      data: {
        referenceId: "NK-EMAILONLY",
        receivedAt: "2026-12-07T00:00:00.000Z",
        serviceInterest: "Website Development",
        persistedToDatabase: false,
        deduplicated: false,
      },
    });

    const navigateSpy = vi.fn();
    render(
      <ContactForm
        isBackendConfigured={true}
        onNavigateToWhatsApp={navigateSpy}
      />
    );

    fillValidForm();
    fireEvent.click(
      screen.getByRole("button", {
        name: /Send Enquiry & Continue to WhatsApp/i,
      })
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Thank you! Your enquiry has been received\./i)
      ).toBeInTheDocument();
    });

    expect(navigateSpy).not.toHaveBeenCalled();
    expect(
      screen.getByRole("link", { name: /Continue on WhatsApp/i })
    ).toBeInTheDocument();
  });

  it("does not trigger duplicate WhatsApp redirect if sessionStorage already recorded the same reference", async () => {
    window.sessionStorage.setItem("navkriti_wa_redirected_ref", "NK-TEST123");

    const navigateSpy = vi.fn();
    render(
      <ContactForm
        isBackendConfigured={true}
        onNavigateToWhatsApp={navigateSpy}
      />
    );

    fillValidForm();
    fireEvent.click(
      screen.getByRole("button", {
        name: /Send Enquiry & Continue to WhatsApp/i,
      })
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Thank you! Your enquiry has been received\./i)
      ).toBeInTheDocument();
    });

    expect(navigateSpy).not.toHaveBeenCalled();
  });

  it("preserves entered values, skips redirect, and displays manual Phone & WhatsApp links on server/DB error", async () => {
    vi.mocked(submitConsultationRequest).mockResolvedValueOnce({
      success: false,
      error:
        "We couldn't submit your enquiry. Please try again or contact us by phone (+91 92135 60608) or WhatsApp (+91 90231 00608).",
    });

    const navigateSpy = vi.fn();
    render(
      <ContactForm
        isBackendConfigured={true}
        onNavigateToWhatsApp={navigateSpy}
      />
    );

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

    fireEvent.click(
      screen.getByRole("button", {
        name: /Send Enquiry & Continue to WhatsApp/i,
      })
    );

    await waitFor(() => {
      expect(
        screen.getByText(/We couldn't submit your enquiry/i)
      ).toBeInTheDocument();
    });

    expect(navigateSpy).not.toHaveBeenCalled();
    expect(nameInput.value).toBe("Vikram Mehta");
    expect(
      screen.getByRole("link", { name: /Call \+91 92135 60608/i })
    ).toHaveAttribute("href", "tel:+919213560608");
    expect(
      screen.getByRole("link", { name: /WhatsApp \+91 90231 00608/i })
    ).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/919023100608")
    );
  });
});
