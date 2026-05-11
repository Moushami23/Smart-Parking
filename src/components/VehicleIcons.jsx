export const VehicleIcons = {
  CAR: ({ size = 28, color = '#1a2340' }) => (
    <svg width={size} height={size} viewBox="0 0 40 28" fill="none">
      <rect x="4" y="8" width="32" height="14" rx="4" fill={color} />
      <rect x="8" y="4" width="24" height="10" rx="3" fill={color} />
      <circle cx="10" cy="23" r="4" fill={color} />
      <circle cx="30" cy="23" r="4" fill={color} />
      <rect x="2" y="14" width="6" height="5" rx="1" fill={color} opacity="0.5" />
      <rect x="32" y="14" width="6" height="5" rx="1" fill={color} opacity="0.5" />
    </svg>
  ),

  BIKE: ({ size = 28, color = '#1a2340' }) => (
    <svg width={size} height={size} viewBox="0 0 40 28" fill="none">
      <circle cx="10" cy="20" r="6" stroke={color} strokeWidth="2.5" fill="none" />
      <circle cx="30" cy="20" r="6" stroke={color} strokeWidth="2.5" fill="none" />
      <path d="M10 20 L20 8 L30 20" stroke={color} strokeWidth="2.5" fill="none" />
      <path d="M20 8 L24 14" stroke={color} strokeWidth="2" />
    </svg>
  ),

  TRUCK: ({ size = 28, color = '#1a2340' }) => (
    <svg width={size} height={size} viewBox="0 0 44 28" fill="none">
      <rect x="2" y="8" width="28" height="16" rx="2" fill={color} />
      <path d="M30 12 L42 12 L42 24 L30 24 Z" fill={color} opacity="0.8" />
      <circle cx="9" cy="25" r="3.5" fill={color} />
      <circle cx="23" cy="25" r="3.5" fill={color} />
      <circle cx="37" cy="25" r="3.5" fill={color} />
    </svg>
  ),
}
