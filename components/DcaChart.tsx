import type { DcaPoint } from "@/lib/dca";

export default function DcaChart({ points }: { points: DcaPoint[] }) {
  if (points.length < 2) return null;
  const W = 640, H = 220, PAD = 4;
  const t0 = points[0].t, t1 = points[points.length - 1].t;
  const max = Math.max(...points.map((p) => Math.max(p.value, p.invested))) || 1;
  const x = (t: number) => PAD + ((t - t0) / (t1 - t0 || 1)) * (W - 2 * PAD);
  const y = (v: number) => H - PAD - (v / max) * (H - 2 * PAD);
  const line = (k: "value" | "invested") => points.map((p, i) => `${i ? "L" : "M"}${x(p.t).toFixed(1)},${y(p[k]).toFixed(1)}`).join("");
  const area = `${line("value")}L${x(t1)},${H - PAD}L${x(t0)},${H - PAD}Z`;
  const year = (t: number) => new Date(t * 1000).getUTCFullYear();

  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="Portfolio value versus amount invested over time">
        <path d={area} fill="var(--accent)" opacity="0.12" />
        <path d={line("invested")} fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
        <path d={line("value")} fill="none" stroke="var(--accent)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <figcaption>
        <span><i className="sw accent" /> Portfolio value</span>
        <span><i className="sw dash" /> Total invested</span>
        <span className="range">{year(t0)} – {year(t1)}</span>
      </figcaption>
    </figure>
  );
}
