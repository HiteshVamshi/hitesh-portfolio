import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { type Project } from "@/data/projects";
import { getSkillName } from "@/lib/project-utils";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  variant?: "featured" | "compact" | "mini";
};

export function ProjectCard({ project, variant = "compact" }: ProjectCardProps) {
  const isFeatured = variant === "featured";

  return (
    <Card className={cn("group flex h-full flex-col transition duration-300 hover:-translate-y-1", isFeatured && "p-6 md:p-7")}>
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={project.status === "Production Experience" ? "green" : project.status === "Portfolio Demo" ? "accent" : "warning"}>
          {project.status}
        </Badge>
        <Badge tone="neutral">{project.category}</Badge>
      </div>
      <div className="mt-5 flex-1">
        <h3 className={cn("font-display font-semibold text-text", isFeatured ? "text-2xl" : "text-xl")}>{project.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{project.subtitle}</p>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.metrics.slice(0, isFeatured ? 4 : 3).map((metric) => (
          <span key={metric} className="rounded-lg bg-surface2 px-2.5 py-1 text-xs text-muted">
            {metric}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.skills.slice(0, isFeatured ? 5 : 4).map((skill) => (
          <Badge key={skill} tone="violet">
            {getSkillName(skill)}
          </Badge>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button asChild variant={isFeatured ? "primary" : "secondary"} size="sm">
          <Link href={project.links.caseStudy ?? `/projects/${project.slug}`}>
            Case Study
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
        {project.links.demo ? (
          <Button asChild variant="ghost" size="sm">
            <a href={project.links.demo}>
              Demo
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        ) : null}
      </div>
    </Card>
  );
}
