import { useId } from "react";
import { PLANT_VARIANTS, type PlantVariant } from "./variants";

interface PotSvgProps {
  variant: PlantVariant;
  size?: number;
}

export const PotSvg = ({ variant, size = 110 }: PotSvgProps) => {
  const V = PLANT_VARIANTS[variant];
  const ink = "#5a4720";
  const uid = useId();

  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 110 80" style={{ overflow: "visible" }}>
      <defs>
        <filter id={`${uid}-soft`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="0.5" />
        </filter>
      </defs>
      <g filter={`url(#${uid}-soft)`}>
        <path d="M11 18 L 99 18 L 89 76 L 21 76 Z" fill={V.pot} opacity={0.18} />
      </g>
      <path d="M14 20 L 96 20 L 86 73 L 24 73 Z" fill={V.pot} opacity={0.78} />
      <path d="M55 20 L 96 20 L 86 73 L 55 73 Z" fill={V.potDeep} opacity={0.18} />
      <path d="M24 60 L 86 60 L 86 73 L 24 73 Z" fill={V.potDeep} opacity={0.28} />
      <path d="M18 24 L 38 24 L 36 60 L 22 60 Z" fill="#fff" opacity={0.22} />
      <path d="M14 20 L 96 20 L 86 73 L 24 73 Z" fill="none" stroke={ink} strokeWidth={0.7} strokeLinejoin="round" opacity={0.6} />
      <ellipse cx="55" cy="20" rx="42" ry="4" fill="none" stroke={ink} strokeWidth={0.7} opacity={0.6} />
      <ellipse cx="55" cy="20" rx="42" ry="4" fill={V.pot} opacity={0.4} />
      <g opacity={0.18}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={66 + i * 4} y1={26 + i * 0.5} x2={78 + i * 2} y2={68 + i * 0.5} stroke={ink} strokeWidth={0.4} />
        ))}
      </g>
      <ellipse cx="55" cy="20" rx="36" ry="2.5" fill="#3a2810" opacity={0.85} />
      {[
        { x: 30, y: 19.5 }, { x: 40, y: 20.5 }, { x: 50, y: 19 },
        { x: 60, y: 20.5 }, { x: 70, y: 19.5 }, { x: 80, y: 20.5 },
      ].map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={0.5} fill="#1a1208" opacity={0.6} />
      ))}
    </svg>
  );
};
