"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { projects, type Project } from "@/data/projects";
import { skillCategories, skills } from "@/data/skills";

type SortMode = "featured" | "role" | "depth";

function matchesProject(project: Project, query: string, selectedSkill: string | null, selectedStatus: string | null) {
  const haystack = [
    project.title,
    project.subtitle,
    project.category,
    project.problem,
    project.solution,
    ...project.stack,
    ...project.skills,
    ...project.metrics
  ]
    .join(" ")
    .toLowerCase();

  return (
    haystack.includes(query.toLowerCase()) &&
    (!selectedSkill || project.skills.includes(selectedSkill)) &&
    (!selectedStatus || project.status === selectedStatus)
  );
}

export function ProjectExplorer({ initialSkill }: { initialSkill?: string }) {
  const [query, setQuery] = useState("");
  const [selectedSkill, setSelectedSkill] = useState<string | null>(initialSkill ?? null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>("featured");

  const visibleProjects = useMemo(() => {
    return projects
      .filter((project) => matchesProject(project, query, selectedSkill, selectedStatus))
      .filter((project) => (featuredOnly ? project.featured : true))
      .sort((a, b) => {
        if (sortMode === "role") return b.roleRelevance - a.roleRelevance;
        if (sortMode === "depth") return b.technicalDepth - a.technicalDepth;
        return Number(b.featured) - Number(a.featured) || a.priority - b.priority;
      });
  }, [featuredOnly, query, selectedSkill, selectedStatus, sortMode]);

  const statuses = Array.from(new Set(projects.map((project) => project.status)));

  return (
    <div className="grid gap-8">
      <div className="bento rounded-2xl p-4 md:p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
          <label className="relative block">
            <span className="sr-only">Search projects</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="focus-ring h-11 w-full rounded-xl border bg-background px-10 text-sm text-text placeholder:text-muted"
              placeholder="Search projects, skills, stack, proof..."
            />
          </label>
          <select
            value={sortMode}
            onChange={(event) => setSortMode(event.target.value as SortMode)}
            className="focus-ring h-11 rounded-xl border bg-background px-3 text-sm text-text"
            aria-label="Sort projects"
          >
            <option value="featured">Featured first</option>
            <option value="role">Most role-relevant</option>
            <option value="depth">Technical depth</option>
          </select>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            type="button"
            variant={featuredOnly ? "primary" : "secondary"}
            size="sm"
            onClick={() => setFeaturedOnly((value) => !value)}
          >
            Featured only
          </Button>
          {statuses.map((status) => (
            <Button
              key={status}
              type="button"
              variant={selectedStatus === status ? "primary" : "secondary"}
              size="sm"
              onClick={() => setSelectedStatus((current) => (current === status ? null : status))}
            >
              {status}
            </Button>
          ))}
        </div>
        <div className="mt-4 grid gap-3">
          {skillCategories.map((category) => (
            <div key={category}>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{category}</p>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <Button
                      key={skill.id}
                      type="button"
                      variant={selectedSkill === skill.id ? "primary" : "secondary"}
                      size="sm"
                      onClick={() => setSelectedSkill((current) => (current === skill.id ? null : skill.id))}
                      className="shrink-0"
                    >
                      {skill.name}
                    </Button>
                  ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-sm text-muted">
            Showing <span className="font-semibold text-text">{visibleProjects.length}</span> of {projects.length} projects.
          </p>
          {(query || selectedSkill || selectedStatus || featuredOnly) ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setQuery("");
                setSelectedSkill(null);
                setSelectedStatus(null);
                setFeaturedOnly(false);
              }}
            >
              Clear filters
            </Button>
          ) : null}
        </div>
      </div>
      {visibleProjects.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed p-10 text-center">
          <Badge tone="warning">No matches</Badge>
          <p className="mt-4 text-muted">Try a broader skill, stack, or project keyword.</p>
        </div>
      )}
    </div>
  );
}
