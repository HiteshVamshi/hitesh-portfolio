import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { siteConfig } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t bg-surface/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr] lg:px-8">
        <div>
          <p className="font-display text-lg font-semibold text-text">{profile.name}</p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted">{profile.summary}</p>
          <p className="mt-4 text-xs text-muted">Last updated: {siteConfig.lastUpdated}</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-text">Sitemap</p>
          <div className="mt-3 grid gap-2">
            {navigation.map((item) => (
              <Link key={item.href} className="text-sm text-muted hover:text-text" href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-text">Connect</p>
          <div className="mt-3 flex gap-2">
            <a className="focus-ring rounded-lg p-2 text-muted hover:bg-surface2 hover:text-text" href={profile.links.email}>
              <Mail className="h-4 w-4" />
            </a>
            <a className="focus-ring rounded-lg p-2 text-muted hover:bg-surface2 hover:text-text" href={profile.links.github}>
              <Github className="h-4 w-4" />
            </a>
            <a className="focus-ring rounded-lg p-2 text-muted hover:bg-surface2 hover:text-text" href={profile.links.linkedin}>
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-4 text-xs text-muted">Built with Next.js, FastAPI, Vercel, and Render.</p>
        </div>
      </div>
    </footer>
  );
}
