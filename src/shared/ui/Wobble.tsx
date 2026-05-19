interface WobbleProps {
  width?: number;
  color?: string;
  strokeWidth?: number;
}

export const Wobble = ({ width = 60, color = "var(--accent-deep)", strokeWidth = 0.8 }: WobbleProps) => (
  <svg width={width} height="6" viewBox={`0 0 ${width} 6`} className="block overflow-visible">
    <path
      d={`M 2 3 Q ${width * 0.18} 0.8, ${width * 0.35} 3 T ${width * 0.65} 3 T ${width - 2} 3`}
      stroke={color}
      strokeWidth={strokeWidth}
      fill="none"
      strokeLinecap="round"
      opacity={0.7}
    />
  </svg>
);
