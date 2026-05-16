import Link from "next/link";
import { Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { profile } from "@/data/profile";

export function ResumeCTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <Card className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Resume CTA</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-text md:text-4xl">
            Interview-ready for applied DS, ML, AI, and EdTech product data roles.
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-muted">
            Available immediately from Bangalore, with production experience across data pipelines, search,
            recommendations, adaptive learning, and LLM/RAG workflows.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Button asChild>
            <a href={profile.links.resume}>
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/resume">View Web Resume</Link>
          </Button>
        </div>
      </Card>
    </section>
  );
}

export function ContactCTA() {
  return (
    <section className="bg-surface/35 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Card className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent3">Contact CTA</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-text md:text-4xl">
              Hiring for an AI or data role where education signals matter?
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-muted">
              Send the role, team context, and interview timeline. The contact form uses the FastAPI backend with a
              mail fallback for cold starts.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Button asChild>
              <Link href="/contact">
                <Mail className="h-4 w-4" />
                Contact Hitesh
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <a href={profile.links.linkedin}>LinkedIn</a>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
