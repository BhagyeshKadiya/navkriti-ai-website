export type CommerceVisualId =
  | "website"
  | "mobile-app"
  | "shopify-dashboard"
  | "ai-catalogue"
  | "ugc-videos"
  | "whatsapp-automation"
  | "ads-readiness"
  | "seo-discovery"
  | "retention";

export interface CommerceServiceSection {
  id: string;
  stepNumber: string;
  serviceName: string;
  managedLabel?: string;
  headline: string;
  description: string;
  deliverables: readonly string[];
  extraNote?: string;
  businessBenefit: string;
  visualId: CommerceVisualId;
}

export const COMMERCE360_HERO = {
  eyebrow: "NAVKRITI AI | COMMERCE 360",
  headlineLines: ["Your Brand.", "Your Store.", "Your Growth."],
  description:
    "A connected commerce experience built around your brand, customers and business.",
  supportingLine:
    "Premium e-commerce websites, branded mobile applications, AI-powered product content and customer retention solutions.",
  primaryCta: "Discuss Your Brand",
  secondaryCta: "Explore Our Solutions",
} as const;

export const COMMERCE360_SERVICE_SECTIONS: readonly CommerceServiceSection[] = [
  {
    id: "premium-ecommerce-website",
    stepNumber: "01",
    serviceName: "Premium E-Commerce Website",
    headline: "Turn Browsing Into a Better Shopping Experience.",
    description:
      "A custom online storefront designed around your brand identity, products and customers.",
    deliverables: [
      "Customized brand-specific website design",
      "Mobile-first shopping experience",
      "Product and collection pages",
      "Product search and filtering",
      "Wishlist and customer accounts",
      "Shopping cart",
      "Smooth checkout experience",
      "Payment and shipping integrations",
      "Product recommendations",
      "Complementary product suggestions",
    ],
    businessBenefit:
      "Help customers discover products, shop with confidence and complete purchases more easily.",
    visualId: "website",
  },
  {
    id: "branded-mobile-app",
    stepNumber: "02",
    serviceName: "Your Own Branded Mobile App",
    headline: "Stay Close to Your Customers.",
    description:
      "Your own Android and iOS shopping application designed around your brand.",
    deliverables: [
      "Branded mobile shopping experience",
      "Product browsing",
      "Customer accounts",
      "Wishlist",
      "Order history",
      "Order tracking",
      "Push notifications",
      "New arrival alerts",
      "Exclusive offers",
      "Restock notifications",
      "Personalized recommendations",
      "Convenient repeat purchases",
    ],
    businessBenefit:
      "Build direct relationships with your customers and encourage repeat orders.",
    visualId: "mobile-app",
  },
  {
    id: "central-business-dashboard",
    stepNumber: "03",
    serviceName: "One Central Business Dashboard",
    headline: "Two Storefronts. One Dashboard.",
    description:
      "Manage your e-commerce website and mobile application through one connected Shopify backend.",
    deliverables: [
      "Product catalogue management",
      "Inventory management",
      "Order management",
      "Customer management",
      "Discount management",
      "Collections and pricing",
      "Payment management",
      "Shipping and fulfilment management",
      "Standard business reports",
    ],
    businessBenefit:
      "Reduce duplicate work and simplify everyday store management.",
    visualId: "shopify-dashboard",
  },
  {
    id: "ai-product-catalogue",
    stepNumber: "04",
    serviceName: "AI-Powered Product Catalogue",
    managedLabel: "MANAGED BY NAVKRITI AI",
    headline: "Present Your Products at Their Best.",
    description:
      "Premium, brand-aligned product content created and managed by Navkriti AI.",
    deliverables: [
      "AI-assisted product photography",
      "Studio product imagery",
      "Lifestyle product imagery",
      "Product application visuals",
      "Seasonal campaign creatives",
      "Website banners",
      "Social media creatives",
      "Advertising creatives",
      "AI-assisted product descriptions",
    ],
    extraNote:
      "Product visuals are reviewed to represent the original product accurately.",
    businessBenefit:
      "Create consistent, professional product visuals and reduce reliance on frequent traditional photoshoots.",
    visualId: "ai-catalogue",
  },
  {
    id: "ai-product-ugc-videos",
    stepNumber: "05",
    serviceName: "AI-Powered Product & UGC-Style Videos",
    managedLabel: "MANAGED BY NAVKRITI AI",
    headline: "Show the Product. Tell the Story.",
    description:
      "Short-form product videos and UGC-style marketing content created and managed by Navkriti AI, prepared for Instagram Reels, Facebook Reels, YouTube Shorts, Meta advertising and other digital marketing campaigns.",
    deliverables: [
      "Before & After",
      "In-Use / Product Demonstration",
      "Unboxing Experience",
      "Pack With Me",
      "Get Ready With Me",
      "Three-Second Quick Reveal",
      "Product Benefits",
      "Lifestyle Videos",
      "New Product Launches",
      "UGC-Style Promotional Videos",
    ],
    extraNote:
      "Illustrative creative storyboard formats created specifically around your approved product details — never presented as genuine customer testimonials or misleading before-and-after claims.",
    businessBenefit:
      "Communicate product value visually and support engaging organic and paid marketing campaigns.",
    visualId: "ugc-videos",
  },
  {
    id: "whatsapp-sales-automation",
    stepNumber: "06",
    serviceName: "WhatsApp Sales Automation",
    headline: "Reconnect at the Right Moment.",
    description:
      "Customer communication and sales recovery workflows powered by WhatsApp Business integration through AiSensy, where supported.",
    deliverables: [
      "Abandoned cart reminders",
      "COD order confirmation",
      "COD-to-prepaid conversion workflows",
      "Payment reminders",
      "Order confirmation",
      "Delivery updates",
      "New arrival campaigns",
      "Promotional messages",
      "Customer reactivation",
      "Relevant product recommendations",
    ],
    extraNote:
      "All messaging workflows operate in line with applicable customer consent and approved platform message templates.",
    businessBenefit:
      "Help recover missed purchase opportunities, encourage prepaid orders and automate customer communication.",
    visualId: "whatsapp-automation",
  },
  {
    id: "ads-readiness",
    stepNumber: "07",
    serviceName: "Meta & Google Advertising Readiness",
    headline: "Make Your Marketing Easier to Measure.",
    description:
      "Prepare your e-commerce ecosystem with the tracking infrastructure required for measurable digital advertising.",
    deliverables: [
      "Meta Pixel setup",
      "Meta Conversions API where supported",
      "Google Analytics 4",
      "Google Ads conversion tracking",
      "Google Merchant Center readiness",
      "Product catalogue synchronization",
      "Website event tracking",
      "Mobile app event tracking",
      "Shopping event measurement",
      "Remarketing audience setup",
      "Dynamic product retargeting readiness",
    ],
    extraNote:
      "Establishes clean measurement and catalogue readiness cleanly distinct from ongoing ad spend management.",
    businessBenefit:
      "Support more relevant targeting, customer retargeting and advertising measurement.",
    visualId: "ads-readiness",
  },
  {
    id: "seo-aeo-geo-aso",
    stepNumber: "08",
    serviceName: "SEO, AEO, GEO & App Store Optimization",
    headline: "Be Easier to Discover.",
    description:
      "Prepare your brand for discovery across search engines, AI-powered search platforms and mobile app stores.",
    deliverables: [
      "Search Engine Optimization",
      "Answer Engine Optimization",
      "Generative Engine Optimization",
      "Product page optimization",
      "Collection page optimization",
      "Product structured data",
      "Google Search Console readiness",
      "AI-search-friendly content",
      "Google Play Store optimization",
      "Apple App Store optimization",
    ],
    extraNote:
      "Focused on clean organic discoverability without unrealistic ranking guarantees.",
    businessBenefit:
      "Create more opportunities for customers to discover your brand organically.",
    visualId: "seo-discovery",
  },
  {
    id: "customer-retention",
    stepNumber: "09",
    serviceName: "Customer Retention & Repeat Sales",
    headline: "Give Customers a Reason to Return.",
    description:
      "Connected shopping and messaging experiences designed to encourage repeat business.",
    deliverables: [
      "New arrival notifications",
      "Personalized offers",
      "Back-in-stock notifications",
      "Upselling",
      "Cross-selling",
      "Product bundles",
      "Frequently bought together recommendations",
      "Repeat purchase reminders",
      "Customer win-back campaigns",
      "Exclusive mobile application offers",
      "Loyalty integrations where agreed",
      "Referral integrations where agreed",
    ],
    businessBenefit:
      "Encourage higher order values, repeat purchases and customer loyalty.",
    visualId: "retention",
  },
];

export const COMMERCE360_GROWTH_STAGES = [
  {
    number: "01",
    stage: "ATTRACT",
    items: [
      "SEO",
      "AEO",
      "GEO",
      "AI catalogue",
      "Product videos",
      "Advertising readiness",
    ],
  },
  {
    number: "02",
    stage: "CONVERT",
    items: [
      "Premium website",
      "Branded shopping application",
      "Product discovery",
      "Smooth shopping experience",
    ],
  },
  {
    number: "03",
    stage: "RECOVER",
    items: [
      "WhatsApp abandoned cart reminders",
      "Retargeting",
      "COD-to-prepaid workflows",
    ],
  },
  {
    number: "04",
    stage: "RETAIN",
    items: [
      "Push notifications",
      "Personalized offers",
      "Upselling",
      "Cross-selling",
      "Repeat purchase reminders",
    ],
  },
] as const;

export const COMMERCE360_FINAL_CTA = {
  eyebrow: "LET'S BUILD YOUR COMMERCE EXPERIENCE",
  headline: "Your Next Chapter of Commerce.",
  description:
    "Navkriti AI brings together branded commerce, managed content, marketing automation and customer engagement to support your business growth.",
  ctaLabel: "Tell Us About Your Brand",
  notes: [
    "Final deliverables and integrations depend on agreed project scope and platform eligibility.",
    "AI content is reviewed to represent products accurately. Results, sales growth and search rankings are not guaranteed.",
  ],
} as const;
