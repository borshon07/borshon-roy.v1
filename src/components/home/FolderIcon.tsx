import { useId } from "react";

export default function FolderIcon({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 96 78" className={className} aria-hidden>
      <ellipse cx="48" cy="74" rx="34" ry="3.5" fill="#000000" opacity="0.28" />
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E0601A" />
          <stop offset="1" stopColor="#B8460C" />
        </linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB57E" />
          <stop offset="1" stopColor="#FF7A2F" />
        </linearGradient>
      </defs>
      <path
        d="M6 12a6 6 0 0 1 6-6h20a6 6 0 0 1 4.8 2.4l3.2 4.2a6 6 0 0 0 4.8 2.4H84a6 6 0 0 1 6 6v44a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6z"
        fill={`url(#${id}b)`}
      />
      <rect
        x="14"
        y="20"
        width="68"
        height="22"
        rx="3"
        fill="#FFE9D6"
        opacity="0.92"
      />
      <path
        d="M6 32a6 6 0 0 1 6-6h72a6 6 0 0 1 6 6v33a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6z"
        fill={`url(#${id}f)`}
      />
      <path
        d="M6 32a6 6 0 0 1 6-6h72a6 6 0 0 1 6 6v1H6z"
        fill="#ffffff"
        opacity="0.28"
      />
    </svg>
  );
}
