import { projects, type Project } from "@/data/projects";
import { skills } from "@/data/skills";

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured).sort((a, b) => a.priority - b.priority);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(project: Project) {
  return projects
    .filter((candidate) => candidate.id !== project.id)
    .map((candidate) => ({
      project: candidate,
      score: candidate.skills.filter((skill) => project.skills.includes(skill)).length
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.project.priority - b.project.priority)
    .slice(0, 3)
    .map(({ project: related }) => related);
}

export function getProjectsForSkill(skillId: string) {
  const skill = skills.find((item) => item.id === skillId);
  if (!skill) {
    return [];
  }
  return projects.filter((project) => skill.projectIds.includes(project.id));
}

export function getSkillName(skillId: string) {
  return skills.find((skill) => skill.id === skillId)?.name ?? skillId;
}
