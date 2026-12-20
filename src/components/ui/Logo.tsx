/** AK mark. Colours come from the theme tokens so it always matches the accent. */
export default function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width={32} height={32} className={className} aria-hidden="true">
      <rect x="0.6" y="0.6" width="30.8" height="30.8" rx="6" className="fill-bg-card stroke-accent-blue/50" strokeWidth="1.2" />
      <g className="stroke-accent-blue" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 9 L3.6 16 L8 23" />
        <path d="M24 9 L28.4 16 L24 23" />
      </g>
      <text x="16" y="20.5" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="800" fontSize="12.5" className="fill-text-primary">
        AK
      </text>
    </svg>
  )
}
