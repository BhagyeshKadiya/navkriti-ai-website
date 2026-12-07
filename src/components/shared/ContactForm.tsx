"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Info, Loader2, Phone } from "lucide-react";
import { submitConsultationRequest } from "@/actions/contact";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trackConversionEvent } from "@/lib/analytics";
import { businessConfig } from "@/lib/business-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  contactSchema,
  INDUSTRY_OPTIONS,
  SERVICE_INTEREST_OPTIONS,
  type ContactFormValues,
} from "@/lib/schemas/contact";

interface ContactFormProps {
  isBackendConfigured?: boolean;
}

export function ContactForm({ isBackendConfigured = true }: ContactFormProps) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      company: "",
      email: "",
      phone: "",
      industry: INDUSTRY_OPTIONS[0],
      service: SERVICE_INTEREST_OPTIONS[0],
      location: "",
      requirements: "",
      website: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setServerError(null);
    const searchParams =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search)
        : null;
    const payload: ContactFormValues = {
      ...values,
      sourcePath:
        typeof window !== "undefined" ? window.location.pathname : "/contact",
      referralSource:
        typeof document !== "undefined" && document.referrer
          ? document.referrer.slice(0, 200)
          : "",
      utmSource: searchParams?.get("utm_source")?.slice(0, 100) ?? "",
      utmMedium: searchParams?.get("utm_medium")?.slice(0, 100) ?? "",
      utmCampaign: searchParams?.get("utm_campaign")?.slice(0, 100) ?? "",
    };

    const result = await submitConsultationRequest(payload);
    if (!result.success) {
      trackConversionEvent("contact_form_submit_error", {
        location: "contact_form",
        pagePath: "/contact",
      });
      setServerError(result.error);
      return;
    }
    trackConversionEvent("contact_form_submit_success", {
      location: "contact_form",
      pagePath: "/contact",
    });
    setSubmittedRef(result.data.referenceId);
    reset();
  }

  if (!isBackendConfigured) {
    return (
      <div className="rounded-lg border border-border bg-surface-white p-6 sm:p-8">
        <div className="flex items-start gap-3 rounded-lg border border-brand-primary/20 bg-tint-indigo p-5">
          <Info
            className="mt-0.5 size-5 shrink-0 text-brand-primary"
            aria-hidden="true"
          />
          <div>
            <h2 className="font-display text-lg font-semibold text-brand-primary">
              Direct Telephone &amp; WhatsApp Enquiries Active
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Our online enquiry form is temporarily paused while our official
              company email inbox and enquiry storage are being finalised. To
              reach us immediately, please call us or message us on WhatsApp to
              discuss your requirements.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={businessConfig.contact.phoneHref}
                onClick={() =>
                  trackConversionEvent("phone_click", {
                    location: "contact_form_paused",
                    pagePath: "/contact",
                  })
                }
                className="btn-modern inline-flex h-11 items-center gap-2 rounded-sm bg-brand-secondary px-5 text-sm font-medium text-white shadow-xs hover:bg-brand-secondary-hover"
              >
                <Phone className="size-4" aria-hidden="true" />
                <span>Call {businessConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello Navkriti AI, I visited your contact page and would like to discuss a project requirement."
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent("whatsapp_click", {
                    location: "contact_form_paused",
                    pagePath: "/contact",
                  })
                }
                className="btn-modern inline-flex h-11 items-center gap-2 rounded-sm bg-[#15803d] px-5 text-sm font-medium text-white shadow-xs hover:bg-[#166534]"
              >
                <WhatsAppIcon className="size-4 shrink-0" />
                <span>WhatsApp {businessConfig.contact.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-border pt-5 text-xs leading-5 text-ink-muted">
          <p>
            <strong className="text-ink-primary">
              When you call or message:{" "}
            </strong>
            Feel free to share a brief overview of your business, industry and
            the challenge or idea you would like to explore. Please avoid
            sharing patient medical records or confidential passwords.
          </p>
        </div>
      </div>
    );
  }

  if (submittedRef) {
    return (
      <div
        role="status"
        className="rounded-lg border border-brand-primary/25 bg-tint-indigo p-8"
      >
        <div className="flex items-center gap-3">
          <CheckCircle2
            className="size-6 text-brand-primary"
            aria-hidden="true"
          />
          <h2 className="font-display text-xl font-semibold text-brand-primary">
            Enquiry received
          </h2>
        </div>
        <p className="mt-3 text-sm leading-6 text-ink-primary">
          Thank you for sharing your requirements. Your enquiry has been
          received.
        </p>
        <p className="mt-4 font-mono text-xs text-brand-primary">
          REFERENCE ID: {submittedRef}
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => setSubmittedRef(null)}
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5 rounded-lg border border-border bg-surface-white p-6 sm:p-8"
    >
      <div>
        <h2 className="font-display text-xl font-semibold text-ink-primary">
          Share Your Project or Business Requirements
        </h2>
        <p className="mt-1 text-xs leading-5 text-ink-muted">
          All fields marked with * are required. Please do not include
          confidential business records or sensitive patient information in your
          enquiry.
        </p>
      </div>

      {/* Honeypot field hidden from human users to trap automated bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-sm font-medium text-ink-primary"
          >
            Full Name <span className="text-brand-secondary-accessible">*</span>
          </label>
          <Input
            id="fullName"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
          />
          {errors.fullName ? (
            <p
              id="fullName-error"
              role="alert"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.fullName.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-1.5 block text-sm font-medium text-ink-primary"
          >
            Company / Business Name{" "}
            <span className="text-brand-secondary-accessible">*</span>
          </label>
          <Input
            id="company"
            placeholder="Your company, clinic or studio"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
            {...register("company")}
          />
          {errors.company ? (
            <p
              id="company-error"
              role="alert"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.company.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-ink-primary"
          >
            Your Email Address{" "}
            <span className="text-brand-secondary-accessible">*</span>
          </label>
          <Input
            id="email"
            type="email"
            placeholder="you@yourbusiness.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p
              id="email-error"
              role="alert"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-sm font-medium text-ink-primary"
          >
            Your Phone Number{" "}
            <span className="text-brand-secondary-accessible">*</span>
          </label>
          <Input
            id="phone"
            type="tel"
            placeholder="+91 ..."
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone ? (
            <p
              id="phone-error"
              role="alert"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.phone.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="industry"
            className="mb-1.5 block text-sm font-medium text-ink-primary"
          >
            Industry <span className="text-brand-secondary-accessible">*</span>
          </label>
          <select
            id="industry"
            aria-invalid={Boolean(errors.industry)}
            className="flex h-11 w-full rounded-sm border border-border bg-surface-white px-3.5 text-sm text-ink-primary transition-colors outline-none focus-visible:border-brand-primary focus-visible:ring-4 focus-visible:ring-tint-indigo"
            {...register("industry")}
          >
            {INDUSTRY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="service"
            className="mb-1.5 block text-sm font-medium text-ink-primary"
          >
            Service of Interest{" "}
            <span className="text-brand-secondary-accessible">*</span>
          </label>
          <select
            id="service"
            aria-invalid={Boolean(errors.service)}
            className="flex h-11 w-full rounded-sm border border-border bg-surface-white px-3.5 text-sm text-ink-primary transition-colors outline-none focus-visible:border-brand-primary focus-visible:ring-4 focus-visible:ring-tint-indigo"
            {...register("service")}
          >
            {SERVICE_INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="location"
            className="mb-1.5 block text-sm font-medium text-ink-primary"
          >
            Business Location (Optional)
          </label>
          <Input
            id="location"
            placeholder="e.g. Silvassa, Vapi, Ahmedabad, Mumbai or International"
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? "location-error" : undefined}
            {...register("location")}
          />
          {errors.location ? (
            <p
              id="location-error"
              role="alert"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.location.message}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="requirements"
          className="mb-1.5 block text-sm font-medium text-ink-primary"
        >
          Project or Business Requirements{" "}
          <span className="text-brand-secondary-accessible">*</span>
        </label>
        <Textarea
          id="requirements"
          rows={5}
          placeholder="Tell us a little about how your business operates, the challenge you want to address, or the software/AI idea you would like to explore..."
          aria-invalid={Boolean(errors.requirements)}
          aria-describedby={
            errors.requirements ? "requirements-error" : undefined
          }
          {...register("requirements")}
        />
        {errors.requirements ? (
          <p
            id="requirements-error"
            role="alert"
            className="mt-1.5 text-xs text-destructive"
          >
            {errors.requirements.message}
          </p>
        ) : null}
      </div>

      {serverError ? (
        <div
          role="alert"
          className="rounded-sm border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          <p>{serverError}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <a
              href={businessConfig.contact.phoneHref}
              onClick={() =>
                trackConversionEvent("phone_click", {
                  location: "contact_form_error",
                  pagePath: "/contact",
                })
              }
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-primary underline hover:text-brand-secondary"
            >
              <Phone className="size-3.5" aria-hidden="true" />
              <span>Call {businessConfig.contact.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl(
                "Hello Navkriti AI, I would like to discuss a project requirement."
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent("whatsapp_click", {
                  location: "contact_form_error",
                  pagePath: "/contact",
                })
              }
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803d] underline hover:text-[#166534]"
            >
              <WhatsAppIcon className="size-3.5 shrink-0" />
              <span>WhatsApp {businessConfig.contact.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">
          Your contact details are used solely to respond to your enquiry. See
          our{" "}
          <a href="/privacy-policy" className="underline hover:text-brand-primary">
            Privacy Policy
          </a>
          .
        </p>
        <Button
          type="submit"
          variant="accent"
          size="lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <span>Discuss My Project</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
