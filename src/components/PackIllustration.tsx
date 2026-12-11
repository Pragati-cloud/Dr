interface PackIllustrationProps {
  productId: string;
  className?: string;
}

export function PackIllustration({ productId, className = 'w-full h-full' }: PackIllustrationProps) {
  switch (productId) {
    case 'airform-b-200':
    case 'airform-b-400': {
      const is400 = productId === 'airform-b-400';
      const primary = is400 ? '#E11D48' : '#0284C7';
      const secondary = is400 ? '#BE123C' : '#0B2545';
      const badgeLabel = is400 ? '400' : '200';
      const subLabel = is400 ? '6 mcg + 400 mcg' : '12 mcg + 200 mcg';

      return (
        <svg
          viewBox="0 0 360 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Soft stage shadow */}
          <ellipse cx="180" cy="192" rx="135" ry="12" fill="#0B2545" fillOpacity="0.08" />

          {/* Carton Box */}
          <rect x="64" y="34" width="112" height="150" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M64 42C64 37.5817 67.5817 34 72 34H168C172.418 34 176 37.5817 176 42V56H64V42Z" fill="#0B2545" />
          {/* Wave motif on carton */}
          <path d="M64 148C94 132 132 162 176 142V176C176 180.418 172.418 184 168 184H72C67.5817 184 64 180.418 64 176V148Z" fill={primary} fillOpacity="0.16" />
          <path d="M64 158C98 144 134 172 176 154" stroke={primary} strokeWidth="3" strokeLinecap="round" />

          <text x="78" y="49" fill="#FFFFFF" fontSize="9" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            AIR PHARMACEUTICALS
          </text>
          <text x="78" y="78" fill="#0B2545" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            AIRFORM-B
          </text>
          <rect x="78" y="86" width="42" height="18" rx="4" fill={primary} />
          <text x="99" y="99" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            {badgeLabel}
          </text>
          <text x="78" y="119" fill="#475569" fontSize="8.5" fontWeight="500" fontFamily="DM Sans, sans-serif">
            Aircaps · DPI
          </text>
          <text x="78" y="132" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">
            {subLabel}
          </text>

          {/* Aircaps Bottle */}
          <rect x="192" y="64" width="66" height="120" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="198" y="48" width="54" height="18" rx="4" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1.2" />
          <rect x="192" y="82" width="66" height="62" fill="#F8FAFC" />
          <rect x="192" y="82" width="66" height="4" fill={primary} />
          <text x="201" y="101" fill="#0B2545" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            AIRFORM-B
          </text>
          <text x="201" y="114" fill={secondary} fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            {badgeLabel}
          </text>
          <text x="201" y="130" fill="#64748B" fontSize="7.5" fontFamily="DM Sans, sans-serif">
            30 Capsules
          </text>

          {/* Piercing DPI Inhaler Silhouette */}
          <path
            d="M276 112C276 105.373 281.373 100 288 100H298C304.627 100 310 105.373 310 112V132L318 144V174C318 179.523 313.523 184 308 184H274C268.477 184 264 179.523 264 174V144L276 132V112Z"
            fill="#DC2626"
          />
          <rect x="278" y="92" width="30" height="12" rx="4" fill="#EF4444" />
          <rect x="275" y="148" width="32" height="14" rx="3" fill="#B91C1C" />
        </svg>
      );
    }

    case 'air-cet-m':
    case 'airpod-200': {
      const isCet = productId === 'air-cet-m';
      const accent = isCet ? '#0D9488' : '#4F46E5';
      const title = isCet ? 'AIR CET-M' : 'AIRPOD 200';
      const sub = isCet ? 'Montelukast 10mg + Levocetirizine 5mg' : 'Cefpodoxime Proxetil 200 mg';

      return (
        <svg
          viewBox="0 0 360 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="180" cy="190" rx="135" ry="12" fill="#0B2545" fillOpacity="0.08" />

          {/* Landscape Carton */}
          <rect x="52" y="42" width="166" height="114" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M52 50C52 45.5817 55.5817 42 60 42H210C214.418 42 218 45.5817 218 50V66H52V50Z" fill="#0B2545" />
          <path d="M148 156C174 128 196 116 218 106V148C218 152.418 214.418 156 210 156H148Z" fill={accent} fillOpacity="0.18" />
          <path d="M138 156C168 126 196 112 218 102" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />

          <text x="68" y="58" fill="#FFFFFF" fontSize="9" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            AIR PHARMACEUTICALS
          </text>
          <text x="68" y="96" fill="#0B2545" fontSize="18" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {title}
          </text>
          <text x="68" y="116" fill={accent} fontSize="8.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
            {sub}
          </text>
          <text x="68" y="138" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">
            10 x 10 Tablets IP
          </text>

          {/* Metallic Blister Strip */}
          <g transform="translate(158, 108) rotate(-8)">
            <rect x="0" y="0" width="150" height="72" rx="8" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
            <rect x="6" y="6" width="138" height="60" rx="5" fill="#F1F5F9" />
            {[22, 49, 76, 103, 130].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="22" r="9.5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
                <circle cx={cx} cy="21" r="6.5" fill={accent} fillOpacity="0.22" />
                <circle cx={cx} cy="50" r="9.5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
                <circle cx={cx} cy="49" r="6.5" fill={accent} fillOpacity="0.22" />
              </g>
            ))}
          </g>
        </svg>
      );
    }

    case 'airmv-capsules':
      return (
        <svg
          viewBox="0 0 360 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="180" cy="190" rx="135" ry="12" fill="#0B2545" fillOpacity="0.08" />

          <rect x="52" y="42" width="166" height="114" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M52 50C52 45.5817 55.5817 42 60 42H210C214.418 42 218 45.5817 218 50V66H52V50Z" fill="#059669" />
          <path d="M52 134C96 118 148 146 218 124V148C218 152.418 214.418 156 210 156H60C55.5817 156 52 152.418 52 148V134Z" fill="#10B981" fillOpacity="0.16" />

          <text x="68" y="58" fill="#FFFFFF" fontSize="9" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            AIR PHARMACEUTICALS
          </text>
          <text x="68" y="96" fill="#0B2545" fontSize="20" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            AIRMV
          </text>
          <text x="68" y="114" fill="#047857" fontSize="9" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Antioxidants · Multivitamins · Lutein
          </text>
          <text x="68" y="138" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">
            10 x 10 Capsules
          </text>

          {/* Ruby Softgel Blister */}
          <g transform="translate(158, 108) rotate(-8)">
            <rect x="0" y="0" width="150" height="72" rx="8" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
            <rect x="6" y="6" width="138" height="60" rx="5" fill="#F8FAFC" />
            {[24, 51, 78, 105, 130].map((cx) => (
              <g key={cx}>
                <rect x={cx - 8} y="14" width="16" height="11" rx="5.5" fill="#881337" />
                <rect x={cx - 5} y="16.5" width="7" height="3" rx="1.5" fill="#FDA4AF" fillOpacity="0.45" />
                <rect x={cx - 8} y="44" width="16" height="11" rx="5.5" fill="#881337" />
                <rect x={cx - 5} y="46.5" width="7" height="3" rx="1.5" fill="#FDA4AF" fillOpacity="0.45" />
              </g>
            ))}
          </g>
        </svg>
      );

    case 'rair-d':
    default:
      return (
        <svg
          viewBox="0 0 360 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="180" cy="190" rx="135" ry="12" fill="#0B2545" fillOpacity="0.08" />

          <rect x="52" y="42" width="166" height="114" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M52 50C52 45.5817 55.5817 42 60 42H210C214.418 42 218 45.5817 218 50V66H52V50Z" fill="#0B2545" />
          <path d="M52 136C100 120 156 144 218 122V148C218 152.418 214.418 156 210 156H60C55.5817 156 52 152.418 52 148V136Z" fill="#F59E0B" fillOpacity="0.2" />

          <text x="68" y="58" fill="#FFFFFF" fontSize="9" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            AIR PHARMACEUTICALS
          </text>
          <text x="68" y="96" fill="#0B2545" fontSize="20" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            RAIR-D
          </text>
          <text x="68" y="114" fill="#B45309" fontSize="8.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Rabeprazole (EC) 20mg + Domperidone (SR) 30mg
          </text>
          <text x="68" y="138" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">
            10 x 10 Capsules
          </text>

          {/* Dual-tone SR Capsule Blister */}
          <g transform="translate(158, 108) rotate(-8)">
            <rect x="0" y="0" width="150" height="72" rx="8" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
            <rect x="6" y="6" width="138" height="60" rx="5" fill="#F8FAFC" />
            {[24, 51, 78, 105, 130].map((cx) => (
              <g key={cx}>
                <rect x={cx - 8} y="14" width="8" height="11" rx="4" fill="#D97706" />
                <rect x={cx} y="14" width="8" height="11" rx="4" fill="#1E3A8A" />
                <rect x={cx - 8} y="44" width="8" height="11" rx="4" fill="#D97706" />
                <rect x={cx} y="44" width="8" height="11" rx="4" fill="#1E3A8A" />
              </g>
            ))}
          </g>
        </svg>
      );
  }
}
