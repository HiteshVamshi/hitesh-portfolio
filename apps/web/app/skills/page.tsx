import type { Metadata } from "next";
import { SkillProjectMap } from "@/components/sections/SkillProjectMap";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills, skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Interactive skill-to-project map for Hitesh Vamshi across PySpark, knowledge tracing, recommendations, search, LLM/RAG, FastAPI, MongoDB, and analytics."
};

export default function SkillsPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="Capabilities organized by proof."
          description="Every skill links to one or more portfolio projects, so hiring teams can quickly verify experience."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category) => (
            <Card key={category}>
              <h2 className="font-display text-xl font-semibold text-text">{category}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <Badge key={skill.id} tone={skill.level === "Strong" ? "green" : "violet"}>
                      {skill.name}
                    </Badge>
                  ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
      <SkillProjectMap />
    </>
  );
}
