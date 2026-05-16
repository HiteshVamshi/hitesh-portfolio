import { BrainCircuit, Briefcase, Database, GraduationCap, MapPin, Rocket } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { recruiterSnapshot } from "@/data/profile";

const icons = [Briefcase, GraduationCap, BrainCircuit, Database, Rocket, MapPin];

export function RecruiterSnapshot() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Recruiter Snapshot"
        title="The 30-second hiring signal."
        description="A compact view of Hitesh's role fit: strong engineering foundation, production edtech AI experience, and immediate availability."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {recruiterSnapshot.map((item, index) => {
          const Icon = icons[index];
          return (
            <Card key={item.label}>
              <Icon className="h-5 w-5 text-accent" />
              <p className="mt-5 text-sm text-muted">{item.label}</p>
              <p className="mt-1 font-display text-2xl font-semibold text-text">{item.value}</p>
              <p className="mt-3 text-sm leading-6 text-muted">{item.detail}</p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
