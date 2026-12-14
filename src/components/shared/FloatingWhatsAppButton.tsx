"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { trackConversionEvent } from "@/lib/analytics";
import { getContextualWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsAppButton() {
  const pathname = usePathname() || "/";
  const whatsappUrl = getContextualWhatsAppUrl(pathname);
  const isCommerceMobileBar = pathname.startsWith("/commerce360");

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Navkriti AI on WhatsApp"
      title="Chat with Navkriti AI on WhatsApp"
      data-testid="floating-whatsapp-button"
      onClick={() =>
        trackConversionEvent("whatsapp_click", {
          location: "floating_button",
          pagePath: pathname,
        })
      }
      className={`fixed right-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#15803d] text-white shadow-lg ring-1 ring-black/10 transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 motion-reduce:transition-none sm:right-5 sm:h-11 sm:w-auto sm:gap-1.5 sm:px-3.5 sm:text-[13px] ${
        isCommerceMobileBar
          ? "bottom-[4.75rem] lg:bottom-[max(1.25rem,env(safe-area-inset-bottom))]"
          : "bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-[max(1.25rem,env(safe-area-inset-bottom))]"
      }`}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0 sm:h-4 sm:w-4" />
      <span className="hidden font-semibold sm:inline">WhatsApp</span>
    </a>
  );
}
