"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";

const trustChips = [
  "IIT Guwahati CSE",
  "~5 Years EdTech AI",
  "PySpark at Scale",
  "Search & Recommendations",
  "Knowledge Tracing",
  "LLM / RAG Systems",
  "Available Immediately"
];

export function HeroSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 signal-grid opacity-45" aria-hidden="true" />
      <motion.div
        className="absolute right-10 top-24 hidden h-72 w-72 rounded-full border border-accent/20 md:block"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
        aria-hidden="true"
      />
      <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <div>
          <Badge tone="green">{profile.availability}</Badge>
          <p className="mt-5 flex items-center gap-2 text-sm font-medium text-muted">
            <MapPin className="h-4 w-4 text-accent" />
            {profile.location} · {profile.education}
          </p>
          <h1 className="mt-5 max-w-5xl font-display text-5xl font-semibold tracking-normal text-text md:text-7xl">
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-muted md:text-xl">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/projects">
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <a href={profile.links.resume}>
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/contact">
                <Mail className="h-4 w-4" />
                Contact Me
              </Link>
            </Button>
            <Button asChild variant="ghost">
              <a href="#skill-map">Skill to Project Map</a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {trustChips.map((chip) => (
              <Badge key={chip} tone="neutral">
                {chip}
              </Badge>
            ))}
          </div>
        </div>
        <div className="bento rounded-2xl p-5">
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Signal Console</p>
              <p className="mt-1 font-display text-xl font-semibold text-text">Learner Intelligence Stack</p>
            </div>
            <Sparkles className="h-5 w-5 text-accent" />
          </div>
          <div className="mt-5 grid gap-3">
            {[
              ["ingest", "Attempt streams + question metadata"],
              ["compute", "PySpark windows, joins, feature tables"],
              ["model", "Mastery, ranking, recommendations, RAG"],
              ["serve", "FastAPI, MongoDB, search indexes"],
              ["measure", "Outcome metrics, product analytics"]
            ].map(([key, value], index) => (
              <motion.div
                key={key}
                className="rounded-xl border bg-background/60 p-4"
                initial={reducedMotion ? false : { opacity: 0, x: 18 }}
                animate={reducedMotion ? undefined : { opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
              >
                <p className="font-mono text-xs text-accent">{key}</p>
                <p className="mt-1 text-sm text-text">{value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
