// Floating code symbols for the home screen only. Negative delays mean it is already populated on load.
// Delete entries to make it quieter; the first 6 are the ones phones show.
const glyphs = [
  { t: "</>", left: "6%", size: 22, dur: 36, delay: -6, sway: 18 },
  { t: "{ }", left: "21%", size: 18, dur: 44, delay: -22, sway: -24 },
  { t: "=>", left: "37%", size: 20, dur: 40, delay: -14, sway: 20 },
  { t: "git", left: "54%", size: 15, dur: 48, delay: -31, sway: -16 },
  { t: "[ ]", left: "70%", size: 24, dur: 38, delay: -3, sway: 22 },
  { t: ";", left: "88%", size: 26, dur: 46, delay: -27, sway: -20 },
  { t: "01", left: "13%", size: 14, dur: 52, delay: -40, sway: 14 },
  { t: "&&", left: "29%", size: 16, dur: 34, delay: -18, sway: -18 },
  { t: "//", left: "46%", size: 22, dur: 50, delay: -9, sway: 26 },
  { t: "npm", left: "62%", size: 14, dur: 42, delay: -35, sway: -14 },
  { t: "( )", left: "78%", size: 20, dur: 37, delay: -12, sway: 18 },
  { t: "#", left: "93%", size: 18, dur: 45, delay: -25, sway: -22 },
];

export default function FloatingGlyphs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {glyphs.map((g, i) => (
        <span
          key={i}
          className={`ambient-glyph absolute bottom-0 font-mono ${i >= 6 ? "hidden sm:block" : ""}`}
          style={
            {
              left: g.left,
              fontSize: g.size,
              "--d": `${g.dur}s`,
              "--delay": `${g.delay}s`,
              "--sway": `${g.sway}px`,
            } as React.CSSProperties
          }
        >
          {g.t}
        </span>
      ))}
    </div>
  );
}