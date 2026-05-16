import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="bg-surface/35 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="A timeline built around shipped intelligence systems."
          description="The story moves from CSE foundation to production edtech AI and current interview readiness."
        />
        <div className="mt-10 grid gap-5">
          {experience.map((item) => (
            <Card key={item.id} className="relative overflow-hidden">
              <div className="grid gap-5 md:grid-cols-[220px_1fr]">
                <div>
                  <Badge tone="neutral">
                    {item.start} - {item.end}
                  </Badge>
                  <p className="mt-4 text-sm text-muted">{item.location}</p>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-text">{item.role}</h3>
                  <p className="mt-1 text-sm font-medium text-accent">{item.company}</p>
                  <p className="mt-4 leading-7 text-muted">{item.summary}</p>
                  <ul className="mt-5 grid gap-2 text-sm leading-6 text-muted">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>- {highlight}</li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <Badge key={skill} tone="violet">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
