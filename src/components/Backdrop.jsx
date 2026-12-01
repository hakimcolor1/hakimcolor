/* Business backdrop: navy graph-paper grid, a rising bar chart and a growth line,
   with two soft light washes in the site's two colours (green and blue). */
const G = '#22C55E';
const B = '#3B82F6';

const BARS = [18, 26, 22, 34, 30, 42, 38, 52, 48, 60, 58, 72];
const LINE = [70, 64, 66, 56, 58, 48, 50, 38, 40, 28, 24, 12];

export default function Backdrop() {
  const w = 1200;
  const h = 400;
  const step = w / BARS.length;
  const pts = LINE.map((y, i) => `${i * step + step / 2},${(y / 100) * h}`);
  const line = `M${pts.join(' L')}`;
  const area = `${line} L${w - step / 2},${h} L${step / 2},${h} Z`;

  return (
    <div className="backdrop" aria-hidden>
      <div className="gridlines" />

      <div className="blob" style={{ width: '40vw', height: '40vw', left: '-10vw', top: '-12vw', background: G }} />
      <div
        className="blob"
        style={{ width: '40vw', height: '40vw', right: '-12vw', top: '20vh', background: B, animationDelay: '-10s' }}
      />

      <svg
        className="absolute bottom-0 left-0 h-[55vh] w-full opacity-[0.16]"
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="bd-bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={B} stopOpacity="0.9" />
            <stop offset="1" stopColor={B} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bd-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={G} stopOpacity="0.55" />
            <stop offset="1" stopColor={G} stopOpacity="0" />
          </linearGradient>
        </defs>
        {BARS.map((v, i) => (
          <rect
            key={i}
            x={i * step + step * 0.22}
            y={h - (v / 100) * h}
            width={step * 0.56}
            height={(v / 100) * h}
            rx="6"
            fill="url(#bd-bar)"
          />
        ))}
        <path d={area} fill="url(#bd-area)" />
        <path d={line} fill="none" stroke={G} strokeWidth="3" vectorEffect="non-scaling-stroke" />
        {pts.map((p, i) => {
          const [cx, cy] = p.split(',');
          return <circle key={i} cx={cx} cy={cy} r="5" fill={G} />;
        })}
      </svg>
    </div>
  );
}
