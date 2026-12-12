import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend Development",
    blurb: "Interfaces people actually use.",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "backend",
    label: "Backend Development",
    blurb: "Servers, APIs and data behind the screen.",
    items: ["Node.js", "Express.js", "REST API", "MongoDB", "Authentication", "Better Auth"],
  },
  {
    id: "tools",
    label: "Tools & Workflow",
    blurb: "How I build, version and ship.",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Postman", "npm"],
  },
  {
    id: "exploring",
    label: "Currently Exploring",
    blurb: "Still learning, not claiming mastery.",
    items: ["Three.js", "GSAP", "React Three Fiber", "Advanced Animation"],
  },
];