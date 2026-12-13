"use client";
import { usePathname } from "next/navigation";
import MenuBar from "@/components/home/MenuBar";
import Dock from "./Dock";
import MobileTabBar from "./MobileTabBar";
import { pageLabel } from "@/lib/pages";

export default function Navbar() {
  const pathname = usePathname();

  // home draws its own top bar and folder index; phones still get the tab bar
  if (pathname === "/") return <MobileTabBar />;

  return (
    <>
      <MenuBar fixed title={pageLabel(pathname)} />
      {/* desktop: macOS-style dock. phone: tab bar */}
      <Dock className="hidden md:flex" />
      <MobileTabBar />
    </>
  );
}