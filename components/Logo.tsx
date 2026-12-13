// REAXYN logo mark (vectorised from the company logo).
export function Logo({ height = 34, color = 'currentColor', dotColor, title }: {
  height?: number; color?: string; dotColor?: string; title?: string;
}) {
  const dots = dotColor ?? color;
  return (
    <svg height={height} width={(height * 160) / 116} viewBox="0 0 160 116" fill="none" stroke={color}
      strokeWidth={height < 60 ? 7 : 5} strokeLinejoin="round" strokeLinecap="round"
      role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <polyline points="54,52 54,22 80,7 106,22 106,52" />
      <polygon points="54,22 28,13 8,37 26,60 54,52" />
      <polygon points="106,22 132,13 152,37 134,60 106,52" />
      <line x1="54" y1="52" x2="68.7" y2="60.5" />
      <line x1="106" y1="52" x2="91.3" y2="60.5" />
      <line x1="72.9" y1="77.9" x2="57" y2="102" />
      <line x1="87.1" y1="77.9" x2="103" y2="102" />
      <circle cx="80" cy="67" r="13" />
      <g fill={dots} stroke="none">
        <circle cx="54" cy="52" r="8" /><circle cx="106" cy="52" r="8" />
        <circle cx="57" cy="102" r="8" /><circle cx="103" cy="102" r="8" />
      </g>
    </svg>
  );
}
