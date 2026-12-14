"use client";

import { useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2, Phone, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { trackConversionEvent } from "@/lib/analytics";
import { businessConfig } from "@/lib/business-config";
import {
  commerceEnquirySchema,
  type CommerceBudgetOption,
} from "@/lib/schemas/commerce-enquiry";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const COMMERCE360_WHATSAPP_MESSAGE =
  "Hello Navkriti AI, I have submitted an enquiry for Commerce 360 and would like to discuss my e-commerce requirements.";

function generateIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `c360_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

interface FormFieldsState {
  brand_name: string;
  contact_person: string;
  contact_number: string;
  email: string;
  no_website: boolean;
  website_link: string;
  approx_skus: string;
  budget_150000: CommerceBudgetOption | "";
  contact_consent: boolean;
  website_hp: string;
}

const INITIAL_FIELDS: FormFieldsState = {
  brand_name: "",
  contact_person: "",
  contact_number: "",
  email: "",
  no_website: false,
  website_link: "",
  approx_skus: "",
  budget_150000: "",
  contact_consent: false,
  website_hp: "",
};

interface SubmissionSuccessState {
  referenceId: string;
  deduplicated: boolean;
}

function getUtmParamsFromLocation() {
  if (typeof window === "undefined") {
    return {
      utm_source: "",
      utm_medium: "",
      utm_campaign: "",
      utm_content: "",
      utm_term: "",
    };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source")?.slice(0, 100) ?? "",
    utm_medium: params.get("utm_medium")?.slice(0, 100) ?? "",
    utm_campaign: params.get("utm_campaign")?.slice(0, 100) ?? "",
    utm_content: params.get("utm_content")?.slice(0, 100) ?? "",
    utm_term: params.get("utm_term")?.slice(0, 100) ?? "",
  };
}

export function CommerceEnquiryForm() {
  const formId = useId();
  const [fields, setFields] = useState<FormFieldsState>(INITIAL_FIELDS);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmissionSuccessState | null>(
    null
  );

  const formStartedRef = useRef(false);
  const firedLeadRef = useRef<Set<string>>(new Set());
  const idempotencyKeyRef = useRef<string>(generateIdempotencyKey());
  const inFlightRef = useRef(false);

  const whatsappSuccessUrl = useMemo(
    () => buildWhatsAppUrl(COMMERCE360_WHATSAPP_MESSAGE),
    []
  );

  function markFormStarted() {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackConversionEvent("commerce360_form_start", {
        location: "commerce360_form",
        pagePath: "/commerce360",
      });
    }
  }

  function updateField<K extends keyof FormFieldsState>(
    key: K,
    value: FormFieldsState[K]
  ) {
    markFormStarted();
    setFields((prev) => ({
      ...prev,
      [key]: value,
    }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlightRef.current || isSubmitting) return;

    setSubmitError(null);

    const utmParams = getUtmParamsFromLocation();

    const parsed = commerceEnquirySchema.safeParse({
      brand_name: fields.brand_name,
      contact_person: fields.contact_person,
      contact_number: fields.contact_number,
      email: fields.email,
      no_website: fields.no_website,
      website_link: fields.no_website ? "" : fields.website_link,
      approx_skus: fields.approx_skus,
      budget_150000: fields.budget_150000 || undefined,
      contact_consent: fields.contact_consent ? true : false,
      source_path: "/commerce360",
      ...utmParams,
      idempotency_key: idempotencyKeyRef.current,
      website_hp: fields.website_hp,
    });

    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      setSubmitError("Please review the highlighted fields and try again.");
      return;
    }

    setFieldErrors({});
    inFlightRef.current = true;
    setIsSubmitting(true);

    trackConversionEvent("commerce360_submit_attempt", {
      location: "commerce360_form",
      pagePath: "/commerce360",
    });

    try {
      const response = await fetch("/api/commerce-enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          brand_name: fields.brand_name,
          contact_person: fields.contact_person,
          contact_number: fields.contact_number,
          email: fields.email,
          no_website: fields.no_website,
          website_link: fields.no_website ? "" : fields.website_link,
          approx_skus: fields.approx_skus,
          budget_150000: fields.budget_150000,
          contact_consent: fields.contact_consent,
          source_path: "/commerce360",
          ...utmParams,
          idempotency_key: idempotencyKeyRef.current,
          website_hp: fields.website_hp,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        referenceId?: string;
        deduplicated?: boolean;
        error?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (!response.ok || !data.success || !data.referenceId) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(
          data.error ??
            `We could not submit your enquiry right now. Please try again or reach us on WhatsApp (${businessConfig.contact.whatsappDisplay}) or phone (${businessConfig.contact.phoneDisplay}).`
        );
        return;
      }

      if (!firedLeadRef.current.has(data.referenceId)) {
        firedLeadRef.current.add(data.referenceId);
        trackConversionEvent("generate_lead", {
          location: "commerce360_form",
          pagePath: "/commerce360",
          serviceCategory: "Commerce 360",
        });

        const win = window as unknown as {
          fbq?: (...args: unknown[]) => void;
        };
        if (typeof win.fbq === "function") {
          win.fbq("track", "Lead", {
            content_name: "Navkriti AI Commerce 360",
          });
        }
      }

      setSubmitted({
        referenceId: data.referenceId,
        deduplicated: Boolean(data.deduplicated),
      });
    } catch {
      setSubmitError(
        `A network interruption prevented submitting your enquiry. Your details are preserved—please try again or contact us on WhatsApp (${businessConfig.contact.whatsappDisplay}) or phone (${businessConfig.contact.phoneDisplay}).`
      );
    } finally {
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        data-testid="commerce360-thank-you"
        className="rounded-2xl border border-emerald-200 bg-surface-white p-6 shadow-(--shadow-overlay) sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-1 size-6 shrink-0 text-[#15803d]"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-xs tracking-wider uppercase text-[#15803d]">
              Enquiry Recorded
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-ink-primary">
              Thank You for Your Enquiry!
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Our team will review your requirements and connect with you to
              discuss your e-commerce solution.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-border bg-surface-light px-4 py-3 text-sm">
          <span className="font-mono text-xs uppercase text-ink-muted">
            Enquiry Reference:{" "}
          </span>
          <span className="font-mono font-semibold text-brand-primary">
            {submitted.referenceId}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappSuccessUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent("commerce360_whatsapp_click", {
                location: "commerce360_thank_you",
                pagePath: "/commerce360",
              })
            }
            className="btn-modern inline-flex h-11 items-center gap-2 rounded-sm bg-[#15803d] px-5 text-sm font-medium text-white hover:bg-[#166534]"
          >
            <WhatsAppIcon className="size-4" />
            <span>Continue on WhatsApp</span>
          </a>
          <Link
            href="/"
            className="btn-modern inline-flex h-11 items-center gap-2 rounded-sm border border-border bg-surface-white px-5 text-sm font-medium text-ink-primary hover:bg-surface-light"
          >
            <span>Return to Homepage</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      data-testid="commerce360-enquiry-form"
      className="rounded-2xl border border-border bg-surface-white p-6 shadow-(--shadow-overlay) sm:p-8"
    >
      <div className="border-b border-border pb-4">
        <h3 className="font-display text-xl font-semibold text-ink-primary">
          Commerce 360 Enquiry
        </h3>
        <p className="mt-1 text-xs text-ink-muted">
          Required fields help our team prepare a focused consultation for your
          brand.
        </p>
      </div>

      {/* Honeypot anti-spam field */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor={`${formId}-website-hp`}>
          Leave this field blank
        </label>
        <input
          id={`${formId}-website-hp`}
          name="website_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={fields.website_hp}
          onChange={(e) => updateField("website_hp", e.target.value)}
        />
      </div>

      {submitError ? (
        <div
          role="alert"
          className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <p className="font-medium">{submitError}</p>
          <div className="mt-3 flex flex-wrap gap-3 text-xs">
            <a
              href={whatsappSuccessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#15803d] underline"
            >
              <WhatsAppIcon className="size-3.5" />
              <span>WhatsApp {businessConfig.contact.whatsappDisplay}</span>
            </a>
            <a
              href={businessConfig.contact.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-primary underline"
            >
              <Phone className="size-3.5" aria-hidden="true" />
              <span>Call {businessConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      ) : null}

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${formId}-brand`}
            className="block text-xs font-semibold text-ink-primary"
          >
            Brand Name <span className="text-brand-secondary">*</span>
          </label>
          <input
            id={`${formId}-brand`}
            name="brand_name"
            type="text"
            required
            maxLength={120}
            autoComplete="organization"
            placeholder="Your brand name"
            value={fields.brand_name}
            onChange={(e) => updateField("brand_name", e.target.value)}
            aria-invalid={Boolean(fieldErrors.brand_name)}
            className="mt-1.5 h-11 w-full rounded-sm border border-border-control bg-surface-light/40 px-3 text-sm text-ink-primary focus:border-brand-primary focus:bg-surface-white focus:outline-none"
          />
          {fieldErrors.brand_name?.[0] ? (
            <p className="mt-1 text-xs text-red-700">
              {fieldErrors.brand_name[0]}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${formId}-person`}
            className="block text-xs font-semibold text-ink-primary"
          >
            Contact Person Name <span className="text-brand-secondary">*</span>
          </label>
          <input
            id={`${formId}-person`}
            name="contact_person"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Full name"
            value={fields.contact_person}
            onChange={(e) => updateField("contact_person", e.target.value)}
            aria-invalid={Boolean(fieldErrors.contact_person)}
            className="mt-1.5 h-11 w-full rounded-sm border border-border-control bg-surface-light/40 px-3 text-sm text-ink-primary focus:border-brand-primary focus:bg-surface-white focus:outline-none"
          />
          {fieldErrors.contact_person?.[0] ? (
            <p className="mt-1 text-xs text-red-700">
              {fieldErrors.contact_person[0]}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${formId}-phone`}
            className="block text-xs font-semibold text-ink-primary"
          >
            Contact Number <span className="text-brand-secondary">*</span>
          </label>
          <input
            id={`${formId}-phone`}
            name="contact_number"
            type="tel"
            inputMode="tel"
            required
            maxLength={25}
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={fields.contact_number}
            onChange={(e) => updateField("contact_number", e.target.value)}
            aria-invalid={Boolean(fieldErrors.contact_number)}
            className="mt-1.5 h-11 w-full rounded-sm border border-border-control bg-surface-light/40 px-3 text-sm text-ink-primary focus:border-brand-primary focus:bg-surface-white focus:outline-none"
          />
          {fieldErrors.contact_number?.[0] ? (
            <p className="mt-1 text-xs text-red-700">
              {fieldErrors.contact_number[0]}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${formId}-email`}
            className="block text-xs font-semibold text-ink-primary"
          >
            Email Address <span className="text-brand-secondary">*</span>
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@brand.com"
            value={fields.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className="mt-1.5 h-11 w-full rounded-sm border border-border-control bg-surface-light/40 px-3 text-sm text-ink-primary focus:border-brand-primary focus:bg-surface-white focus:outline-none"
          />
          {fieldErrors.email?.[0] ? (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.email[0]}</p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor={`${formId}-website`}
            className="block text-xs font-semibold text-ink-primary"
          >
            Website Link{" "}
            {!fields.no_website ? (
              <span className="text-brand-secondary">*</span>
            ) : null}
          </label>
          <input
            id={`${formId}-website`}
            name="website_link"
            type="url"
            maxLength={500}
            disabled={fields.no_website}
            required={!fields.no_website}
            placeholder={
              fields.no_website
                ? "Not applicable — new storefront"
                : "https://yourbrand.com"
            }
            value={fields.no_website ? "" : fields.website_link}
            onChange={(e) => updateField("website_link", e.target.value)}
            aria-invalid={Boolean(fieldErrors.website_link)}
            className="mt-1.5 h-11 w-full rounded-sm border border-border-control bg-surface-light/40 px-3 text-sm text-ink-primary focus:border-brand-primary focus:bg-surface-white focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-ink-muted"
          />
          <label className="mt-2 inline-flex cursor-pointer items-center gap-2 text-xs text-slate-700">
            <input
              type="checkbox"
              name="no_website"
              checked={fields.no_website}
              onChange={(e) => {
                const checked = e.target.checked;
                markFormStarted();
                setFields((prev) => ({
                  ...prev,
                  no_website: checked,
                  website_link: checked ? "" : prev.website_link,
                }));
                if (fieldErrors.website_link) {
                  setFieldErrors((prev) => {
                    const next = { ...prev };
                    delete next.website_link;
                    return next;
                  });
                }
              }}
              className="size-4 accent-brand-primary"
            />
            <span>I don&apos;t currently have a website.</span>
          </label>
          {fieldErrors.website_link?.[0] ? (
            <p className="mt-1 text-xs text-red-700">
              {fieldErrors.website_link[0]}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor={`${formId}-skus`}
            className="block text-xs font-semibold text-ink-primary"
          >
            Approximate Number of SKUs{" "}
            <span className="text-brand-secondary">*</span>
          </label>
          <input
            id={`${formId}-skus`}
            name="approx_skus"
            type="number"
            inputMode="numeric"
            min={1}
            max={1000000}
            step={1}
            required
            placeholder="e.g. 120"
            value={fields.approx_skus}
            onChange={(e) => updateField("approx_skus", e.target.value)}
            aria-invalid={Boolean(fieldErrors.approx_skus)}
            className="mt-1.5 h-11 w-full rounded-sm border border-border-control bg-surface-light/40 px-3 text-sm text-ink-primary focus:border-brand-primary focus:bg-surface-white focus:outline-none"
          />
          {fieldErrors.approx_skus?.[0] ? (
            <p className="mt-1 text-xs text-red-700">
              {fieldErrors.approx_skus[0]}
            </p>
          ) : null}
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold text-ink-primary">
          Would you be willing to invest ₹1,50,000 in this e-commerce solution?{" "}
          <span className="text-brand-secondary">*</span>
        </legend>
        <div className="mt-2.5 grid grid-cols-2 gap-3">
          {(["Yes", "No"] as const).map((option) => {
            const selected = fields.budget_150000 === option;
            return (
              <label
                key={option}
                className={`flex h-11 cursor-pointer items-center gap-2.5 rounded-sm border px-4 text-sm font-medium transition-colors ${
                  selected
                    ? "border-brand-secondary bg-tint-orange text-brand-primary"
                    : "border-border-control bg-surface-light/40 text-ink-primary hover:border-brand-primary/40"
                }`}
              >
                <input
                  type="radio"
                  name="budget_150000"
                  value={option}
                  checked={selected}
                  onChange={() => updateField("budget_150000", option)}
                  className="size-4 accent-brand-primary"
                />
                <span>{option}</span>
              </label>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-ink-muted">
          This is a budget qualification question, not a binding quotation or
          payment commitment.
        </p>
        {fieldErrors.budget_150000?.[0] ? (
          <p className="mt-1 text-xs text-red-700">
            {fieldErrors.budget_150000[0]}
          </p>
        ) : null}
      </fieldset>

      <div className="mt-5">
        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-slate-700">
          <input
            type="checkbox"
            name="contact_consent"
            checked={fields.contact_consent}
            onChange={(e) => updateField("contact_consent", e.target.checked)}
            aria-invalid={Boolean(fieldErrors.contact_consent)}
            className="mt-0.5 size-4 shrink-0 accent-brand-primary"
          />
          <span>
            I agree to be contacted by Navkriti AI regarding my enquiry and
            acknowledge the{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-brand-primary underline"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {fieldErrors.contact_consent?.[0] ? (
          <p className="mt-1 text-xs text-red-700">
            {fieldErrors.contact_consent[0]}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-modern mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-brand-secondary px-6 text-sm font-semibold text-white shadow-xs hover:bg-brand-secondary-hover disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            <span>Submitting your enquiry...</span>
          </>
        ) : (
          <span>Submit Enquiry &rarr;</span>
        )}
      </button>

      <div className="mt-4 flex items-center gap-2 text-xs text-ink-muted">
        <ShieldCheck
          className="size-4 shrink-0 text-brand-primary"
          aria-hidden="true"
        />
        <span>
          Your details are used solely to review your requirements and respond
          to your Commerce 360 enquiry.
        </span>
      </div>
    </form>
  );
}
