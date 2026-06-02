export function Step4Revenue() {
  return (
    <svg viewBox="0 0 280 500" fill="none" className="w-full h-full">
      <rect x="20" y="40" width="240" height="160" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      <text x="36" y="62" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="system-ui">Revenue Growth</text>

      <defs>
        <linearGradient id="g4" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M36 170 Q56 160 76 150 Q96 130 116 110 Q136 85 156 70 Q176 50 196 40 Q216 32 236 28 L236 190 L36 190 Z" fill="url(#g4)" opacity="0.12" />
      <polyline points="36,170 76,150 116,110 156,70 196,40 236,28" stroke="#22c55e" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      <text x="36" y="220" fill="#22c55e" fontSize="24" fontWeight="700" fontFamily="system-ui">$1.2M</text>
      <text x="96" y="220" fill="rgba(255,255,255,0.3)" fontSize="10" fontFamily="system-ui">revenue</text>

      <rect x="20" y="240" width="240" height="1" rx="0.5" fill="rgba(255,255,255,0.05)" />

      <rect x="20" y="260" width="112" height="56" rx="6" fill="rgba(34,197,94,0.06)" stroke="rgba(34,197,94,0.12)" strokeWidth="0.5" />
      <text x="30" y="278" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="system-ui">Conversion Rate</text>
      <text x="30" y="300" fill="#22c55e" fontSize="16" fontWeight="700" fontFamily="system-ui">4.8%</text>
      <text x="76" y="300" fill="rgba(34,197,94,0.5)" fontSize="9" fontFamily="system-ui">+340%</text>

      <rect x="148" y="260" width="112" height="56" rx="6" fill="rgba(59,130,246,0.06)" stroke="rgba(59,130,246,0.12)" strokeWidth="0.5" />
      <text x="158" y="278" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="system-ui">Lead Value</text>
      <text x="158" y="300" fill="#3b82f6" fontSize="16" fontWeight="700" fontFamily="system-ui">$86</text>
      <text x="196" y="300" fill="rgba(59,130,246,0.5)" fontSize="9" fontFamily="system-ui">+210%</text>

      <rect x="20" y="340" width="240" height="1" rx="0.5" fill="rgba(255,255,255,0.05)" />

      <text x="28" y="364" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="system-ui">Funnel Performance</text>

      <rect x="28" y="380" width="200" height="6" rx="3" fill="rgba(255,255,255,0.04)" />
      <rect x="28" y="380" width="188" height="6" rx="3" fill="#3b82f6" opacity="0.5" />
      <text x="236" y="386" fill="#3b82f6" fontSize="8" opacity="0.7" fontFamily="system-ui">94%</text>

      <rect x="48" y="398" width="180" height="6" rx="3" fill="rgba(255,255,255,0.04)" />
      <rect x="48" y="398" width="148" height="6" rx="3" fill="#8b5cf6" opacity="0.5" />
      <text x="236" y="404" fill="#8b5cf6" fontSize="8" opacity="0.7" fontFamily="system-ui">74%</text>

      <rect x="68" y="416" width="160" height="6" rx="3" fill="rgba(255,255,255,0.04)" />
      <rect x="68" y="416" width="108" height="6" rx="3" fill="#22c55e" opacity="0.5" />
      <text x="236" y="422" fill="#22c55e" fontSize="8" opacity="0.7" fontFamily="system-ui">54%</text>

      <text x="28" y="446" fill="rgba(255,255,255,0.25)" fontSize="7" fontFamily="system-ui">Impressions → Clicks → Conversions</text>

      <rect x="28" y="454" width="64" height="20" rx="4" fill="rgba(255,255,255,0.04)" />
      <text x="33" y="467" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">$1.2M</text>
    </svg>
  )
}
