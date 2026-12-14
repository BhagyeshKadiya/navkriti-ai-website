import type { CommerceVisualId } from "@/components/commerce360/commerce360-data";

function VisualCaption({ text }: { text?: string }) {
  return (
    <p className="mt-3 text-center font-mono text-[10px] tracking-wider uppercase text-ink-muted">
      {text ?? "Illustrative concept · not a live client interface"}
    </p>
  );
}

function ProductBottleSvg({ accent }: { accent: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 90 130" className="h-14 w-auto">
      <ellipse cx="45" cy="122" rx="28" ry="5" fill="#1e1b4b" opacity="0.14" />
      <rect x="33" y="10" width="24" height="24" rx="4" fill="#1e1b4b" />
      <rect x="22" y="30" width="46" height="88" rx="12" fill={accent} />
      <rect x="28" y="56" width="34" height="34" rx="2" fill="#fffaf3" />
      <text
        x="45"
        y="71"
        textAnchor="middle"
        fontSize="7"
        fontWeight="bold"
        fill="#1e1b4b"
      >
        BRAND
      </text>
      <path d="M35 80h20 M38 84h14" stroke="#64748b" strokeWidth="1.5" />
    </svg>
  );
}

export function HeroCommerceVisual() {
  return (
    <div className="rounded-2xl border border-border bg-gradient-to-br from-surface-light via-surface-white to-tint-indigo/40 p-5 shadow-(--shadow-overlay) sm:p-7">
      <div className="relative pr-4 pb-8 sm:pr-10 sm:pb-10">
        {/* Desktop storefront frame */}
        <div className="overflow-hidden rounded-xl border border-border bg-surface-white shadow-md">
          <div className="flex items-center justify-between border-b border-border bg-surface-light px-3.5 py-2 text-[10px] text-ink-muted">
            <span className="font-mono tracking-widest">● ● ●</span>
            <span className="font-mono text-[11px] text-ink-primary">
              yourbrand.com
            </span>
            <span className="font-mono text-[10px]">CART (2)</span>
          </div>
          <div className="flex items-center justify-between border-b border-border/60 px-4 py-2 text-[10px] font-semibold text-ink-primary">
            <span>YOUR BRAND</span>
            <span className="text-ink-muted">Shop · Collections · Wishlist</span>
          </div>
          <div className="grid grid-cols-12 items-center gap-3 bg-[#f6efe6] p-4 sm:p-5">
            <div className="col-span-7">
              <span className="font-mono text-[9px] tracking-widest uppercase text-brand-secondary-accessible">
                THE DAILY EDIT
              </span>
              <div className="mt-1 font-display text-lg leading-tight font-bold text-ink-primary sm:text-xl">
                Made for your everyday routine.
              </div>
              <span className="mt-3 inline-block rounded-xs bg-brand-primary px-2.5 py-1 text-[10px] font-medium text-white">
                Explore collection
              </span>
            </div>
            <div className="col-span-5 flex justify-center">
              <ProductBottleSvg accent="#c9a581" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 p-3">
            {[
              { name: "Daily Care", tone: "#c9a581" },
              { name: "Essentials", tone: "#9cb39c" },
              { name: "New Arrivals", tone: "#d59685" },
            ].map((item) => (
              <div
                key={item.name}
                className="flex flex-col items-center rounded-md bg-surface-light p-2 text-center"
              >
                <ProductBottleSvg accent={item.tone} />
                <span className="mt-1 text-[10px] font-medium text-ink-primary">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Overlapping mobile app card */}
        <div className="motion-safe:animate-[float-gentle_5s_ease-in-out_infinite] absolute right-0 bottom-0 w-36 rounded-2xl border-[4px] border-brand-primary bg-surface-white p-2.5 shadow-xl sm:w-44 sm:p-3">
          <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-brand-primary" />
          <div className="flex items-center justify-between text-[9px] font-bold text-ink-primary">
            <span>YOUR BRAND</span>
            <span className="text-brand-secondary">APP</span>
          </div>
          <div className="mt-1.5 rounded-md bg-[#f6efe6] p-2 text-center">
            <div className="flex justify-center">
              <ProductBottleSvg accent="#c9a581" />
            </div>
            <p className="mt-1 text-[9px] font-semibold text-ink-primary">
              Restock Alert Active
            </p>
          </div>
          <div className="mt-2 flex justify-between border-t border-border pt-1.5 font-mono text-[8px] text-ink-muted">
            <span>Home</span>
            <span>Search</span>
            <span>Bag</span>
          </div>
        </div>
      </div>
      <VisualCaption />
    </div>
  );
}

export function CommerceServiceVisual({
  visualId,
}: {
  visualId: CommerceVisualId;
}) {
  switch (visualId) {
    case "website":
      return (
        <div className="rounded-2xl border border-border bg-surface-light p-5">
          <div className="overflow-hidden rounded-xl border border-border bg-surface-white shadow-sm">
            <div className="flex items-center justify-between border-b border-border bg-surface-light px-4 py-2 text-[11px] text-ink-muted">
              <span className="font-mono">yourbrand.com</span>
              <span className="rounded-xs bg-tint-indigo px-2 py-0.5 font-mono text-[10px] text-brand-primary">
                Mobile-First Storefront
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 border-b border-border/60 px-4 py-2.5">
              {["Search Catalogue", "Filters", "Wishlist", "Smooth Checkout"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-sm border border-border bg-surface-light px-2 py-0.5 text-[11px] text-ink-primary"
                  >
                    {chip}
                  </span>
                )
              )}
            </div>
            <div className="grid grid-cols-3 gap-3 p-4">
              {[
                { label: "Best Sellers", color: "#c9a581" },
                { label: "Paired Kits", color: "#9cb39c" },
                { label: "Curated Edits", color: "#d59685" },
              ].map((card) => (
                <div
                  key={card.label}
                  className="flex flex-col items-center rounded-lg border border-border/70 bg-surface-light/70 p-3 text-center"
                >
                  <ProductBottleSvg accent={card.color} />
                  <span className="mt-2 text-xs font-medium text-ink-primary">
                    {card.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <VisualCaption />
        </div>
      );

    case "mobile-app":
      return (
        <div className="rounded-2xl border border-border bg-surface-light p-5">
          <div className="relative mx-auto flex max-w-sm flex-col items-center py-2">
            <div className="w-52 rounded-3xl border-[5px] border-brand-primary bg-surface-white p-3.5 shadow-lg">
              <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-brand-primary" />
              <div className="flex items-center justify-between text-[10px] font-bold text-ink-primary">
                <span>YOUR BRAND</span>
                <span className="text-brand-secondary">iOS &amp; Android</span>
              </div>
              <div className="mt-2.5 rounded-lg bg-[#f6efe6] p-3 text-center">
                <div className="flex justify-center">
                  <ProductBottleSvg accent="#c9a581" />
                </div>
                <p className="mt-1 font-display text-xs font-semibold text-ink-primary">
                  Tap to Reorder
                </p>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-1.5 text-[10px]">
                <div className="rounded bg-surface-light p-1.5 text-center font-medium text-ink-primary">
                  Wishlist
                </div>
                <div className="rounded bg-surface-light p-1.5 text-center font-medium text-ink-primary">
                  Track Order
                </div>
              </div>
            </div>
            <div className="mt-4 grid w-full grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="rounded-lg border border-brand-secondary/30 bg-surface-white p-3 shadow-xs">
                <p className="text-xs font-semibold text-brand-primary">
                  New Collection Alert
                </p>
                <p className="mt-0.5 text-[11px] text-ink-muted">
                  Early access to seasonal arrivals inside the app.
                </p>
              </div>
              <div className="rounded-lg border border-brand-primary/20 bg-surface-white p-3 shadow-xs">
                <p className="text-xs font-semibold text-brand-primary">
                  Back in Stock
                </p>
                <p className="mt-0.5 text-[11px] text-ink-muted">
                  Your saved wishlist item is ready to order.
                </p>
              </div>
            </div>
          </div>
          <VisualCaption />
        </div>
      );

    case "shopify-dashboard":
      return (
        <div className="rounded-2xl border border-border bg-surface-light p-5">
          <div className="overflow-hidden rounded-xl border border-border bg-surface-white shadow-sm">
            <div className="border-b border-border bg-brand-primary px-4 py-2.5 font-mono text-xs font-medium text-white">
              Shopify Central Backend · Single Store Admin
            </div>
            <div className="grid grid-cols-12">
              <div className="col-span-4 border-r border-border bg-surface-light p-3 text-[11px] leading-6 text-ink-muted">
                <div className="font-semibold text-brand-primary">Overview</div>
                <div>Orders</div>
                <div>Products</div>
                <div>Inventory</div>
                <div>Customers</div>
                <div>Discounts</div>
              </div>
              <div className="col-span-8 grid grid-cols-2 gap-2.5 p-3.5">
                {[
                  { k: "01", title: "Catalogue", desc: "Unified SKUs & collections" },
                  { k: "02", title: "Inventory", desc: "Synced live stock counts" },
                  { k: "03", title: "Orders", desc: "Payments & fulfilment" },
                  { k: "04", title: "Customers", desc: "Unified buyer profiles" },
                ].map((tile) => (
                  <div
                    key={tile.k}
                    className="rounded-md border border-border bg-surface-light/60 p-2.5"
                  >
                    <span className="font-mono text-[10px] font-bold text-brand-secondary-accessible">
                      {tile.k}
                    </span>
                    <div className="text-xs font-semibold text-ink-primary">
                      {tile.title}
                    </div>
                    <div className="text-[11px] text-ink-muted">{tile.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-center gap-2 text-xs font-medium text-ink-primary">
            <span className="rounded border border-border bg-surface-white px-3 py-1.5">
              Website Storefront
            </span>
            <span aria-hidden="true" className="h-0.5 flex-1 bg-border" />
            <span className="rounded bg-brand-primary px-3 py-1.5 font-semibold text-white">
              Shopify Admin
            </span>
            <span aria-hidden="true" className="h-0.5 flex-1 bg-border" />
            <span className="rounded border border-border bg-surface-white px-3 py-1.5">
              Mobile App
            </span>
          </div>
          <VisualCaption />
        </div>
      );

    case "ai-catalogue":
      return (
        <div className="rounded-2xl border border-border bg-surface-light p-5">
          <div className="grid grid-cols-3 gap-3">
            {[
              { tag: "Studio Shot", bg: "bg-[#efe3d5]", tone: "#c9a581" },
              { tag: "Lifestyle View", bg: "bg-[#dce6d5]", tone: "#9cb39c" },
              { tag: "Campaign Banner", bg: "bg-[#f4d7cb]", tone: "#d59685" },
            ].map((panel) => (
              <div
                key={panel.tag}
                className={`flex h-48 flex-col items-center justify-between rounded-xl border border-border/70 p-3 text-center ${panel.bg}`}
              >
                <span className="rounded bg-surface-white/90 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase text-brand-primary">
                  Managed Content
                </span>
                <ProductBottleSvg accent={panel.tone} />
                <span className="text-xs font-semibold text-ink-primary">
                  {panel.tag}
                </span>
              </div>
            ))}
          </div>
          <VisualCaption text="Illustrative catalogue creative styles · accuracy reviewed per product" />
        </div>
      );

    case "ugc-videos":
      return (
        <div className="rounded-2xl border border-border bg-surface-light p-5">
          <div className="grid grid-cols-3 gap-3">
            {[
              {
                format: "In-Use Demo",
                frames: "Frame 1: Texture · Frame 2: Application",
                bg: "bg-[#efe3d5]",
                tone: "#c9a581",
              },
              {
                format: "Unboxing Story",
                frames: "Frame 1: Package · Frame 2: First Look",
                bg: "bg-[#dce6d5]",
                tone: "#9cb39c",
              },
              {
                format: "3-Sec Reveal",
                frames: "Frame 1: Hook · Frame 2: Hero Benefit",
                bg: "bg-[#f4d7cb]",
                tone: "#d59685",
              },
            ].map((card) => (
              <div
                key={card.format}
                className={`flex aspect-[9/14] flex-col items-center justify-between rounded-xl border border-border/80 p-3 text-center ${card.bg}`}
              >
                <span className="rounded bg-brand-primary px-2 py-0.5 font-mono text-[9px] uppercase text-white">
                  Storyboard
                </span>
                <ProductBottleSvg accent={card.tone} />
                <div>
                  <div className="text-xs font-semibold text-ink-primary">
                    {card.format}
                  </div>
                  <p className="mt-0.5 text-[10px] leading-tight text-slate-700">
                    {card.frames}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <VisualCaption text="Illustrative vertical Reels & Shorts storyboards · not customer testimonials" />
        </div>
      );

    case "whatsapp-automation":
      return (
        <div className="rounded-2xl border border-border bg-surface-light p-5">
          <div className="mx-auto max-w-sm overflow-hidden rounded-xl border border-border bg-surface-white shadow-sm">
            <div className="bg-[#156248] px-4 py-3 text-white">
              <div className="text-xs font-semibold">Your Brand · WhatsApp</div>
              <div className="text-[10px] text-emerald-100">
                WhatsApp Business workflow via AiSensy
              </div>
            </div>
            <div className="space-y-3 bg-[#e9efe7] p-4 text-xs">
              <div className="text-center font-mono text-[9px] tracking-wider uppercase text-slate-600">
                Abandoned Cart Reminder
              </div>
              <div className="rounded-lg rounded-tl-none bg-surface-white p-3 shadow-xs">
                <p className="text-ink-primary">
                  Hi there — items in your bag are waiting whenever you are
                  ready to finish checkout.
                </p>
                <p className="mt-2 border-t border-border pt-1.5 font-semibold text-[#156248]">
                  Return to Cart →
                </p>
              </div>
              <div className="text-center font-mono text-[9px] tracking-wider uppercase text-slate-600">
                COD Confirmation → Prepaid Option
              </div>
              <div className="rounded-lg rounded-tl-none bg-surface-white p-3 shadow-xs">
                <p className="text-ink-primary">
                  Confirm your Cash on Delivery order or switch to secure
                  online payment before dispatch.
                </p>
                <p className="mt-2 border-t border-border pt-1.5 font-semibold text-[#156248]">
                  Confirm Order / Pay Online →
                </p>
              </div>
            </div>
          </div>
          <VisualCaption text="Illustrative opt-in message templates · subject to customer consent" />
        </div>
      );

    case "ads-readiness":
      return (
        <div className="rounded-2xl border border-border bg-surface-light p-5">
          <div className="flex flex-col items-center gap-3">
            <div className="grid w-full grid-cols-2 gap-3">
              <div className="rounded-lg border border-border bg-surface-white p-3.5 text-center shadow-xs">
                <div className="font-mono text-[10px] uppercase text-brand-secondary-accessible">
                  Meta Ecosystem
                </div>
                <div className="mt-1 text-sm font-semibold text-ink-primary">
                  Pixel &amp; Conversions API
                </div>
              </div>
              <div className="rounded-lg border border-border bg-surface-white p-3.5 text-center shadow-xs">
                <div className="font-mono text-[10px] uppercase text-brand-secondary-accessible">
                  Google Ecosystem
                </div>
                <div className="mt-1 text-sm font-semibold text-ink-primary">
                  GA4, Ads &amp; Merchant Center
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="h-5 w-0.5 bg-border-control" />
            <div className="w-full rounded-lg border border-border bg-surface-white p-3.5 text-center shadow-xs">
              <div className="text-sm font-semibold text-ink-primary">
                Synced Website &amp; App Shopping Events
              </div>
              <p className="mt-1 text-xs text-ink-muted">
                View Product · Add to Cart · Initiate Checkout · Purchase
              </p>
            </div>
            <div aria-hidden="true" className="h-5 w-0.5 bg-border-control" />
            <div className="w-full rounded-lg bg-brand-primary p-3.5 text-center text-white shadow-xs">
              <div className="text-sm font-semibold">
                Dynamic Retargeting &amp; Audience Readiness
              </div>
            </div>
          </div>
          <VisualCaption />
        </div>
      );

    case "seo-discovery":
      return (
        <div className="rounded-2xl border border-border bg-surface-light p-5">
          <div className="space-y-3">
            {[
              {
                channel: "Search Engines (SEO)",
                title: "Clean Product, Collection & Structured Data",
                detail:
                  "Readable URLs, merchant-ready schemas and Search Console hygiene.",
              },
              {
                channel: "AI Search & Answers (AEO / GEO)",
                title: "Clear Product Context & Answer Blocks",
                detail:
                  "Structured, factual product details ready for AI discovery tools.",
              },
              {
                channel: "App Stores (Google Play & Apple App Store)",
                title: "Aligned Storefront App Listings",
                detail:
                  "Consistent titles, visuals and keyword-clear app descriptions.",
              },
            ].map((item) => (
              <div
                key={item.channel}
                className="rounded-lg border border-border bg-surface-white p-4 shadow-xs"
              >
                <div className="font-mono text-[10px] font-semibold tracking-wider uppercase text-brand-secondary-accessible">
                  {item.channel}
                </div>
                <div className="mt-1 text-sm font-semibold text-ink-primary">
                  {item.title}
                </div>
                <p className="mt-0.5 text-xs text-ink-muted">{item.detail}</p>
              </div>
            ))}
          </div>
          <VisualCaption />
        </div>
      );

    case "retention":
      return (
        <div className="rounded-2xl border border-border bg-surface-light p-5">
          <div className="rounded-xl border border-border bg-surface-white p-5 shadow-xs">
            <div className="mx-auto mb-4 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-brand-primary text-center text-white">
              <span className="font-mono text-[9px] uppercase text-brand-secondary-bright">
                Customer
              </span>
              <span className="text-xs leading-tight font-bold">
                Repeat
                <br />
                Orders
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {[
                "New Arrival Alerts",
                "Restock Notifications",
                "Bundles & Upsells",
                "App-Exclusive Offers",
                "Reorder Reminders",
                "Win-Back Flows",
              ].map((node) => (
                <div
                  key={node}
                  className="rounded-md border border-border bg-surface-light px-3 py-2 text-center text-xs font-medium text-ink-primary"
                >
                  {node}
                </div>
              ))}
            </div>
          </div>
          <VisualCaption />
        </div>
      );
  }
}
