export function LeafBg({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 600"
      className={`pointer-events-none absolute opacity-[0.06] ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M300 60 C 380 180, 380 380, 300 540 C 220 380, 220 180, 300 60 Z" />
      <path d="M300 80 L 300 540" />
      <path d="M300 180 C 340 200, 360 230, 380 260" />
      <path d="M300 180 C 260 200, 240 230, 220 260" />
      <path d="M300 280 C 350 300, 370 330, 390 360" />
      <path d="M300 280 C 250 300, 230 330, 210 360" />
      <path d="M300 380 C 340 400, 355 425, 370 450" />
      <path d="M300 380 C 260 400, 245 425, 230 450" />
    </svg>
  );
}
