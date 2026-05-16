"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories, skills } from "@/data/skills";
import { experience } from "@/data/experience";
import { getProjectsForSkill } from "@/lib/project-utils";

export function SkillProjectMap() {
  const [selectedSkillId, setSelectedSkillId] = useState<string>("pyspark");
  const selectedSkill = skills.find((skill) => skill.id === selectedSkillId) ?? skills[0];
  const relatedProjects = useMemo(() => getProjectsForSkill(selectedSkill.id), [selectedSkill.id]);
  const relatedExperience = experience
    .flatMap((item) => item.highlights.map((highlight) => ({ highlight, skills: item.skills })))
    .filter((item) => item.skills.some((skill) => selectedSkill.name.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(selectedSkill.name.toLowerCase().split(" ")[0])))
    .slice(0, 2);

  return (
    <section id="skill-map" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
      <SectionHeading
        eyebrow="Skill to Project Map"
        title="Click a skill. See the proof immediately."
        description="Recruiters can scan by capability and jump directly to the projects proving it."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-[360px_1fr]">
        <Card>
          <div className="grid gap-5">
            {skillCategories.map((category) => (
              <div key={category}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{category}</p>
                <div className="flex flex-wrap gap-2">
                  {skills
                    .filter((skill) => skill.category === category)
                    .map((skill) => (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => setSelectedSkillId(skill.id)}
                        className={`focus-ring rounded-full border px-3 py-1.5 text-left text-xs font-medium transition ${
                          selectedSkillId === skill.id
                            ? "border-accent bg-accent text-slate-950"
                            : "bg-surface2 text-muted hover:border-accent/50 hover:text-text"
                        }`}
                      >
                        {skill.name}
                      </button>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
        <div>
          <Card>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">{selectedSkill.category}</Badge>
              <Badge tone={selectedSkill.level === "Strong" ? "green" : selectedSkill.level === "Working" ? "violet" : "warning"}>
                {selectedSkill.level}
              </Badge>
            </div>
            <h3 className="mt-4 font-display text-3xl font-semibold text-text">{selectedSkill.name}</h3>
            <p className="mt-3 leading-7 text-muted">{selectedSkill.proof}</p>
            {relatedExperience.length > 0 ? (
              <div className="mt-5 grid gap-2">
                {relatedExperience.map((item) => (
                  <p key={item.highlight} className="rounded-xl bg-surface2 p-3 text-sm leading-6 text-muted">
                    {item.highlight}
                  </p>
                ))}
              </div>
            ) : null}
            <Button asChild variant="secondary" className="mt-5">
              <Link href={`/projects?skill=${selectedSkill.id}`}>
                View all projects using {selectedSkill.name}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </Card>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {relatedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} variant="mini" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
