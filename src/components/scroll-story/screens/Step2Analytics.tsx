export function Step2Analytics() {
  return (
    <svg viewBox="0 0 280 500" fill="none" className="w-full h-full">
      <rect x="20" y="40" width="240" height="140" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      <text x="36" y="62" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="system-ui">ROAS Trend</text>
      <polyline points="36,140 76,130 116,110 156,100 196,75 236,60" stroke="#3b82f6" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 140 Q56 133 76 130 Q96 122 116 110 Q136 105 156 100 Q176 88 196 75 Q216 68 236 60 L236 160 L36 160 Z" fill="url(#g2)" opacity="0.15" />
      <defs>
        <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
        </linearGradient>
      </defs>

      <text x="36" y="195" fill="#fff" fontSize="20" fontWeight="700" fontFamily="system-ui">8.4x</text>
      <text x="82" y="195" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="system-ui">avg ROAS</text>

      <rect x="20" y="220" width="240" height="1" rx="0.5" fill="rgba(255,255,255,0.05)" />

      <rect x="20" y="240" width="112" height="56" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      <text x="30" y="258" fill="rgba(255,255,255,0.35)" fontSize="8" fontFamily="system-ui">CPA</text>
      <text x="30" y="280" fill="#22c55e" fontSize="16" fontWeight="700" fontFamily="system-ui">$24</text>
      <text x="56" y="280" fill="rgba(34,197,94,0.5)" fontSize="9" fontFamily="system-ui">-62%</text>

      <rect x="148" y="240" width="112" height="56" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      <text x="158" y="258" fill="rgba(255,255,255,0.35)" fontSize="8" fontFamily="system-ui">CTR</text>
      <text x="158" y="280" fill="#3b82f6" fontSize="16" fontWeight="700" fontFamily="system-ui">3.4%</text>
      <text x="190" y="280" fill="rgba(59,130,246,0.5)" fontSize="9" fontFamily="system-ui">+120%</text>

      <rect x="20" y="310" width="240" height="1" rx="0.5" fill="rgba(255,255,255,0.05)" />

      <text x="28" y="336" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="system-ui">A/B Test Results</text>

      <rect x="20" y="350" width="240" height="40" rx="6" fill="rgba(34,197,94,0.06)" stroke="rgba(34,197,94,0.15)" strokeWidth="0.5" />
      <text x="32" y="368" fill="#22c55e" fontSize="10" fontWeight="600" fontFamily="system-ui">Creative A</text>
      <text x="32" y="382" fill="rgba(255,255,255,0.35)" fontSize="8" fontFamily="system-ui">2.8x ROAS • 4.2% CTR</text>
      <text x="220" y="374" fill="#22c55e" fontSize="10" fontWeight="700" fontFamily="system-ui">Winner</text>

      <rect x="20" y="398" width="240" height="40" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      <text x="32" y="416" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="system-ui">Creative B</text>
      <text x="32" y="430" fill="rgba(255,255,255,0.3)" fontSize="8" fontFamily="system-ui">1.2x ROAS • 1.8% CTR</text>

      <rect x="28" y="454" width="64" height="20" rx="4" fill="rgba(255,255,255,0.04)" />
      <text x="33" y="467" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="system-ui">12 Tests</text>
    </svg>
  )
}
