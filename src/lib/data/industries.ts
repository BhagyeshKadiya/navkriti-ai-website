import type { SolutionPageData } from "@/components/shared/SolutionPageTemplate";
import { COMMERCE_INDUSTRY_PAGES } from "@/lib/data/industries-commerce";
import { HEALTHCARE_INDUSTRY_PAGES } from "@/lib/data/industries-healthcare";

export const INDUSTRIES_PAGES: Record<string, SolutionPageData> = {
  ...HEALTHCARE_INDUSTRY_PAGES,
  ...COMMERCE_INDUSTRY_PAGES,
};
