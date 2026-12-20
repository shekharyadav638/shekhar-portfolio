import { makeWaves } from "@/lib/waves";
import { cn } from "@/lib/cn";

/**
 * Generated project cover: a unique waveform "signature" per project,
 * drawn with theme colours. Used until real screenshots are added.
 */
export function SignalCover({
  seed,
  label,
  className,
  lines = 16,
}: {
  seed: number;
  label?: string;
  className?: string;
  lines?: number;
}) {
  const W = 800;
  const H = 560;
  const { paths, signalIndex } = makeWaves({ seed, width: W, height: H, lines, amplitude: 0.09 });
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={cn("block size-full", className)}
      aria-hidden="true"
    >
      <rect width={W} height={H} fill="var(--bg-elev)" />
      <g stroke="var(--line-strong)" strokeWidth="1">
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1={W * f} x2={W * f} y1="0" y2={H} strokeDasharray="2 6" opacity="0.6" />
        ))}
      </g>
      <g fill="none" strokeWidth="1.4" strokeLinecap="round">
        {paths.map((d, i) =>
          i === signalIndex ? null : <path key={i} d={d} stroke="var(--fg)" opacity={0.22} />,
        )}
        <path
          d={paths[signalIndex]}
          stroke="var(--accent)"
          strokeWidth="2.6"
          pathLength={1}
          className="signal-path"
        />
      </g>
      {label ? (
        <text
          x="24"
          y={H - 24}
          fill="var(--muted)"
          fontFamily="var(--font-geist-mono), monospace"
          fontSize="16"
          letterSpacing="2"
        >
          {label}
        </text>
      ) : null}
    </svg>
  );
}
