import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAV_GROUPS, SITE_CONFIG } from "@/lib/navigation";

export function Footer() {
  const services = NAV_GROUPS[0].items;
  const aiSolutions = NAV_GROUPS[1].items;
  const aiConsulting = NAV_GROUPS[2].items;
  const industries = NAV_GROUPS[3].items.slice(1);

  return (
    <footer className="border-t border-border-dark bg-brand-tertiary text-slate-300">
      <div className="container-editorial py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-border-dark pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center focus-visible:ring-2 focus-visible:ring-white"
            >
              <Image
                src="/images/navkriti-logo.png"
                alt="Navkriti AI"
                width={801}
                height={198}
                sizes="160px"
                className="h-9 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
              Enterprise AI consulting, custom software engineering, and
              production-grade intelligent systems engineered for measurable
              operational leverage.
            </p>
            <div className="mt-6 flex flex-col gap-1 font-mono text-xs text-slate-400">
              <span>{SITE_CONFIG.email}</span>
              <span>{SITE_CONFIG.location}</span>
            </div>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex h-10 items-center gap-2 rounded-sm bg-brand-secondary px-4 text-sm font-medium text-white transition-colors hover:bg-brand-secondary-hover"
              >
                <span>Schedule Architecture Review</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            <div>
              <h2 className="text-label-mono text-white">Engineering</h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                {services.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-label-mono text-white">AI &amp; Consulting</h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                {aiSolutions.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {aiConsulting.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-label-mono text-white">Industries</h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                <li>
                  <Link
                    href="/industries"
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    All Industries
                  </Link>
                </li>
                {industries.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-label-mono text-white">Company</h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                <li>
                  <Link
                    href="/about"
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    About Navkriti AI
                  </Link>
                </li>
                <li>
                  <Link
                    href="/work"
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    Our Work &amp; Case Studies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/insights"
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    Insights &amp; Research
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    AI Consultation &amp; Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
            reserved.
          </p>
          <p className="font-mono text-[11px] tracking-wider uppercase text-slate-400">
            Engineered for Production AI &middot; Zero-Hype Architecture
          </p>
        </div>
      </div>
    </footer>
  );
}
