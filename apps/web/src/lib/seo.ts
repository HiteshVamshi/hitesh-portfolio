import { profile } from "@/data/profile";
import { siteConfig } from "@/lib/constants";

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  alumniOf: profile.education,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressCountry: "India"
  },
  knowsAbout: [
    "PySpark",
    "Knowledge Tracing",
    "Recommendation Systems",
    "Search Ranking",
    "LLM/RAG",
    "FastAPI",
    "MongoDB",
    "Product Analytics",
    "EdTech AI"
  ],
  sameAs: [profile.links.github, profile.links.linkedin, profile.links.cv]
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Hitesh Vamshi Portfolio",
  url: siteConfig.url,
  description: profile.summary
};
