import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CommerceEnquiryForm } from "@/components/commerce360/CommerceEnquiryForm";

describe("CommerceEnquiryForm (Direct WhatsApp Redirect)", () => {
  const assignMock = vi.fn();

  beforeEach(() => {
    assignMock.mockReset();
    Object.defineProperty(window, "location", {
      value: { ...window.location, assign: assignMock },
      writable: true,
    });
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
      writable: true,
    });
  });

  it("renders Submit Enquiry on WhatsApp button and disclosure notice", () => {
    render(<CommerceEnquiryForm />);
    expect(
      screen.getByRole("button", { name: /Submit Enquiry on WhatsApp/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /You will be redirected to WhatsApp\. Please press Send to share your enquiry with our team\./i
      )
    ).toBeInTheDocument();
  });

  it("shows accessible validation errors and does not redirect on empty submit", () => {
    render(<CommerceEnquiryForm />);
    fireEvent.click(
      screen.getByRole("button", { name: /Submit Enquiry on WhatsApp/i })
    );

    expect(
      screen.getByText(/Please review the highlighted fields and try again\./i)
    ).toBeInTheDocument();
    expect(assignMock).not.toHaveBeenCalled();
  });

  it("validates, redirects directly to 916351557173, and exposes copy fallback without API calls", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<CommerceEnquiryForm />);

    fireEvent.change(screen.getByLabelText(/Brand Name/i), {
      target: { value: "Aurelia Crafts" },
    });
    fireEvent.change(screen.getByLabelText(/Contact Person Name/i), {
      target: { value: "Rohan Mehta" },
    });
    fireEvent.change(screen.getByLabelText(/Contact Number/i), {
      target: { value: "9876543210" },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: "rohan@aureliacrafts.in" },
    });
    fireEvent.change(screen.getByLabelText(/Website Link/i), {
      target: { value: "aureliacrafts.in" },
    });
    fireEvent.change(screen.getByLabelText(/Approximate Number of SKUs/i), {
      target: { value: "120" },
    });
    fireEvent.click(screen.getByRole("radio", { name: "Yes" }));
    fireEvent.click(
      screen.getByRole("checkbox", {
        name: /I agree to share the information above with Navkriti AI via WhatsApp/i,
      })
    );

    fireEvent.click(
      screen.getByRole("button", { name: /Submit Enquiry on WhatsApp/i })
    );

    await waitFor(() => {
      expect(assignMock).toHaveBeenCalledTimes(1);
    });

    const targetUrl = assignMock.mock.calls[0]?.[0] as string;
    expect(targetUrl.startsWith("https://wa.me/916351557173?text=")).toBe(true);
    expect(fetchSpy).not.toHaveBeenCalled();

    expect(
      screen.getByText(
        /Your enquiry is ready\. Please send the prepared message in WhatsApp\./i
      )
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /Copy Enquiry Message/i })
    );
    await waitFor(() => {
      expect(screen.getByText("Copied")).toBeInTheDocument();
    });

    fetchSpy.mockRestore();
  });
});
