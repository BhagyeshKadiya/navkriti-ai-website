"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export interface CaseStudyItem {
  id: string;
  category: "ai" | "healthcare" | "commerce";
  sector: string;
  metric: string;
  title: string;
  summary: string;
  stack: string[];
  href: string;
}

const CATEGORIES = [
  { value: "all", label: "All Case Studies" },
  { value: "ai", label: "AI & Automation" },
  { value: "healthcare", label: "Healthcare Clinics" },
  { value: "commerce", label: "Stone, Retail & Ops" },
] as const;

export function WorkCaseStudiesTabs({
  studies,
}: {
  studies: CaseStudyItem[];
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
                <Card key={study.id} interactive className="h-full">
                  <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="default">{study.sector}</Badge>
                      <Badge variant="orange">{study.metric}</Badge>
                    </div>
                    <CardTitle className="mt-4">{study.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4 pt-3">
                    <CardDescription>{study.summary}</CardDescription>
                    <ul className="flex flex-wrap gap-2">
                      {study.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-sm border border-border bg-surface-light px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Link
                      href={study.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:underline"
                    >
                      <span>Explore related architecture</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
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
