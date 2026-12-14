"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { Check, CheckCircle2, Copy, ExternalLink, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { trackConversionEvent } from "@/lib/analytics";
import {
  commerceEnquirySchema,
  type CommerceBudgetOption,
} from "@/lib/schemas/commerce-enquiry";
import {
  buildCommerce360WhatsAppMessage,
  buildCommerce360WhatsAppUrl,
  COMMERCE360_WHATSAPP_DISPLAY,
} from "@/lib/whatsapp";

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

interface PreparedEnquiryState {
  message: string;
  whatsappUrl: string;
}

export function CommerceEnquiryForm() {
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [fields, setFields] = useState<FormFieldsState>(INITIAL_FIELDS);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [preparedEnquiry, setPreparedEnquiry] =
    useState<PreparedEnquiryState | null>(null);
  const [copied, setCopied] = useState(false);

  const formStartedRef = useRef(false);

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

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitError(null);
    setCopied(false);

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
    });

    if (!parsed.success) {
      const errors = parsed.error.flatten().fieldErrors;
      setFieldErrors(errors);
      setSubmitError("Please review the highlighted fields and try again.");
      trackConversionEvent("commerce360_form_validation_error", {
        location: "commerce360_form",
        pagePath: "/commerce360",
      });

      const firstKey = Object.keys(errors)[0];
      if (firstKey && formRef.current) {
        const target = formRef.current.querySelector<HTMLElement>(
          `[name="${firstKey}"]`
        );
        target?.focus();
      }
      return;
    }

    setFieldErrors({});
    const message = buildCommerce360WhatsAppMessage(parsed.data);
    const whatsappUrl = buildCommerce360WhatsAppUrl(parsed.data);

    setPreparedEnquiry({ message, whatsappUrl });
    trackConversionEvent("commerce360_form_validated", {
      location: "commerce360_form",
      pagePath: "/commerce360",
    });
    trackConversionEvent("commerce360_whatsapp_click", {
      location: "commerce360_form",
      pagePath: "/commerce360",
    });

    window.location.assign(whatsappUrl);
  }

  async function handleCopyMessage() {
    if (!preparedEnquiry) return;
    try {
      await navigator.clipboard.writeText(preparedEnquiry.message);
      setCopied(true);
      trackConversionEvent("commerce360_copy_enquiry", {
        location: "commerce360_fallback",
        pagePath: "/commerce360",
      });
    } catch {
      setCopied(false);
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      data-testid="commerce360-enquiry-form"
      className="rounded-2xl border border-border bg-surface-white p-6 shadow-(--shadow-overlay) sm:p-8"
    >
      {preparedEnquiry ? (
        <div
          role="status"
          aria-live="polite"
          data-testid="commerce360-whatsapp-fallback"
          className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className="mt-0.5 size-5 shrink-0 text-[#15803d]"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink-primary">
                Your enquiry is ready. Please send the prepared message in
                WhatsApp.
              </p>
              <p className="mt-1 text-xs text-slate-600">
                WhatsApp destination:{" "}
                <span className="font-mono font-semibold text-ink-primary">
                  {COMMERCE360_WHATSAPP_DISPLAY}
                </span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={preparedEnquiry.whatsappUrl}
                  onClick={() =>
                    trackConversionEvent("commerce360_whatsapp_click", {
                      location: "commerce360_fallback",
                      pagePath: "/commerce360",
                    })
                  }
                  className="btn-modern inline-flex h-9 items-center gap-1.5 rounded-sm bg-[#15803d] px-3.5 text-xs font-semibold text-white hover:bg-[#166534]"
                >
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                  <span>Open WhatsApp Again</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="btn-modern inline-flex h-9 items-center gap-1.5 rounded-sm border border-border bg-surface-white px-3.5 text-xs font-semibold text-ink-primary hover:bg-surface-light"
                >
                  {copied ? (
                    <>
                      <Check
                        className="size-3.5 text-[#15803d]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" aria-hidden="true" />
                      <span>Copy Enquiry Message</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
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
            I agree to share the information above with Navkriti AI via WhatsApp
            and consent to being contacted regarding my enquiry.{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-brand-primary underline"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        <p className="mt-2 text-xs leading-5 text-ink-muted">
          Your details will be included in a WhatsApp message for you to review
          and send. This enquiry form does not save your details in a website
          database.
        </p>
        {fieldErrors.contact_consent?.[0] ? (
          <p className="mt-1 text-xs text-red-700">
            {fieldErrors.contact_consent[0]}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="btn-modern mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#15803d] px-6 text-sm font-semibold text-white shadow-xs hover:bg-[#166534]"
      >
        <WhatsAppIcon className="size-4" />
        <span>Submit Enquiry on WhatsApp</span>
      </button>

      <p className="mt-2.5 text-center text-xs text-ink-muted">
        You will be redirected to WhatsApp. Please press Send to share your
        enquiry with our team.
      </p>

      <div className="mt-4 flex items-center gap-2 text-xs text-ink-muted">
        <ShieldCheck
          className="size-4 shrink-0 text-brand-primary"
          aria-hidden="true"
        />
        <span>
          Your details are used solely to prepare your WhatsApp enquiry for
          Navkriti AI Commerce 360.
        </span>
      </div>
    </form>
  );
}
