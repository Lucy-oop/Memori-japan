export function ProgressRing({
  done,
  total,
  label,
  size = 56,
}: {
  done: number;
  total: number;
  label: string;
  size?: number;
}) {
  const stroke = 5;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const ratio = total > 0 ? Math.min(done / total, 1) : 0;

  return (
    <div
      role="img"
      aria-label={label}
      className="relative grid shrink-0 place-items-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-hairline" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - ratio)}
          className="stroke-terracotta transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <span className="tabular absolute text-xs font-bold text-ink">
        {done}/{total}
      </span>
    </div>
  );
}
