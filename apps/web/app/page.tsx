import { ContactCTA, ResumeCTA } from "@/components/sections/ResumeCTA";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { HeroSection } from "@/components/sections/HeroSection";
import { RecruiterSnapshot } from "@/components/sections/RecruiterSnapshot";
import { SkillProjectMap } from "@/components/sections/SkillProjectMap";
import { TechnicalDepthTabs } from "@/components/sections/TechnicalDepthTabs";
import { Reveal } from "@/components/ui/Reveal";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Reveal>
        <RecruiterSnapshot />
      </Reveal>
      <Reveal>
        <FeaturedProjects />
      </Reveal>
      <Reveal>
        <SkillProjectMap />
      </Reveal>
      <Reveal>
        <ExperienceTimeline />
      </Reveal>
      <Reveal>
        <TechnicalDepthTabs />
      </Reveal>
      <Reveal>
        <ResumeCTA />
      </Reveal>
      <Reveal>
        <ContactCTA />
      </Reveal>
    </>
  );
}
