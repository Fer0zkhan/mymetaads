export function Step3Strategy() {
  return (
    <svg viewBox="0 0 280 500" fill="none" className="w-full h-full">
      <text x="28" y="56" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="system-ui">Audience Segments</text>

      <circle cx="46" cy="90" r="18" fill="rgba(59,130,246,0.15)" stroke="rgba(59,130,246,0.3)" strokeWidth="0.5" />
      <text x="37" y="94" fill="#3b82f6" fontSize="10" fontWeight="700" fontFamily="system-ui">M</text>
      <text x="56" y="96" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">25–35</text>

      <circle cx="46" cy="132" r="18" fill="rgba(139,92,246,0.15)" stroke="rgba(139,92,246,0.3)" strokeWidth="0.5" />
      <text x="37" y="136" fill="#8b5cf6" fontSize="10" fontWeight="700" fontFamily="system-ui">F</text>
      <text x="56" y="138" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">30–45</text>

      <circle cx="46" cy="174" r="18" fill="rgba(6,182,212,0.15)" stroke="rgba(6,182,212,0.3)" strokeWidth="0.5" />
      <text x="37" y="178" fill="#06b6d4" fontSize="10" fontWeight="700" fontFamily="system-ui">B</text>
      <text x="56" y="180" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">All Genders</text>

      <rect x="20" y="200" width="240" height="1" rx="0.5" fill="rgba(255,255,255,0.05)" />

      <text x="28" y="224" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="system-ui">Creative Concepts</text>

      <rect x="20" y="240" width="72" height="80" rx="6" fill="rgba(59,130,246,0.06)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      <rect x="24" y="248" width="64" height="40" rx="4" fill="rgba(59,130,246,0.15)" />
      <text x="34" y="270" fill="#3b82f6" fontSize="8" fontFamily="system-ui">▶</text>
      <text x="28" y="302" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">Video A</text>

      <rect x="104" y="240" width="72" height="80" rx="6" fill="rgba(139,92,246,0.06)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      <rect x="108" y="248" width="64" height="40" rx="4" fill="rgba(139,92,246,0.15)" />
      <text x="118" y="270" fill="#8b5cf6" fontSize="8" fontFamily="system-ui">▶</text>
      <text x="108" y="302" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">Image B</text>

      <rect x="188" y="240" width="72" height="80" rx="6" fill="rgba(6,182,212,0.06)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      <rect x="192" y="248" width="64" height="40" rx="4" fill="rgba(6,182,212,0.15)" />
      <text x="202" y="270" fill="#06b6d4" fontSize="8" fontFamily="system-ui">▶</text>
      <text x="192" y="302" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">Carousel</text>

      <rect x="20" y="340" width="240" height="1" rx="0.5" fill="rgba(255,255,255,0.05)" />

      <text x="28" y="364" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="system-ui">Strategy Stack</text>

      {['Lookalike 1%', 'Retargeting', 'Prospecting'].map((label, i) => (
        <g key={i}>
          <rect x={20 + i * 82} y={380} width={74} height="28" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          <text x={20 + i * 82 + 8} y={397} fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">{label}</text>
        </g>
      ))}

      <rect x="28" y="454" width="64" height="20" rx="4" fill="rgba(255,255,255,0.04)" />
      <text x="33" y="467" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">5 Concepts</text>
    </svg>
  )
}
