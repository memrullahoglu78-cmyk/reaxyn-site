export function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" aria-hidden="true">
      <polygon points="17,2 30,9.5 30,24.5 17,32 4,24.5 4,9.5" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
      <circle cx="17" cy="17" r="4.5" fill="currentColor" />
    </svg>
  );
}
