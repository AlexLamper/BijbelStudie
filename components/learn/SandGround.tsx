/** The two low sand hills at the foot of a study page. Lies still in its positioned parent. */
export default function SandGround({ height = 150 }: { height?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 140"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 block w-full"
      style={{ height }}
    >
      <path d="M0 46 C 200 10 380 60 620 38 S 1000 8 1200 44 V140 H0Z" fill="#F4C95D" opacity=".12" />
      <path d="M0 92 C 240 62 420 110 700 86 S 1050 66 1200 96 V140 H0Z" fill="#F4C95D" opacity=".18" />
    </svg>
  );
}
