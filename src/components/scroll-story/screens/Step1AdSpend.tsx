export function Step1AdSpend() {
  return (
    <svg viewBox="0 0 280 500" fill="none" className="w-full h-full">
      <rect x="20" y="40" width="240" height="32" rx="6" fill="rgba(255,255,255,0.06)" />
      <rect x="36" y="50" width="80" height="12" rx="3" fill="rgba(59,130,246,0.5)" />
      <rect x="200" y="48" width="40" height="16" rx="4" fill="rgba(59,130,246,0.2)" />

      <rect x="20" y="90" width="112" height="16" rx="4" fill="rgba(255,255,255,0.08)" />
      <rect x="152" y="90" width="108" height="16" rx="4" fill="rgba(255,255,255,0.08)" />

      <rect x="20" y="130" width="240" height="1" rx="0.5" fill="rgba(255,255,255,0.06)" />

      {[
        { x: 24, w: 48, h: 22, top: 150 },
        { x: 24, w: 36, h: 22, top: 187 },
        { x: 24, w: 52, h: 22, top: 224 },
        { x: 24, w: 40, h: 22, top: 261 },
      ].map((row, i) => (
        <g key={i}>
          <rect x={row.x} y={row.top} width="12" height="12" rx="6" fill={i === 0 ? '#22c55e' : '#a1a1aa'} />
          <rect x={row.x + 22} y={row.top + 1} width={row.w} height="10" rx="3" fill="rgba(255,255,255,0.06)" />
          <rect x={200} y={row.top} width="56" height="12" rx="3" fill="rgba(255,255,255,0.04)" />
        </g>
      ))}

      <rect x="20" y="300" width="240" height="1" rx="0.5" fill="rgba(255,255,255,0.06)" />

      <text x="28" y="339" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="system-ui">Daily Spend</text>
      <text x="28" y="365" fill="#fff" fontSize="18" fontWeight="700" fontFamily="system-ui">$12,480</text>

      {[0, 1, 2].map((i) => (
        <rect key={i} x={28 + i * 22} y={385} width="18" height={15 + i * 20} rx="3" fill="rgba(59,130,246,0.3)" />
      ))}
      {[3, 4, 5, 6].map((i) => (
        <rect key={i} x={94 + (i - 3) * 22} y={375} width="18" height={25 + i * 12} rx="3" fill="rgba(139,92,246,0.3)" />
      ))}

      <rect x="28" y="440" width="224" height="1" rx="0.5" fill="rgba(255,255,255,0.04)" />

      <rect x="28" y="454" width="64" height="20" rx="4" fill="rgba(255,255,255,0.04)" />
      <text x="33" y="467" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">3 Campaigns</text>
      <rect x="100" y="454" width="64" height="20" rx="4" fill="rgba(255,255,255,0.04)" />
      <text x="105" y="467" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">24 Active</text>
    </svg>
  )
}
