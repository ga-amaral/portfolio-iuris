/**
 * Ondas de luz azul animadas (SVG + CSS). O desenho é repetido duas vezes
 * lado a lado e a faixa desliza -50%, então o loop é contínuo e só usa transform.
 * Com prefers-reduced-motion as ondas ficam paradas.
 */
const PATHS = [
  { d: "M0 220 C 240 120, 480 320, 720 220 S 1200 120, 1440 220", w: 2.2, o: 0.9 },
  { d: "M0 250 C 260 160, 470 340, 720 250 S 1180 160, 1440 250", w: 1.4, o: 0.6 },
  { d: "M0 280 C 230 200, 500 360, 720 280 S 1210 200, 1440 280", w: 1, o: 0.45 },
  { d: "M0 190 C 250 90, 460 300, 720 190 S 1190 90, 1440 190", w: 1, o: 0.35 },
];

function WaveSet({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 1440 440"
      preserveAspectRatio="none"
      className="h-full w-1/2 shrink-0"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`wg-${id}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#1d4ed8" stopOpacity="0.2" />
          <stop offset="0.35" stopColor="#3b7bff" stopOpacity="1" />
          <stop offset="0.65" stopColor="#7fb0ff" stopOpacity="1" />
          <stop offset="1" stopColor="#1d4ed8" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {PATHS.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill="none"
          stroke={`url(#wg-${id})`}
          strokeWidth={p.w}
          strokeOpacity={p.o}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

export function LightWaves({
  className = "",
  speed = "38s",
  idPrefix = "",
}: {
  className?: string;
  speed?: string;
  /** Diferencia os IDs dos degradês quando há mais de um grupo de ondas na página. */
  idPrefix?: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* brilho difuso (camada borrada, estática) */}
      <div className="absolute inset-0 opacity-70 blur-[18px]">
        <div className="wave-track flex h-full w-[200%]" style={{ ["--wave-speed" as string]: speed }}>
          <WaveSet id={`${idPrefix}blur-a`} />
          <WaveSet id={`${idPrefix}blur-b`} />
        </div>
      </div>
      {/* linhas nítidas */}
      <div className="absolute inset-0">
        <div className="wave-track flex h-full w-[200%]" style={{ ["--wave-speed" as string]: speed }}>
          <WaveSet id={`${idPrefix}sharp-a`} />
          <WaveSet id={`${idPrefix}sharp-b`} />
        </div>
      </div>
    </div>
  );
}
