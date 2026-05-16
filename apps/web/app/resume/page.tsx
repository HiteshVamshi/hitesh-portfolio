import type { Metadata } from "next";
import { Download } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Web resume for Hitesh Vamshi, Data Scientist / AI-ML Engineer with IIT Guwahati CSE background and EdTech AI experience."
};

export default function ResumePage() {
  const strongestSkills = skills.filter((skill) => skill.level === "Strong").slice(0, 10);
  const featured = projects.filter((project) => project.featured).slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div>
          <SectionHeading
            eyebrow="Resume"
            title={`${profile.name} - ${profile.title}`}
            description={profile.summary}
          />
          <div className="mt-8 flex flex-wrap gap-2">
            <Badge tone="green">{profile.availability}</Badge>
            <Badge tone="accent">{profile.location}</Badge>
            <Badge tone="violet">{profile.education}</Badge>
          </div>
        </div>
        <Card>
          <p className="text-sm font-semibold text-text">Download</p>
          <p className="mt-3 text-sm leading-6 text-muted">
            Use the PDF for recruiter systems and this page for richer project context.
          </p>
          <Button asChild className="mt-5 w-full">
            <a href={profile.links.resume}>
              <Download className="h-4 w-4" />
              Download PDF
            </a>
          </Button>
        </Card>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <Card>
          <h2 className="font-display text-2xl font-semibold text-text">Hiring Summary</h2>
          <ul className="mt-5 grid gap-3 text-sm leading-7 text-muted">
            <li>- ~5 years of EdTech AI experience across learner signals, content intelligence, search, and recommendations.</li>
            <li>- Strong PySpark and Python base for large-scale feature pipelines and product analytics workflows.</li>
            <li>- Production-minded ML engineer comfortable with FastAPI, MongoDB, Elasticsearch/Solr, and LLM/RAG systems.</li>
            <li>- Immediate availability for Applied Data Scientist, ML Engineer, AI Engineer, and Product Data Scientist roles.</li>
          </ul>
        </Card>
        <Card>
          <h2 className="font-display text-2xl font-semibold text-text">Target Roles</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {profile.targetRoles.map((role) => (
              <Badge key={role} tone="accent">
                {role}
              </Badge>
            ))}
          </div>
        </Card>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-display text-2xl font-semibold text-text">Core Skills</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {strongestSkills.map((skill) => (
              <Badge key={skill.id} tone="green">
                {skill.name}
              </Badge>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="font-display text-2xl font-semibold text-text">Featured Proof</h2>
          <div className="mt-5 grid gap-3">
            {featured.map((project) => (
              <a key={project.id} href={`/projects/${project.slug}`} className="rounded-xl bg-surface2 p-3 text-sm text-muted hover:text-text">
                {project.title}
              </a>
            ))}
          </div>
        </Card>
      </div>
      <div className="mt-6 grid gap-6">
        {experience.map((item) => (
          <Card key={item.id}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-semibold text-text">{item.role}</h2>
                <p className="mt-1 text-sm text-accent">{item.company}</p>
              </div>
              <Badge tone="neutral">
                {item.start} - {item.end}
              </Badge>
            </div>
            <p className="mt-4 leading-7 text-muted">{item.summary}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
