/**
 * Floating decorative shapes scattered behind content — gradient blobs,
 * ring circles, dotted outlines, mint stars, donuts, cubes.
 * All are aria-hidden and pointer-events-none.
 */

export function Blob({
  className = "",
  from = "from-teal-350",
  to = "to-mint-300",
}: {
  className?: string;
  from?: string;
  to?: string;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute rounded-[60%_40%_55%_45%/55%_60%_40%_45%] bg-linear-to-br ${from} ${to} ${className}`}
    />
  );
}

export function Donut({
  className = "",
  border = "border-[18px]",
  color = "border-teal-350",
}: {
  className?: string;
  border?: string;
  color?: string;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute rounded-full ${border} ${color} ${className}`}
    />
  );
}

export function DottedCircle({
  className = "",
  color = "text-mint-400",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      className={`pointer-events-none absolute ${color} ${className}`}
    >
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeDasharray="1 8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ConcentricRings({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 120"
      className={`pointer-events-none absolute ${className}`}
    >
      {[54, 42, 30, 18].map((r, i) => (
        <circle
          key={r}
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke={["#2dd4bf", "#60a5fa", "#fbbf24", "#34d399"][i]}
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}

export function MintStar({
  className = "",
  filled = false,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={`pointer-events-none absolute text-mint-400 ${className}`}
    >
      <path
        d="M12 2.5 14.9 8.6l6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9L12 2.5Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GradientCube({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 64"
      className={`pointer-events-none absolute ${className}`}
    >
      <defs>
        <linearGradient id="cube-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#34d399" />
          <stop offset="1" stopColor="#2dd4bf" />
        </linearGradient>
        <linearGradient id="cube-left" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2563eb" />
          <stop offset="1" stopColor="#1e40af" />
        </linearGradient>
        <linearGradient id="cube-right" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#60a5fa" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <path d="M32 4 58 18v0L32 32 6 18Z" fill="url(#cube-top)" />
      <path d="M6 18v28l26 14V32Z" fill="url(#cube-left)" />
      <path d="M58 18v28L32 60V32Z" fill="url(#cube-right)" />
    </svg>
  );
}

export function Triangle({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      className={`pointer-events-none absolute ${className}`}
    >
      <defs>
        <linearGradient id="tri-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbbf24" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
      </defs>
      <path d="M50 6 94 90H6Z" fill="url(#tri-grad)" />
    </svg>
  );
}
