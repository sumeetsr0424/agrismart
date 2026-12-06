import { useState } from 'react';

export function BarChart({ data = [], height = 210, unit = '', barColor = '#183D32', accentColor = '#D7F36A' }) {
  const [hovered, setHovered] = useState(null);
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <div style={{ width: '100%' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.max(data.length, 1)}, 1fr)`,
          gap: 10,
          alignItems: 'end',
          height,
          padding: '24px 8px 8px',
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        {data.map((item, idx) => {
          const pct = Math.max(8, Math.round((item.value / maxVal) * 100));
          const isHover = hovered === idx;
          return (
            <div
              key={item.label}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                height: '100%',
                position: 'relative',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  marginBottom: 6,
                  color: isHover ? 'var(--text-primary)' : 'var(--text-muted)',
                  transition: 'color 150ms ease',
                }}
              >
                {unit}{item.value.toLocaleString('en-IN')}
              </div>
              <div
                style={{
                  width: '100%',
                  maxWidth: 42,
                  height: `${pct}%`,
                  borderRadius: '10px 10px 4px 4px',
                  background: isHover ? accentColor : barColor,
                  border: isHover ? '1px solid #102C29' : '1px solid transparent',
                  transition: 'all 200ms ease',
                }}
              />
            </div>
          );
        })}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.max(data.length, 1)}, 1fr)`,
          gap: 10,
          paddingTop: 8,
          textAlign: 'center',
        }}
      >
        {data.map((item) => (
          <div key={item.label} style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export function LineTrendChart({ data = [], height = 210, unit = '', stroke = '#183D32' }) {
  const [activeIdx, setActiveIdx] = useState(null);
  if (!data.length) return null;

  const width = 460;
  const padX = 28;
  const padY = 26;
  const values = data.map((d) => d.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const span = Math.max(maxVal - minVal, 1);

  const points = data.map((d, i) => {
    const x = padX + (i / Math.max(data.length - 1, 1)) * (width - padX * 2);
    const y = height - padY - ((d.value - minVal) / span) * (height - padY * 2);
    return { x, y, ...d };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPoints = `${points[0].x},${height - padY} ${polyline} ${points[points.length - 1].x},${height - padY}`;

  return (
    <div style={{ width: '100%' }}>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
        <defs>
          <linearGradient id="agriLineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D7F36A" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#D7F36A" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <line x1={padX} y1={height - padY} x2={width - padX} y2={height - padY} stroke="var(--border-color)" strokeWidth="1" />
        <polygon points={areaPoints} fill="url(#agriLineGrad)" />
        <polyline fill="none" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" points={polyline} />
        {points.map((p, idx) => (
          <g
            key={p.label}
            onMouseEnter={() => setActiveIdx(idx)}
            onMouseLeave={() => setActiveIdx(null)}
            style={{ cursor: 'pointer' }}
          >
            <circle cx={p.x} cy={p.y} r={activeIdx === idx ? 7 : 5} fill="#D7F36A" stroke="#102C29" strokeWidth="2.5" />
            <text
              x={p.x}
              y={p.y - 12}
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="var(--text-primary)"
            >
              {unit}{p.value.toLocaleString('en-IN')}
            </text>
            <text
              x={p.x}
              y={height - 6}
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="var(--text-muted)"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
