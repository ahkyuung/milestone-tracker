interface IconProps {
  color: string;
  active: boolean;
}

export const TabIconToday = ({ color, active }: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="4.5" stroke={color} strokeWidth="1.5" fill={active ? color : "none"} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      const x1 = 11 + Math.cos(rad) * 7.5;
      const y1 = 11 + Math.sin(rad) * 7.5;
      const x2 = 11 + Math.cos(rad) * 9.5;
      const y2 = 11 + Math.sin(rad) * 9.5;
      return (
        <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      );
    })}
  </svg>
);

export const TabIconGarden = ({ color, active }: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path d="M11 12 C 6 10, 5 6, 6 4 C 9 5, 11 8, 11 12 Z" fill={active ? color : "none"} stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M11 12 C 16 10, 17 6, 16 4 C 13 5, 11 8, 11 12 Z" fill={active ? color : "none"} stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
    <line x1="11" y1="12" x2="11" y2="16" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
    <path d="M5 16 L 17 16 L 15.5 19 L 6.5 19 Z" fill={active ? color : "none"} stroke={color} strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

export const TabIconFlag = ({ color, active }: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path d="M5 3 L 5 20" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M5 3 L 17 3 L 14.5 7 L 17 11 L 5 11 Z" fill={active ? color : "none"} stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

export const TabIconCal = ({ color, active }: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <rect x="3" y="5" width="16" height="14" rx="2" stroke={color} strokeWidth="1.5" fill={active ? color : "none"} />
    <line x1="3" y1="9" x2="19" y2="9" stroke={active ? "#fff" : color} strokeWidth="1.5" />
    <line x1="7" y1="3" x2="7" y2="6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <line x1="15" y1="3" x2="15" y2="6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    {active && <circle cx="11" cy="14" r="2" fill="#fff" />}
  </svg>
);

export const TabIconBars = ({ color, active }: IconProps) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <rect x="4" y="12" width="3" height="6" rx="0.5" fill={active ? color : "none"} stroke={color} strokeWidth="1.5" />
    <rect x="9.5" y="8" width="3" height="10" rx="0.5" fill={active ? color : "none"} stroke={color} strokeWidth="1.5" />
    <rect x="15" y="4" width="3" height="14" rx="0.5" fill={active ? color : "none"} stroke={color} strokeWidth="1.5" />
  </svg>
);
