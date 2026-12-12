import type { Project } from "@/types";

// Tech and highlights come from each repo's README and package.json.
// Add screenshots to /public/images/projects and set the path in `screenshot`.
export const projects: Project[] = [
  {
    id: "mentorlagbe",
    index: "01",
    title: "MentorLagbe",
    description:
      "An EdTech platform helping students in Bangladesh find and connect with tutors for online and home tuition.",
    tech: [
      "React.js", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Better Auth",
      "Node.js", "Express.js", "MongoDB", "JWT", "Stripe", "shadcn/ui", "React Hook Form", "Zod", "Vercel",
    ],
    screenshot: "/projects-image/mentorlagbe.png",
    highlights: [
      "Role-based sign-in for students, tutors and admins using Better Auth and JWT, checked on the server",
      "Tuition search with filters for subject, class level, mode and district, plus pagination",
      "Tutor dashboard to post tuitions and manage applicants; student dashboard for applications, saved tuitions and reviews",
      "Admin dashboard for platform stats, user roles, tuition approval and transactions",
      "Stripe Checkout for Pro plans",
      "Dark and light theme with a responsive layout",
    ],
    live: "https://mentorlagbe-client-rosy.vercel.app",
    client: "https://github.com/borshon07/Mentorlagbe-client-repo",
    server: "https://github.com/borshon07/Mentorlagbe-server-repo",
  },
  {
    id: "booknook",
    index: "02",
    title: "BookNook",
    description:
      "A small online library where readers can share books and borrow them for a few days: add a book, borrow a book, return a book.",
    tech: [
      "React.js", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js", "React Three Fiber",
      "Better Auth", "Node.js", "Express.js", "MongoDB", "JWT", "Swiper", "shadcn/ui", "Vercel",
    ],
    screenshot: "/projects-image/booknook.png" ,
    highlights: [
      "Email and Google sign-in with Better Auth; private pages redirect back after login",
      "Add, edit and delete your own books, with image upload",
      "Borrow and return system that updates available copies and blocks borrowing the same book twice",
      "Express API protected with JWT, so only the owner can edit or delete a book",
      "Search, category filter, availability filter and sorting",
      "Dark and light theme with Framer Motion animation",
    ],
    live: "https://a08-booknood-client.vercel.app",
    client: "https://github.com/borshon07/B-14-A08-Booknood-Client",
    server: "https://github.com/borshon07/B-14-A08-Booknood-Sever",
  },
  {
    id: "bazardor",
    index: "03",
    title: "BazarDor",
    description:
      "A Bangla web app that shows the daily prices of everyday essentials in Bangladesh, so people can see what changed since yesterday and compare prices across bazars.",
    tech: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "HeroUI", "Better Auth", "MongoDB", "Vercel"],
    screenshot: "/projects-image/bazardor.png",
    highlights: [
      "Daily price overview with a ticker and the top 6 risers and fallers",
      "Category browsing with sorting by price",
      "Product details with minimum, maximum and average price per bazar (login required)",
      "Email, Google and GitHub sign-in with Better Auth",
      "Light and dark theme, skeleton loaders and a responsive layout",
      "Product data comes from the BazarDor open API",
    ],
    live: "https://bazar-dor-web-b14-ass-07.vercel.app",
    github: "https://github.com/borshon07/BazarDor-web-B14-Ass-07",
  },
];