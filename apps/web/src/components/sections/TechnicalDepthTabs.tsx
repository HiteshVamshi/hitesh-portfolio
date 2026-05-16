"use client";

import { useState } from "react";
import { technicalDepth } from "@/data/experience";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TechnicalDepthTabs() {
  const [active, setActive] = useState<string>(technicalDepth[0].id);
  const activeTab = technicalDepth.find((tab) => tab.id === active) ?? technicalDepth[0];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
      <SectionHeading
        eyebrow="Technical Depth"
        title="Depth available on click."
        description="Tabs keep the homepage recruiter-friendly while still exposing the engineering detail hiring managers look for."
      />
      <div className="mt-10 grid gap-5 lg:grid-cols-[300px_1fr]">
        <div className="flex gap-2 overflow-x-auto lg:grid lg:overflow-visible">
          {technicalDepth.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`focus-ring shrink-0 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition lg:w-full ${
                active === tab.id ? "border-accent bg-accent text-slate-950" : "bg-surface text-muted hover:text-text"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <Card>
          <h3 className="font-display text-3xl font-semibold text-text">{activeTab.label}</h3>
          <div className="mt-6 grid gap-4">
            {activeTab.bullets.map((bullet) => (
              <p key={bullet} className="rounded-xl bg-surface2 p-4 leading-7 text-muted">
                {bullet}
              </p>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
