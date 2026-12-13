import { FolderOpen, Layers, Mail, Palette, User, type LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  hint: string;
  Icon: LucideIcon;
}

// Home is not listed: the BR/ logo in the top bar goes home.
export const navItems: NavItem[] = [
  { href: "/about", label: "About", hint: "Who is behind the code", Icon: User },
  { href: "/skills", label: "Skills", hint: "Tools and technologies", Icon: Layers },
  { href: "/projects", label: "Projects", hint: "Things I have built", Icon: FolderOpen },
  { href: "/studio", label: "Studio", hint: "How I work, beyond the code", Icon: Palette },
  { href: "/contact", label: "Contact", hint: "Let's build something", Icon: Mail },
];