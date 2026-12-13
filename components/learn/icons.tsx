/** The two path icons lucide does not have, drawn as in the design. */
type Props = { size?: number; className?: string };

export function ChestIcon({ size = 24, className }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="9" width="18" height="11" rx="2" />
      <path d="M3 13h18M5 9a7 5 0 0114 0M12 12v3" />
    </svg>
  );
}

export function CrownIcon({ size = 24, className }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z" />
    </svg>
  );
}
