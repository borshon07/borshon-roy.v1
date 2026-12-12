export const profile = {
  name: "Borshon Roy",
  title: "MERN Stack Developer",
  location: "Dinajpur, Bangladesh",
  email: "borshonroy73@gmail.com",
  github: "https://github.com/borshon07",
  linkedin: "https://linkedin.com/in/borshon-roy09/",
  photo: "/images/borshon.jpg" as string | null,
  intro:
    "I am a MERN Stack Developer interested in building modern web applications and solving real-world problems through code. I enjoy learning new technologies, improving my development skills, and creating useful digital experiences.",
  heroText:
    "I build modern web applications and interactive digital experiences through code, creativity, and curiosity.",
};

export const navItems = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "skills", label: "SKILLS" },
  { id: "projects", label: "PROJECTS" },
  { id: "journey", label: "JOURNEY" },
  { id: "contact", label: "CONTACT" },
] as const;
