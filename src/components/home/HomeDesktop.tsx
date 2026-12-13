import FloatingGlyphs from "./FloatingGlyphs";
import MenuBar from "./MenuBar";
import MobileHome from "./MobileHome";
import SectionIndex from "./SectionIndex";
import WelcomeWindow from "./WelcomeWindow";

export default function HomeDesktop() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <FloatingGlyphs />
      <MenuBar />

      {/* desktop: welcome card + numbered index */}
      <div className="relative z-10 hidden flex-1 items-center justify-between gap-12 px-[6vw] py-10 md:flex md:min-h-[620px]">
        <WelcomeWindow />
        <SectionIndex />
      </div>

      {/* phone: profile card + selected work; the dock sits at the bottom */}
      <div className="relative z-10 flex-1 md:hidden">
        <MobileHome />
      </div>
    </div>
  );
}