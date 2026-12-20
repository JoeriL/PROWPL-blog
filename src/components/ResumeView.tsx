"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Header } from "./Header";
import { Printer, Briefcase, Layers } from "lucide-react";
import { InternshipStats } from "@/lib/types";
import { InternshipGoal } from "@/db/schema";
import { CvPrivateFields } from "@/lib/cv-private";
import { PortfolioCv } from "./cv/PortfolioCv";
import { FusionCv } from "./cv/FusionCv";

type CvTab = "portfolio" | "fusion";

const VALID_TABS: CvTab[] = ["portfolio", "fusion"];

const TAB_ITEMS: { id: CvTab; label: string; shortLabel: string; icon: typeof Briefcase }[] = [
  { id: "portfolio", label: "Stage CV", shortLabel: "Stage", icon: Briefcase },
  { id: "fusion", label: "Gecombineerd CV", shortLabel: "Fusion", icon: Layers },
];

interface ResumeViewProps {
  stats: InternshipStats;
  goals: InternshipGoal[];
  privateFields: CvPrivateFields;
}

export function ResumeView({ stats, goals, privateFields }: ResumeViewProps) {
  const searchParams = useSearchParams();

  const resolveTabFromParam = (value: string | null): CvTab =>
    value && VALID_TABS.includes(value as CvTab) ? (value as CvTab) : "portfolio";

  const [activeTab, setActiveTab] = useState<CvTab>(() =>
    resolveTabFromParam(searchParams.get("tab"))
  );

  useEffect(() => {
    const paramTab = resolveTabFromParam(searchParams.get("tab"));
    setActiveTab(paramTab);
  }, [searchParams]);

  const handleSelectTab = (tab: CvTab) => {
    setActiveTab(tab);
    const url = new URL(window.location.href);
    if (tab === "portfolio") {
      url.searchParams.delete("tab");
    } else {
      url.searchParams.set("tab", tab);
    }
    window.history.replaceState(null, "", url.pathname + url.search);
  };

  const handlePrint = () => {
    window.print();
  };

  const activeIndex = TAB_ITEMS.findIndex((item) => item.id === activeTab);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-emerald-500/20 selection:text-emerald-500">
      <Header />

      {/* Action Toolbar with 2-button segmented slider (Hidden during Print) */}
      <div className="border-b border-border/40 bg-muted/40 backdrop-blur-md py-3 px-4 sm:px-8 print:hidden sticky top-[69px] z-30 shadow-xs">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* 2-button segmented slider */}
          <div
            role="tablist"
            aria-label="Kies CV versie"
            className="relative grid grid-cols-2 w-full sm:w-auto sm:min-w-[290px] p-1 rounded-xl bg-background/70 border border-border/70 shadow-inner"
          >
            {/* Sliding highlight pill */}
            <div
              aria-hidden="true"
              className={`absolute top-1 bottom-1 left-1 w-[calc((100%-0.5rem)/2)] rounded-lg shadow-sm transition-transform duration-200 ease-out ${
                activeTab === "portfolio" ? "bg-emerald-600" : "bg-[#0284c7]"
              }`}
              style={{ transform: `translateX(${activeIndex * 100}%)` }}
            />

            {TAB_ITEMS.map(({ id, label, shortLabel, icon: Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleSelectTab(id)}
                  className={`relative z-10 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "text-white"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">{label}</span>
                  <span className="sm:hidden">{shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Print / PDF Button */}
          <button
            type="button"
            onClick={handlePrint}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white shadow-sm transition-all cursor-pointer w-full sm:w-auto justify-center ${
              activeTab === "fusion"
                ? "bg-[#0284c7] hover:bg-sky-500 shadow-sky-600/25"
                : "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/25"
            }`}
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Afdrukken / Download als PDF</span>
          </button>
        </div>
      </div>

      {/* Main CV Container */}
      <main className="mx-auto w-full max-w-4xl px-4 sm:px-8 py-6 sm:py-10 flex-1 print:max-w-none print:p-0">
        {activeTab === "portfolio" ? (
          <PortfolioCv stats={stats} goals={goals} />
        ) : (
          <FusionCv privateFields={privateFields} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-6 text-center text-xs text-muted-foreground bg-card/40 print:hidden mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© 2026 Joeri L. • Aertssen NV Stage Portfolio & CV</p>
          <div className="flex items-center gap-3">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span>•</span>
            <Link href="/blog" className="hover:text-foreground transition-colors">
              Stage Logboek
            </Link>
            <span>•</span>
            <Link href="/cv" className="hover:text-foreground transition-colors">
              Mijn CV
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
