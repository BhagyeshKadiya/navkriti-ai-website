"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { submitConsultationRequest } from "@/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  contactSchema,
  INTEREST_OPTIONS,
  type ContactFormValues,
} from "@/lib/schemas/contact";

export function ContactForm() {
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
      workEmail: "",
      company: "",
      interest: INTEREST_OPTIONS[0],
      message: "",
      website: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setServerError(null);
    const result = await submitConsultationRequest(values);
    if (!result.success) {
      setServerError(result.error);
      return;
    }
    setSubmittedRef(result.data.referenceId);
    reset();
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
            Consultation request received
          </h2>
        </div>
        <p className="mt-3 text-sm leading-6 text-ink-primary">
          Thank you for reaching out. A principal engineer will review your
          brief and reply within one business day.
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
          Submit another inquiry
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
            placeholder="Aarav Mehta"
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
            htmlFor="workEmail"
            className="mb-1.5 block text-sm font-medium text-ink-primary"
          >
            Work Email <span className="text-brand-secondary-accessible">*</span>
          </label>
          <Input
            id="workEmail"
            type="email"
            placeholder="aarav@company.com"
            aria-invalid={Boolean(errors.workEmail)}
            aria-describedby={errors.workEmail ? "workEmail-error" : undefined}
            {...register("workEmail")}
          />
          {errors.workEmail ? (
            <p
              id="workEmail-error"
              role="alert"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.workEmail.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="company"
            className="mb-1.5 block text-sm font-medium text-ink-primary"
          >
            Company / Organization{" "}
            <span className="text-brand-secondary-accessible">*</span>
          </label>
          <Input
            id="company"
            placeholder="Acme Manufacturing Pvt. Ltd."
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

        <div>
          <label
            htmlFor="interest"
            className="mb-1.5 block text-sm font-medium text-ink-primary"
          >
            Primary Interest{" "}
            <span className="text-brand-secondary-accessible">*</span>
          </label>
          <select
            id="interest"
            aria-invalid={Boolean(errors.interest)}
            className="flex h-11 w-full rounded-sm border border-border bg-surface-white px-3.5 text-sm text-ink-primary transition-colors outline-none focus-visible:border-brand-primary focus-visible:ring-4 focus-visible:ring-tint-indigo"
            {...register("interest")}
          >
            {INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-sm font-medium text-ink-primary"
        >
          Project Scope &amp; Objectives{" "}
          <span className="text-brand-secondary-accessible">*</span>
        </label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Tell us about the workflow, data sources, target timeline, or engineering bottleneck you want to solve..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {errors.message ? (
          <p
            id="message-error"
            role="alert"
            className="mt-1.5 text-xs text-destructive"
          >
            {errors.message.message}
          </p>
        ) : null}
      </div>

      {serverError ? (
        <div
          role="alert"
          className="rounded-sm border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {serverError}
        </div>
      ) : null}

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">
          Protected by NDA upon request &middot; Response within 1 business day.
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
              <span>Request AI Consultation</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
