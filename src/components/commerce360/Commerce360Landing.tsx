"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, Check, Phone, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import {
  COMMERCE360_FINAL_CTA,
  COMMERCE360_GROWTH_STAGES,
  COMMERCE360_HERO,
  COMMERCE360_SERVICE_SECTIONS,
} from "@/components/commerce360/commerce360-data";
import { CommerceEnquiryForm } from "@/components/commerce360/CommerceEnquiryForm";
import {
  CommerceServiceVisual,
  HeroCommerceVisual,
} from "@/components/commerce360/CommerceVisuals";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { Badge } from "@/components/ui/badge";
import { trackConversionEvent } from "@/lib/analytics";
import { businessConfig } from "@/lib/business-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const COMMERCE360_DIRECT_WA =
  "Hello Navkriti AI, I would like to discuss Navkriti AI Commerce 360 for our e-commerce brand.";

export function Commerce360Landing() {
  useEffect(() => {
    trackConversionEvent("commerce360_page_view", {
      location: "commerce360_landing",
      pagePath: "/commerce360",
      serviceCategory: "Commerce 360",
    });
  }, []);

  const scrollToTarget = (id: string, ctaLabel: string) => {
    trackConversionEvent("commerce360_cta_click", {
      location: ctaLabel,
      pagePath: "/commerce360",
      serviceCategory: "Commerce 360",
    });
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="pb-16 lg:pb-0">
      {/* SECTION 01 — HERO */}
      <section className="hero-ambient border-b border-border bg-surface-white py-12 lg:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <Image
                  src="/images/navkriti-logo.png"
                  alt={`${businessConfig.name} official geometric logo`}
                  width={909}
                  height={275}
                  priority
                  sizes="152px"
                  className="h-8 w-auto"
                />
                <span className="h-4 w-px bg-border" aria-hidden="true" />
                <Badge variant="orange" className="font-mono text-[11px] tracking-wider">
                  {COMMERCE360_HERO.eyebrow}
                </Badge>
              </div>

              <h1 className="animate-hero-in mt-6 font-display text-[40px] leading-[1.06] font-bold tracking-[-0.025em] text-ink-primary sm:text-[52px] lg:text-[60px]">
                {COMMERCE360_HERO.headlineLines[0]}
                <br />
                {COMMERCE360_HERO.headlineLines[1]}
                <br />
                <span className="text-brand-secondary">
                  {COMMERCE360_HERO.headlineLines[2]}
                </span>
              </h1>

              <p className="animate-hero-in animate-hero-delay-1 mt-5 max-w-xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                {COMMERCE360_HERO.description}
              </p>
              <p className="animate-hero-in animate-hero-delay-2 mt-2 max-w-xl text-sm leading-6 text-ink-muted md:text-base">
                {COMMERCE360_HERO.supportingLine}
              </p>

              <div className="animate-hero-in animate-hero-delay-3 mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#enquiry"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget("enquiry", "hero_discuss_brand");
                  }}
                  className="btn-modern group inline-flex h-12 items-center gap-2 rounded-sm bg-brand-secondary px-6 text-sm font-semibold text-white shadow-xs hover:bg-brand-secondary-hover"
                >
                  <span>{COMMERCE360_HERO.primaryCta}</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#solutions"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget("solutions", "hero_explore_solutions");
                  }}
                  className="btn-modern inline-flex h-12 items-center gap-2 rounded-sm border border-border bg-surface-white px-5 text-sm font-medium text-ink-primary hover:border-brand-primary/40 hover:bg-surface-light"
                >
                  <span>{COMMERCE360_HERO.secondaryCta}</span>
                  <ArrowDown className="size-4 text-ink-muted" aria-hidden="true" />
                </a>
              </div>

              {/* Section jump pills */}
              <div className="mt-7 flex flex-wrap gap-2">
                {COMMERCE360_SERVICE_SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="rounded-sm border border-border bg-surface-light px-2.5 py-1 text-[11px] font-medium text-ink-muted transition-colors hover:border-brand-primary/40 hover:text-brand-primary"
                  >
                    {sec.stepNumber} · {sec.serviceName}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroCommerceVisual />
            </div>
          </div>
        </div>
      </section>

      {/* SECTIONS 02–10 — ALL NINE APPROVED SERVICE PILLARS */}
      <div id="solutions" className="scroll-mt-24">
        {COMMERCE360_SERVICE_SECTIONS.map((section, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <section
              key={section.id}
              id={section.id}
              className={`scroll-mt-24 border-b border-border py-14 lg:py-20 ${
                isEven ? "bg-surface-light" : "bg-surface-white"
              }`}
            >
              <div className="container-editorial">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Reveal>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold tracking-wider uppercase text-brand-primary">
                          {section.stepNumber} / {section.serviceName}
                        </span>
                        {section.managedLabel ? (
                          <Badge variant="orange" className="font-mono text-[10px] tracking-wider">
                            {section.managedLabel}
                          </Badge>
                        ) : null}
                      </div>

                      <h2 className="mt-3 text-headline-lg text-ink-primary">
                        {section.headline}
                      </h2>
                      <p className="mt-3 text-base leading-7 text-slate-700">
                        {section.description}
                      </p>

                      <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {section.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm leading-6 text-ink-primary"
                          >
                            <Check
                              className="mt-1 size-4 shrink-0 text-brand-secondary"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {section.extraNote ? (
                        <p className="mt-4 text-xs leading-5 text-ink-muted">
                          {section.extraNote}
                        </p>
                      ) : null}

                      <div className="mt-6 rounded-r-md border-l-4 border-brand-secondary bg-surface-white px-4 py-3 shadow-xs">
                        <span className="font-mono text-[10px] font-semibold tracking-wider uppercase text-brand-primary">
                          Business Benefit
                        </span>
                        <p className="mt-1 text-sm font-medium text-ink-primary">
                          {section.businessBenefit}
                        </p>
                      </div>
                    </Reveal>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <Reveal delay={0.08}>
                      <CommerceServiceVisual visualId={section.visualId} />
                    </Reveal>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* SECTION 11 — COMPLETE CUSTOMER GROWTH JOURNEY */}
      <section className="dark-grid-bg border-b border-border-dark bg-brand-primary py-16 text-white lg:py-24">
        <div className="container-editorial">
          <div className="max-w-2xl">
            <span className="font-mono text-xs tracking-wider uppercase text-brand-secondary-bright">
              The Connected Customer Journey
            </span>
            <h2 className="mt-3 text-headline-lg text-white">
              From Discovery to Repeat Business.
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-300">
              Every stage works together across your storefront, mobile app,
              content and customer communication.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMMERCE360_GROWTH_STAGES.map((stage) => (
              <div
                key={stage.number}
                className="rounded-xl border border-white/15 bg-white/5 p-6"
              >
                <span className="font-mono text-xs font-semibold text-brand-secondary-bright">
                  STAGE {stage.number}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-white">
                  {stage.stage}
                </h3>
                <ul className="mt-4 space-y-2 border-t border-white/15 pt-4 text-sm text-slate-200">
                  {stage.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Sparkles
                        className="mt-1 size-3.5 shrink-0 text-brand-secondary-bright"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-white/15 pt-6">
            <p className="font-display text-lg font-semibold text-brand-secondary-bright md:text-xl">
              One Brand. One Commerce Backend. One Connected Experience.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 12 — FINAL SALES CTA */}
      <section className="border-b border-border bg-brand-primary-deep py-16 text-white lg:py-20">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <span className="font-mono text-xs tracking-wider uppercase text-brand-secondary-bright">
              {COMMERCE360_FINAL_CTA.eyebrow}
            </span>
            <h2 className="mt-3 text-display-lg text-white">
              {COMMERCE360_FINAL_CTA.headline}
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300 md:text-lg">
              {COMMERCE360_FINAL_CTA.description}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#enquiry"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("enquiry", "final_cta_tell_us");
                }}
                className="btn-modern inline-flex h-12 items-center gap-2 rounded-sm bg-brand-secondary px-6 text-sm font-semibold text-white hover:bg-brand-secondary-hover"
              >
                <span>{COMMERCE360_FINAL_CTA.ctaLabel}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl(COMMERCE360_DIRECT_WA)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackConversionEvent("commerce360_whatsapp_click", {
                    location: "commerce360_final_cta",
                    pagePath: "/commerce360",
                  })
                }
                className="btn-modern inline-flex h-12 items-center gap-2 rounded-sm border border-white/25 bg-white/10 px-5 text-sm font-medium text-white hover:bg-white/20"
              >
                <WhatsAppIcon className="size-4" />
                <span>WhatsApp {businessConfig.contact.whatsappDisplay}</span>
              </a>
            </div>
            <div className="mt-8 space-y-1.5 border-t border-white/15 pt-5 text-xs text-slate-300">
              {COMMERCE360_FINAL_CTA.notes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13 — LEAD QUALIFICATION FORM */}
      <section
        id="enquiry"
        className="scroll-mt-24 bg-gradient-to-br from-tint-indigo/40 via-surface-white to-surface-light py-16 lg:py-24"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Badge variant="default">Commerce 360 · Brand Enquiry</Badge>
              <h2 className="mt-4 text-headline-lg text-ink-primary">
                Tell Us About Your Brand.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-700">
                Share a few details about your e-commerce business. Our team
                will connect with you to understand your requirements and discuss
                a suitable solution for your brand.
              </p>

              <div className="mt-8 space-y-4 rounded-xl border border-border bg-surface-white p-5 shadow-xs">
                <div>
                  <h3 className="font-display text-sm font-semibold text-ink-primary">
                    Prefer a Direct Conversation?
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-ink-muted">
                    {businessConfig.address.formattedAddress}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={businessConfig.contact.phoneHref}
                    onClick={() =>
                      trackConversionEvent("phone_click", {
                        location: "commerce360_enquiry_aside",
                        pagePath: "/commerce360",
                      })
                    }
                    className="inline-flex h-10 items-center gap-2 rounded-sm border border-border bg-surface-light px-3.5 text-xs font-semibold text-ink-primary hover:border-brand-primary"
                  >
                    <Phone
                      className="size-3.5 text-brand-secondary"
                      aria-hidden="true"
                    />
                    <span>Call {businessConfig.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(COMMERCE360_DIRECT_WA)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent("commerce360_whatsapp_click", {
                        location: "commerce360_enquiry_aside",
                        pagePath: "/commerce360",
                      })
                    }
                    className="inline-flex h-10 items-center gap-2 rounded-sm border border-[#15803d]/30 bg-[#15803d]/5 px-3.5 text-xs font-semibold text-[#15803d] hover:bg-[#15803d]/10"
                  >
                    <WhatsAppIcon className="size-3.5" />
                    <span>WhatsApp {businessConfig.contact.whatsappDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <CommerceEnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface-white/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate font-display text-xs font-bold text-ink-primary">
              Navkriti AI Commerce 360
            </div>
            <div className="truncate text-[11px] text-ink-muted">
              Storefront, App &amp; Growth Ecosystem
            </div>
          </div>
          <a
            href="#enquiry"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("enquiry", "mobile_sticky_discuss_brand");
            }}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-sm bg-brand-secondary px-4 text-xs font-semibold text-white"
          >
            <span>Discuss Your Brand</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
