
import { profile } from "@/data/profile";

export interface WorkStep {
  n: string;
  title: string;
  text: string;
  tools: string[];
}

export const workSteps: WorkStep[] = [
  {
    n: "01",
    title: "Understand the problem",
    text: "I start by understanding the problem, the people using the product, and what they actually need. Whether it's finding a tutor, discovering books, or checking daily market prices, the goal is to build something genuinely useful.",
    tools: [],
  },
  {
    n: "02",
    title: "Design & build the experience",
    text: "I turn ideas into responsive, interactive interfaces using React and Next.js. TypeScript helps keep the code maintainable, while Tailwind CSS handles styling and Framer Motion adds meaningful interactions.",
    tools: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
  },
  {
    n: "03",
    title: "Develop the backend",
    text: "I build server-side functionality with Node.js and Express.js, work with MongoDB for data management, and implement authentication and protected routes to support secure application workflows.",
    tools: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "REST APIs",
    ],
  },
  {
    n: "04",
    title: "Test, refine & deploy",
    text: "I test API endpoints, debug issues, and improve functionality throughout development. Git and GitHub help me manage changes, while Vercel makes deployment straightforward.",
    tools: [
      "Postman",
      "Git",
      "GitHub",
      "Vercel",
    ],
  },
];

export interface BeyondCard {
  title: string;
  text: string;
  tools?: string[];
  links?: { label: string; href: string }[];
}

export const beyond: BeyondCard[] = [
  {
    title: "A student by day",
    text: "Currently pursuing a Diploma in Computer Science & Technology at Dinajpur Government Polytechnic Institute. Balancing academic studies with my journey in web development.",
  },
  {
    title: "Curious about technology",
    text: "Beyond web development, I'm interested in cybersecurity, Linux, and understanding how technology works behind the scenes.",
    tools: [
      "Linux",
      "Python",
      "Cybersecurity",
    ],
  },
  {
    title: "A creative explorer",
    text: "I enjoy exploring futuristic interfaces, 3D experiences, creative coding, and animation. Always experimenting with new ways to make the web more engaging.",
    tools: [
      "Three.js",
      "GSAP",
      "React Three Fiber",
    ],
  },
  {
    title: "Beyond the screen",
    text: "I'm a gaming enthusiast who enjoys open-world adventures, exploring virtual worlds, and discovering new ideas through technology and creativity.",
    links: [
      { label: "GitHub", href: profile.github },
      { label: "LinkedIn", href: profile.linkedin },
    ],
  },
];
