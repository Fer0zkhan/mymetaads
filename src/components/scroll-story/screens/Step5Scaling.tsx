export function Step5Scaling() {
  return (
    <svg viewBox="0 0 280 500" fill="none" className="w-full h-full">
      <text x="28" y="56" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="system-ui">Scale Projection</text>

      <defs>
        <linearGradient id="g5" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path d="M36 180 Q76 160 116 130 Q156 90 196 60 Q216 40 236 20 L236 200 L36 200 Z" fill="url(#g5)" opacity="0.08" />
      <polyline points="36,180 76,160 116,130 156,90 196,60 236,20" stroke="url(#g5)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 3" />

      <rect x="20" y="90" width="240" height="1" rx="0.5" fill="rgba(255,255,255,0.05)" />

      <rect x="20" y="110" width="74" height="56" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      <text x="28" y="128" fill="rgba(255,255,255,0.35)" fontSize="8" fontFamily="system-ui">Impressions</text>
      <text x="28" y="150" fill="#fff" fontSize="14" fontWeight="700" fontFamily="system-ui">2.4M</text>

      <rect x="103" y="110" width="74" height="56" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      <text x="111" y="128" fill="rgba(255,255,255,0.35)" fontSize="8" fontFamily="system-ui">ROAS</text>
      <text x="111" y="150" fill="#22c55e" fontSize="14" fontWeight="700" fontFamily="system-ui">12.3x</text>

      <rect x="186" y="110" width="74" height="56" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      <text x="194" y="128" fill="rgba(255,255,255,0.35)" fontSize="8" fontFamily="system-ui">Revenue</text>
      <text x="194" y="150" fill="#3b82f6" fontSize="14" fontWeight="700" fontFamily="system-ui">$5M</text>

      <rect x="20" y="190" width="240" height="1" rx="0.5" fill="rgba(255,255,255,0.05)" />

      <text x="28" y="214" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="system-ui">Growth Ladder</text>

      {[
        { label: 'Phase 1', val: '$50K', active: true },
        { label: 'Phase 2', val: '$120K', active: true },
        { label: 'Phase 3', val: '$300K', active: true },
        { label: 'Phase 4', val: '$750K', active: false },
        { label: 'Phase 5', val: '$2M', active: false },
      ].map((phase, i) => (
        <g key={i}>
          <rect x={20 + i * 48} y={232} width={44} height={56} rx="6" fill={phase.active ? 'rgba(59,130,246,0.08)' : 'rgba(255,255,255,0.02)'} stroke={phase.active ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.04)'} strokeWidth="0.5" />
          <text x={20 + i * 48 + 6} y={252} fill={phase.active ? '#3b82f6' : 'rgba(255,255,255,0.3)'} fontSize="8" fontFamily="system-ui">{phase.label}</text>
          <text x={20 + i * 48 + 6} y={274} fill={phase.active ? '#fff' : 'rgba(255,255,255,0.3)'} fontSize="12" fontWeight="700" fontFamily="system-ui">{phase.val}</text>
        </g>
      ))}

      <rect x="20" y="310" width="240" height="1" rx="0.5" fill="rgba(255,255,255,0.05)" />

      <text x="28" y="336" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="system-ui">Projected Monthly</text>

      <rect x="28" y="355" width="224" height="6" rx="3" fill="rgba(255,255,255,0.04)" />
      <rect x="28" y="355" width="196" height="6" rx="3" fill="url(#g5)" opacity="0.6" />
      <text x="230" y="360" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">87%</text>

      <rect x="28" y="375" width="224" height="24" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      <text x="40" y="391" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="system-ui">Next milestone:</text>
      <text x="172" y="391" fill="#3b82f6" fontSize="10" fontWeight="700" fontFamily="system-ui">$2M MRR</text>

      <rect x="28" y="454" width="64" height="20" rx="4" fill="rgba(255,255,255,0.04)" />
      <text x="33" y="467" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">Scaling</text>
    </svg>
  )
}
