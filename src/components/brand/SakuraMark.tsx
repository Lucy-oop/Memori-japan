// Five-petal sakura: peach at the top deepening to terracotta at the bottom,
// with a muted sage centre — matches logo.png.
const PETAL =
  "M0 -7 C-9 -10 -19 -24 -16 -38 L-7 -44 L0 -37 L7 -44 L16 -38 C19 -24 9 -10 0 -7 Z";

const PETAL_FILLS = ["#F6BC9C", "#E99B77", "#D3734F", "#D97E5C", "#F3B191"];

export function SakuraMark({
  size = 40,
  className,
  title = "Memori",
}: {
  size?: number;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={title}
    >
      {PETAL_FILLS.map((fill, i) => (
        <path key={i} d={PETAL} fill={fill} transform={`rotate(${i * 72})`} />
      ))}
      <circle r="5.5" fill="#8FA996" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <SakuraMark size={32} title="" />
      <span className="font-serif-jp text-2xl font-semibold tracking-tight text-ink">Memori</span>
    </span>
  );
}
