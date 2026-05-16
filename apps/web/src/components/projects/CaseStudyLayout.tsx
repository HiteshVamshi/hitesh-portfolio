import Link from "next/link";
import { ArrowLeft, Download, Mail } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { profile } from "@/data/profile";
import { type Project } from "@/data/projects";
import { getRelatedProjects, getSkillName } from "@/lib/project-utils";

export function CaseStudyLayout({ project }: { project: Project }) {
  const related = getRelatedProjects(project);
  const sections = [
    ["Problem", project.problem],
    ["Why It Matters", project.sections.context],
    ["System Architecture", project.sections.architecture],
    ["Data Model", project.sections.data],
    ["ML / Algorithm Approach", project.sections.modeling],
    ["Deployment", project.sections.deployment],
    ["Evaluation", project.sections.evaluation],
    ["What This Proves", project.sections.learnings]
  ] as const;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Button asChild variant="ghost" size="sm">
        <Link href="/projects">
          <ArrowLeft className="h-4 w-4" />
          All projects
        </Link>
      </Button>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          <div className="max-w-4xl">
            <div className="flex flex-wrap gap-2">
              <Badge tone="green">{project.status}</Badge>
              <Badge tone="accent">{project.category}</Badge>
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold tracking-normal text-text md:text-6xl">
              {project.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-muted">{project.subtitle}</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Card>
              <p className="text-sm font-semibold text-text">Solution</p>
              <p className="mt-3 text-sm leading-6 text-muted">{project.solution}</p>
            </Card>
            <Card>
              <p className="text-sm font-semibold text-text">Metrics / Proof</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.metrics.map((metric) => (
                  <Badge key={metric} tone="neutral">
                    {metric}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
          <div className="mt-8 grid gap-5">
            {sections.map(([title, body]) => (
              <section key={title} className="rounded-2xl border bg-surface/60 p-6">
                <h2 className="font-display text-2xl font-semibold text-text">{title}</h2>
                <p className="mt-3 leading-7 text-muted">{body}</p>
              </section>
            ))}
          </div>
          <section className="mt-8 rounded-2xl border bg-surface/60 p-6">
            <h2 className="font-display text-2xl font-semibold text-text">Skills Proven</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.skills.map((skill) => (
                <Badge key={skill} tone="violet">
                  {getSkillName(skill)}
                </Badge>
              ))}
            </div>
            <h3 className="mt-6 text-sm font-semibold text-text">Impact</h3>
            <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted">
              {project.impact.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </section>
          {related.length > 0 ? (
            <section className="mt-12">
              <h2 className="font-display text-2xl font-semibold text-text">Related Projects</h2>
              <div className="mt-5 grid gap-5 md:grid-cols-3">
                {related.map((item) => (
                  <ProjectCard key={item.id} project={item} variant="mini" />
                ))}
              </div>
            </section>
          ) : null}
        </article>
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <Card>
            <p className="text-sm font-semibold text-text">Recruiter Shortcut</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              This case study is written to support applied DS, ML engineer, AI engineer, and EdTech product data interviews.
            </p>
            <div className="mt-5 grid gap-2">
              <Button asChild>
                <a href={profile.links.resume}>
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </Button>
              <Button asChild variant="secondary">
                <a href={profile.links.email}>
                  <Mail className="h-4 w-4" />
                  Contact Hitesh
                </a>
              </Button>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
