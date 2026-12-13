import FloatingGlyphs from "./FloatingGlyphs";
import MenuBar from "./MenuBar";
import MobileHome from "./MobileHome";
import SectionIndex from "./SectionIndex";
import WelcomeWindow from "./WelcomeWindow";

const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function HomeDesktop() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <FloatingGlyphs />

      {/* menu bar drops in from the top */}
      <div className="enter enter-down relative z-20" style={step(0)}>
        <MenuBar />
      </div>

      {/* desktop: welcome card, then the index rows one by one */}
      <div className="relative z-10 hidden flex-1 items-center justify-between gap-12 px-[6vw] py-10 md:flex md:min-h-[620px]">
        <div className="enter w-full max-w-xl" style={step(3)}>
          <WelcomeWindow />
        </div>
        <SectionIndex />
      </div>

      {/* phone: profile card, then selected work; the tab bar sits at the bottom */}
      <div className="relative z-10 flex-1 md:hidden">
        <MobileHome />
      </div>
    </div>
  );
}