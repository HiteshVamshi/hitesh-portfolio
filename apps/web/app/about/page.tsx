import type { Metadata } from "next";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Hitesh Vamshi, IIT Guwahati CSE alumnus and Data Scientist / AI-ML Engineer focused on EdTech AI systems."
};

export default function AboutPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="A data scientist who thinks in learning systems."
          description={profile.summary}
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <Card>
            <h2 className="font-display text-2xl font-semibold text-text">Working Style</h2>
            <div className="mt-5 grid gap-4 text-sm leading-7 text-muted">
              <p>
                Hitesh is strongest where data engineering, applied ML, backend services, and product questions meet.
                He has worked with learner signals, content metadata, search, recommendations, dashboards, and modern
                LLM/RAG patterns in education contexts.
              </p>
              <p>
                The portfolio emphasizes production-shaped work: scalable feature pipelines, clear evaluation plans,
                system boundaries, data contracts, and case studies that hiring teams can discuss in interviews.
              </p>
            </div>
          </Card>
          <Card>
            <h2 className="font-display text-2xl font-semibold text-text">Role Targets</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {profile.targetRoles.map((role) => (
                <Badge key={role} tone="accent">
                  {role}
                </Badge>
              ))}
            </div>
          </Card>
        </div>
      </div>
      <ExperienceTimeline />
    </>
  );
}
