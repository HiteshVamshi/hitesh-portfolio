import type { Metadata } from "next";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Hitesh Vamshi for Applied Data Scientist, ML Engineer, AI Engineer, and EdTech AI roles."
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Send the role, team context, and timeline."
        description="Best fit: applied DS, ML engineering, AI engineering, product data, and EdTech AI opportunities."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_360px]">
        <ContactForm />
        <Card>
          <h2 className="font-display text-2xl font-semibold text-text">Direct Links</h2>
          <div className="mt-5 grid gap-3">
            <a className="flex items-center gap-3 rounded-xl bg-surface2 p-3 text-sm text-muted hover:text-text" href={profile.links.email}>
              <Mail className="h-4 w-4 text-accent" />
              {profile.links.emailLabel}
            </a>
            <a className="flex items-center gap-3 rounded-xl bg-surface2 p-3 text-sm text-muted hover:text-text" href={profile.links.linkedin}>
              <Linkedin className="h-4 w-4 text-accent" />
              LinkedIn
            </a>
            <a className="flex items-center gap-3 rounded-xl bg-surface2 p-3 text-sm text-muted hover:text-text" href={profile.links.github}>
              <Github className="h-4 w-4 text-accent" />
              GitHub
            </a>
            <div className="flex items-center gap-3 rounded-xl bg-surface2 p-3 text-sm text-muted">
              <MapPin className="h-4 w-4 text-accent" />
              {profile.location}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Badge tone="green">{profile.availability}</Badge>
            <Badge tone="violet">Open to Bangalore / Remote / Hybrid</Badge>
          </div>
        </Card>
      </div>
    </div>
  );
}
