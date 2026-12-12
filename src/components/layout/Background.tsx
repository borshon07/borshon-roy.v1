import Spotlight from "./Spotlight";

/** Ambient background for every page: soft glow, dot grid and a mouse spotlight. Transform and opacity only. */
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="ambient-blob ambient-a absolute -right-[18vmax] -top-[22vmax] h-[70vmax] w-[70vmax]" />
      <div className="ambient-blob ambient-b absolute -bottom-[24vmax] -left-[20vmax] h-[64vmax] w-[64vmax]" />
      <div className="ambient-blob ambient-c absolute left-[30%] top-[35%] hidden h-[40vmax] w-[40vmax] sm:block" />
      <div className="ambient-grid absolute inset-0" />
      <Spotlight />
    </div>
  );
}