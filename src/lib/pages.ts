const labels: Record<string, string> = {
  "/": "HOME",
  "/about": "ABOUT ME",
  "/skills": "TECH ARSENAL",
  "/projects": "PROJECTS",
  "/studio": "THE STUDIO",
  "/contact": "CONTACT",
};

const clean = (path: string) => path.replace(/\/$/, "") || "/";

export function pageLabel(path: string) {
  const p = clean(path);
  if (p.startsWith("/projects/")) return "PROJECT DETAILS";
  return labels[p] ?? "";
}

export const pageOrder = [
  { href: "/about", short: "About" },
  { href: "/skills", short: "Skills" },
  { href: "/projects", short: "Projects" },
  { href: "/featured", short: "Featured" },
  { href: "/contact", short: "Contact" },
] as const;

/** Position of the current page and the page after it (wraps around). */
export function neighbours(path: string) {
  let p = clean(path);
  if (p.startsWith("/projects/")) p = "/projects"; // detail pages sit under Projects
  const index = pageOrder.findIndex((x) => x.href === p);
  if (index < 0) return null;
  return { index, next: pageOrder[(index + 1) % pageOrder.length] };
}