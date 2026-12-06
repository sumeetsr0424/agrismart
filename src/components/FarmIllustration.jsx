export function FarmIllustration() {
  return (
    <div
      style={{
        borderRadius: 24,
        overflow: 'hidden',
        border: '1px solid rgba(215, 243, 106, 0.28)',
        background: 'linear-gradient(160deg, #0D2522 0%, #183D32 100%)',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.28)',
      }}
    >
      <svg viewBox="0 0 640 460" style={{ width: '100%', height: 'auto', display: 'block' }} aria-label="AgriSmart Smart Farming Illustration">
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#102C29" />
            <stop offset="100%" stopColor="#1C493C" />
          </linearGradient>
          <linearGradient id="sunGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D7F36A" />
            <stop offset="100%" stopColor="#A5B9A4" />
          </linearGradient>
          <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E4B3E" />
            <stop offset="100%" stopColor="#12322A" />
          </linearGradient>
          <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#265D4C" />
            <stop offset="100%" stopColor="#102C29" />
          </linearGradient>
        </defs>

        <rect width="640" height="460" fill="url(#skyGrad)" />

        {/* Sun & Sensor Rings */}
        <circle cx="515" cy="96" r="46" fill="url(#sunGlow)" opacity="0.92" />
        <circle cx="515" cy="96" r="68" fill="none" stroke="#D7F36A" strokeWidth="1.2" strokeDasharray="5 6" opacity="0.45" />
        <circle cx="515" cy="96" r="92" fill="none" stroke="#A5B9A4" strokeWidth="1" strokeDasharray="3 7" opacity="0.28" />

        {/* Distant Hills */}
        <path d="M0 290 Q160 215 330 270 T640 250 L640 460 L0 460 Z" fill="url(#hillBack)" />

        {/* Terraced Farmland */}
        <path d="M0 325 Q210 270 430 330 T640 310 L640 460 L0 460 Z" fill="url(#hillFront)" />
        <path d="M0 370 Q190 340 410 385 T640 365" fill="none" stroke="#D7F36A" strokeWidth="2" opacity="0.45" />
        <path d="M0 405 Q220 375 430 418 T640 398" fill="none" stroke="#A5B9A4" strokeWidth="1.8" opacity="0.35" />
        <path d="M0 438 Q250 412 450 448 T640 432" fill="none" stroke="#D7F36A" strokeWidth="1.5" opacity="0.25" />

        {/* Smart Irrigation Drone / Sensor Node */}
        <g transform="translate(150 112)">
          <rect x="-34" y="-8" width="68" height="16" rx="8" fill="#F3F0E7" />
          <circle cx="0" cy="0" r="9" fill="#D7F36A" />
          <line x1="-42" y1="-16" x2="42" y2="-16" stroke="#A5B9A4" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="-38" cy="-16" r="6" fill="#D7F36A" opacity="0.85" />
          <circle cx="38" cy="-16" r="6" fill="#D7F36A" opacity="0.85" />
          {/* Scan Beam */}
          <polygon points="-8,10 8,10 56,195 -56,195" fill="#D7F36A" opacity="0.09" />
        </g>

        {/* Growing Crops */}
        {[95, 145, 195, 250, 310].map((x, idx) => (
          <g key={x} transform={`translate(${x}, ${338 + (idx % 2) * 14})`}>
            <line x1="0" y1="0" x2="0" y2="-26" stroke="#D7F36A" strokeWidth="3" strokeLinecap="round" />
            <path d="M0 -18 Q-14 -30 -18 -16 Q-8 -10 0 -14" fill="#D7F36A" />
            <path d="M0 -22 Q14 -34 18 -20 Q8 -14 0 -18" fill="#A5B9A4" />
          </g>
        ))}

        {/* Floating Telemetry UI Card */}
        <g transform="translate(335, 175)">
          <rect width="265" height="122" rx="18" fill="#102C29" fillOpacity="0.92" stroke="#D7F36A" strokeOpacity="0.4" />
          <text x="18" y="28" fill="#D7F36A" fontSize="12" fontWeight="700">AGRISMART DEMO TELEMETRY</text>
          <text x="18" y="54" fill="#FFFFFF" fontSize="20" fontWeight="800">Soil Moisture: 64%</text>
          <text x="18" y="78" fill="#A5B9A4" fontSize="12">Crop Canopy: Healthy (Demo)</text>
          <rect x="18" y="92" width="225" height="10" rx="5" fill="#183D32" />
          <rect x="18" y="92" width="162" height="10" rx="5" fill="#D7F36A" />
        </g>

        {/* Bottom Left Tag */}
        <g transform="translate(28, 28)">
          <rect width="214" height="34" rx="17" fill="#102C29" fillOpacity="0.86" stroke="#A5B9A4" strokeOpacity="0.35" />
          <circle cx="18" cy="17" r="5" fill="#D7F36A" />
          <text x="32" y="21" fill="#F3F0E7" fontSize="12" fontWeight="600">AgriMed + Weather + Mandi Hub</text>
        </g>
      </svg>
    </div>
  );
}
