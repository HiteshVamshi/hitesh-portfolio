import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProjects } from "@/lib/project-utils";

export function FeaturedProjects() {
  const featured = getFeaturedProjects().slice(0, 6);

  return (
    <section id="projects" className="bg-surface/35 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Case Studies"
          title="Production-grade proof, not generic project cards."
          description="Each project maps a recruiter-friendly claim to a concrete system: problem, solution, stack, impact, metrics, and case-study detail."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} variant="featured" />
          ))}
        </div>
      </div>
    </section>
  );
}
