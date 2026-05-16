import type { Metadata } from "next";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Portfolio case studies for Hitesh Vamshi across PySpark, EdTech AI, search, recommendations, knowledge tracing, LLM/RAG, FastAPI, and product analytics."
};

export default function ProjectsPage({ searchParams }: { searchParams?: { skill?: string } }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Projects"
        title="Case studies mapped to hiring signals."
        description="Search, filter, and sort by skill, stack, status, role relevance, and technical depth."
      />
      <div className="mt-10">
        <ProjectExplorer initialSkill={searchParams?.skill} />
      </div>
    </div>
  );
}
