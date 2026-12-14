import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CommerceEnquiryForm } from "@/components/commerce360/CommerceEnquiryForm";

describe("CommerceEnquiryForm", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders all required inputs with no default Yes/No budget or consent preselected", () => {
    render(<CommerceEnquiryForm />);

    expect(screen.getByLabelText(/Brand Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Contact Person Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Contact Number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Website Link/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/I don't currently have a website/i)).not.toBeChecked();
    expect(screen.getByLabelText(/Approximate Number of SKUs/i)).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Yes" })).not.toBeChecked();
    expect(screen.getByRole("radio", { name: "No" })).not.toBeChecked();
    expect(screen.getByRole("checkbox", { name: /I agree to be contacted/i })).not.toBeChecked();
    expect(screen.getByRole("button", { name: /Submit Enquiry/i })).toBeInTheDocument();
  });

  it("handles database failure honestly, keeps entered inputs, and does not emit generate_lead", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: false,
          error: "Our online enquiry database is temporarily offline.",
        }),
        { status: 503, headers: { "content-type": "application/json" } }
      )
    );

    const events: string[] = [];
    const listener = (ev: Event) => {
      events.push((ev as CustomEvent<{ event: string }>).detail.event);
    };
    window.addEventListener("navkriti:conversion", listener);

    render(<CommerceEnquiryForm />);

    fireEvent.change(screen.getByLabelText(/Brand Name/i), {
      target: { value: "Kesar Looms" },
    });
    fireEvent.change(screen.getByLabelText(/Contact Person Name/i), {
      target: { value: "Devanshi Patel" },
    });
    fireEvent.change(screen.getByLabelText(/Contact Number/i), {
      target: { value: "9876543210" },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: "devanshi@kesarlooms.example" },
    });
    fireEvent.click(screen.getByLabelText(/I don't currently have a website/i));
    fireEvent.change(screen.getByLabelText(/Approximate Number of SKUs/i), {
      target: { value: "85" },
    });
    fireEvent.click(screen.getByRole("radio", { name: "No" }));
    fireEvent.click(
      screen.getByRole("checkbox", { name: /I agree to be contacted/i })
    );
    fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(/database is temporarily offline/i);
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText(/Brand Name/i)).toHaveValue("Kesar Looms");
    expect(events).not.toContain("generate_lead");
    expect(screen.queryByText(/Thank You for Your Enquiry!/i)).not.toBeInTheDocument();

    window.removeEventListener("navkriti:conversion", listener);
  });

  it("shows branded Thank You state, fires non-PII generate_lead, and creates WhatsApp CTA on success", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          referenceId: "C360-20261214-TEST99",
          deduplicated: false,
        }),
        { status: 201, headers: { "content-type": "application/json" } }
      )
    );

    const emittedDetails: Record<string, unknown>[] = [];
    const listener = (ev: Event) => {
      emittedDetails.push((ev as CustomEvent<Record<string, unknown>>).detail);
    };
    window.addEventListener("navkriti:conversion", listener);

    render(<CommerceEnquiryForm />);

    fireEvent.change(screen.getByLabelText(/Brand Name/i), {
      target: { value: "Navratna Botanicals" },
    });
    fireEvent.change(screen.getByLabelText(/Contact Person Name/i), {
      target: { value: "Rohan Shah" },
    });
    fireEvent.change(screen.getByLabelText(/Contact Number/i), {
      target: { value: "+91 98765 43210" },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: "rohan@navratna.example" },
    });
    fireEvent.change(screen.getByLabelText(/Website Link/i), {
      target: { value: "https://navratna.example" },
    });
    fireEvent.change(screen.getByLabelText(/Approximate Number of SKUs/i), {
      target: { value: "250" },
    });
    fireEvent.click(screen.getByRole("radio", { name: "Yes" }));
    fireEvent.click(
      screen.getByRole("checkbox", { name: /I agree to be contacted/i })
    );
    fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }));

    await waitFor(() => {
      expect(screen.getByTestId("commerce360-thank-you")).toBeInTheDocument();
    });

    expect(screen.getByText(/Thank You for Your Enquiry!/i)).toBeInTheDocument();
    expect(screen.getByText("C360-20261214-TEST99")).toBeInTheDocument();

    const waBtn = screen.getByRole("link", { name: /Continue on WhatsApp/i });
    const href = waBtn.getAttribute("href") ?? "";
    expect(href).toContain("https://wa.me/919023100608?text=");
    const decoded = decodeURIComponent(href);
    expect(decoded).not.toContain("rohan@navratna.example");
    expect(decoded).not.toContain("98765");
    expect(decoded).not.toContain("1,50,000");

    const leadEvents = emittedDetails.filter((d) => d.event === "generate_lead");
    expect(leadEvents).toHaveLength(1);
    expect(JSON.stringify(leadEvents[0])).not.toContain("rohan@navratna.example");

    window.removeEventListener("navkriti:conversion", listener);
  });
});
