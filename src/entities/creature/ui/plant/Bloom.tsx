import { useId } from "react";

interface BloomProps {
  color: string;
  ink?: string;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const Bloom = ({ color, ink = "#5a4720", size = 14, className, style }: BloomProps) => {
  const uid = useId();

  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} style={{ overflow: "visible", ...style }}>
      <defs>
        <filter id={`${uid}-soft`}>
          <feGaussianBlur stdDeviation="0.4" />
        </filter>
      </defs>
      <g filter={`url(#${uid}-soft)`}>
        <circle cx="8" cy="8" r="6" fill={color} opacity={0.25} />
      </g>
      <circle cx="8" cy="8" r="4.5" fill={color} opacity={0.7} />
      <circle cx="8" cy="8" r="4" fill="none" stroke={ink} strokeWidth={0.55} opacity={0.6} />
      <circle cx="8" cy="8" r="1.2" fill={ink} opacity={0.8} />
    </svg>
  );
};
