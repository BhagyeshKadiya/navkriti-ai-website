"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export interface IllustrativeScenarioItem {
  id: string;
  category: "commercial" | "healthcare" | "property-enterprise";
  sector: string;
  scenarioLabel: string;
  title: string;
  challenge: string;
  illustrativeSolution: string;
  exampleWorkflow: string;
  capabilitiesUsed: string[];
  href: string;
}

const CATEGORIES = [
  { value: "all", label: "All Illustrative Scenarios" },
  { value: "commercial", label: "Stone, Retail & Salons" },
  { value: "healthcare", label: "Clinics & Healthcare" },
  { value: "property-enterprise", label: "Real Estate & Enterprises" },
] as const;

export function WorkCaseStudiesTabs({
  studies,
}: {
  studies: IllustrativeScenarioItem[];
}) {
  return (
    <Tabs defaultValue="all" className="w-full">
      <TabsList className="mb-8 flex h-auto flex-wrap justify-start gap-2 rounded-sm border border-border bg-surface-light p-1.5">
        {CATEGORIES.map((cat) => (
          <TabsTrigger
            key={cat.value}
            value={cat.value}
            className="rounded-sm px-4 py-2 text-xs font-medium data-[active]:bg-brand-primary data-[active]:text-white"
          >
            {cat.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {CATEGORIES.map((cat) => {
        const filtered =
          cat.value === "all"
            ? studies
            : studies.filter((s) => s.category === cat.value);

        return (
          <TabsContent key={cat.value} value={cat.value} className="mt-0">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {filtered.map((study) => (
                <Card key={study.id} interactive className="card-elevate h-full">
                  <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="default">{study.sector}</Badge>
                      <Badge variant="orange">{study.scenarioLabel}</Badge>
                    </div>
                    <CardTitle className="mt-4">{study.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4 pt-3 text-sm leading-6 text-slate-600">
                    <div>
                      <strong className="text-ink-primary">
                        Business Challenge:{" "}
                      </strong>
                      {study.challenge}
                    </div>
                    <div>
                      <strong className="text-ink-primary">
                        Illustrative Solution:{" "}
                      </strong>
                      {study.illustrativeSolution}
                    </div>
                    <div className="rounded-md border border-border bg-surface-light p-3.5 text-xs leading-5">
                      <strong className="text-ink-primary">
                        Example Workflow:{" "}
                      </strong>
                      {study.exampleWorkflow}
                    </div>
                    <ul className="flex flex-wrap gap-2 pt-1">
                      {study.capabilitiesUsed.map((cap) => (
                        <li
                          key={cap}
                          className="rounded-sm border border-border bg-surface-white px-2.5 py-1 text-xs text-ink-muted"
                        >
                          {cap}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={study.href}
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
                    >
                      <span>Explore {study.sector} solutions</span>
                      <ArrowRight
                        className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href="/contact"
                      className="text-xs font-medium text-brand-secondary hover:underline"
                    >
                      Discuss a similar requirement
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
