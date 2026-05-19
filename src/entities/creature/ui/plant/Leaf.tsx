import { useId } from "react";

interface LeafProps {
  color: string;
  deep: string;
  ink?: string;
  size?: number;
  rotate?: number;
  mirror?: boolean;
  className?: string;
}

export const Leaf = ({ color, deep, ink = "#5a4720", size = 40, rotate = 0, mirror = false, className }: LeafProps) => {
  const uid = useId();
  const h = size * 1.7;
  const leafShape = "M20 62 C 7 46 6 22 20 4 C 34 22 33 46 20 62 Z";

  return (
    <svg
      width={size}
      height={h}
      viewBox="0 0 40 68"
      className={className}
      style={{
        transform: `rotate(${rotate}deg) ${mirror ? "scaleX(-1)" : ""}`,
        transformOrigin: "bottom center",
        overflow: "visible",
      }}
    >
      <defs>
        <filter id={`${uid}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
        <radialGradient id={`${uid}-light`} cx="0.32" cy="0.25" r="0.6">
          <stop offset="0%" stopColor="#fff" stopOpacity={0.55} />
          <stop offset="60%" stopColor="#fff" stopOpacity={0} />
        </radialGradient>
      </defs>
      <g filter={`url(#${uid}-soft)`}>
        <path d="M20 65 C 2 46 1 18 20 0 C 39 18 38 46 20 65 Z" fill={color} opacity={0.13} />
      </g>
      <path d="M20 64 C 4 46 3 20 20 2 C 37 20 36 46 20 64 Z" fill={color} opacity={0.22} />
      <path d={leafShape} fill={color} opacity={0.6} />
      <path d="M20 62 C 12 56 11 46 14 36 C 17 32 23 32 26 36 C 29 46 28 56 20 62 Z" fill={deep} opacity={0.4} />
      <ellipse cx="14" cy="22" rx="9" ry="14" fill={`url(#${uid}-light)`} />
      <path d={leafShape} fill="none" stroke={ink} strokeWidth={0.6} strokeLinejoin="round" strokeLinecap="round" opacity={0.55} />
      <path d="M20 60 C 17 46 18 28 20 7" stroke={ink} strokeWidth={0.55} fill="none" strokeLinecap="round" opacity={0.55} />
      <path d="M18 22 C 14 21 11 19 8 17" stroke={ink} strokeWidth={0.4} fill="none" strokeLinecap="round" opacity={0.4} />
      <path d="M17 34 C 13 33 10 32 8 30" stroke={ink} strokeWidth={0.4} fill="none" strokeLinecap="round" opacity={0.4} />
      <path d="M18 46 C 14 45 12 44 10 42" stroke={ink} strokeWidth={0.35} fill="none" strokeLinecap="round" opacity={0.35} />
      <path d="M22 22 C 26 21 29 19 32 17" stroke={ink} strokeWidth={0.4} fill="none" strokeLinecap="round" opacity={0.4} />
      <path d="M23 34 C 27 33 30 32 32 30" stroke={ink} strokeWidth={0.4} fill="none" strokeLinecap="round" opacity={0.4} />
      <path d="M22 46 C 26 45 28 44 30 42" stroke={ink} strokeWidth={0.35} fill="none" strokeLinecap="round" opacity={0.35} />
    </svg>
  );
};
