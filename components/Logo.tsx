export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden>
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#14181F" />
            <stop offset="100%" stopColor="#8A93A6" />
          </linearGradient>
        </defs>
        {/* abstract node/joint glyph */}
        <circle cx="13" cy="13" r="11.5" fill="none" stroke="#E2E8F2" strokeWidth="1" />
        <line x1="13" y1="13" x2="13" y2="3.5" stroke="url(#lg)" strokeWidth="2" strokeLinecap="round" />
        <line x1="13" y1="13" x2="21" y2="18" stroke="url(#lg)" strokeWidth="2" strokeLinecap="round" />
        <line x1="13" y1="13" x2="5" y2="18" stroke="url(#lg)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="13" cy="3.5" r="2.4" fill="#14181F" />
        <circle cx="21" cy="18" r="2.4" fill="#2A3140" />
        <circle cx="5" cy="18" r="2.4" fill="#8A93A6" />
        <circle cx="13" cy="13" r="3" fill="#0E1320" />
      </svg>
      <span className="font-display font-bold tracking-tight text-ink text-lg">
        Anthrobotics
      </span>
    </span>
  );
}
