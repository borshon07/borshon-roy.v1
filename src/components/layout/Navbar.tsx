"use client";
import { usePathname } from "next/navigation";
import MenuBar from "@/components/home/MenuBar";
import Dock from "./Dock";
import { pageLabel } from "@/lib/pages";

export default function Navbar() {
  const pathname = usePathname();
  if (pathname === "/") return null; // home draws its own menu bar and folders

  return (
    <>
      <MenuBar fixed title={pageLabel(pathname)} />
      <Dock />
    </>
  );
}