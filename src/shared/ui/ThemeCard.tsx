import { useId } from "react";
import type { ReactNode } from "react";

interface ThemeCardProps {
  children: ReactNode;
  className?: string;
  soft?: boolean;
}

export const ThemeCard = ({ children, className = "", soft = false }: ThemeCardProps) => {
  const uid = useId();

  return (
    <div
      className={`relative overflow-hidden rounded-[18px] ${className}`}
      style={{
        background: soft
          ? "radial-gradient(ellipse at 18% 12%, var(--surface) 0%, var(--surface-soft) 100%)"
          : "radial-gradient(ellipse at 18% 12%, #fdf8e0 0%, var(--surface) 70%, var(--surface-soft) 100%)",
        border: "0.5px solid color-mix(in srgb, var(--ink) 10%, transparent)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.55), 0 1px 1px rgba(58,47,28,0.03), 0 6px 14px rgba(58,47,28,0.06)",
      }}
    >
      {/* watercolor stain lower-right */}
      <svg
        className="absolute -bottom-0.5 -right-0.5 pointer-events-none opacity-50"
        width="34"
        height="34"
        viewBox="0 0 34 34"
      >
        <defs>
          <filter id={`${uid}-blur`}>
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>
        <g filter={`url(#${uid}-blur)`}>
          <ellipse cx="22" cy="22" rx="14" ry="10" fill="var(--accent-soft)" opacity="0.6" />
        </g>
      </svg>
      {/* pencil tick top-left */}
      <svg
        className="absolute top-1 left-1.5 pointer-events-none opacity-18"
        width="14"
        height="14"
        viewBox="0 0 14 14"
      >
        <path
          d="M 1 4 Q 4 2, 7 4 T 13 4"
          stroke="var(--ink)"
          strokeWidth="0.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <div className="relative z-[1]">{children}</div>
    </div>
  );
};
