import type { Lesson } from '../types';

interface LessonDiagramProps {
  lesson: Lesson;
}

export function LessonDiagram({ lesson }: LessonDiagramProps) {
  const toneClass = (tone: 'gold' | 'bull' | 'bear' | 'neutral') => {
    switch (tone) {
      case 'gold':
        return 'border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#F2D675]';
      case 'bull':
        return 'border-[#22A06B]/40 bg-[#22A06B]/10 text-[#6EE7B7]';
      case 'bear':
        return 'border-[#D14B59]/40 bg-[#D14B59]/10 text-[#FDA4AF]';
      default:
        return 'border-[#263244] bg-[#141B27] text-[#CBD5E1]';
    }
  };

  return (
    <figure className="rounded-xl border border-[#1E2736] bg-[#0B0F17] p-5">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#1A2230]">
        <h4 className="text-sm font-semibold text-[#F3F4F6]">{lesson.visualExampleTitle}</h4>
        <span className="text-xs text-[#8B98AC]">Diagram Konsep Edukasi</span>
      </div>

      {/* Crisp inline SVG educational schematic matching diagram type */}
      <div className="my-5 overflow-x-auto">
        {lesson.visualDiagramType === 'candlestick' && (
          <svg viewBox="0 0 560 190" className="w-full max-w-[560px] mx-auto h-auto" role="img" aria-label="Anatomi candlestick bullish dan bearish">
            <rect width="560" height="190" rx="8" fill="#0F141E" />
            <line x1="20" y1="95" x2="540" y2="95" stroke="#1E2736" strokeDasharray="4 4" />
            {/* Bullish candle */}
            <line x1="150" y1="26" x2="150" y2="164" stroke="#22A06B" strokeWidth="3" />
            <rect x="128" y="54" width="44" height="72" rx="4" fill="#22A06B" />
            <text x="150" y="182" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontFamily="JetBrains Mono">Bullish (Naik)</text>
            <text x="184" y="34" fill="#CBD5E1" fontSize="11" fontFamily="DM Sans">High (Tertinggi)</text>
            <text x="184" y="62" fill="#6EE7B7" fontSize="11" fontFamily="DM Sans">Close (Tutup Atas)</text>
            <text x="184" y="124" fill="#CBD5E1" fontSize="11" fontFamily="DM Sans">Open (Buka Bawah)</text>
            <text x="184" y="160" fill="#8B98AC" fontSize="11" fontFamily="DM Sans">Low (Terendah)</text>
            {/* Bearish candle */}
            <line x1="390" y1="26" x2="390" y2="164" stroke="#D14B59" strokeWidth="3" />
            <rect x="368" y="54" width="44" height="72" rx="4" fill="#D14B59" />
            <text x="390" y="182" textAnchor="middle" fill="#FDA4AF" fontSize="11" fontFamily="JetBrains Mono">Bearish (Turun)</text>
            <text x="424" y="34" fill="#CBD5E1" fontSize="11" fontFamily="DM Sans">High</text>
            <text x="424" y="62" fill="#CBD5E1" fontSize="11" fontFamily="DM Sans">Open (Buka Atas)</text>
            <text x="424" y="124" fill="#FDA4AF" fontSize="11" fontFamily="DM Sans">Close (Tutup Bawah)</text>
            <text x="424" y="160" fill="#8B98AC" fontSize="11" fontFamily="DM Sans">Low</text>
          </svg>
        )}

        {(lesson.visualDiagramType === 'trend-structure' || lesson.visualDiagramType === 'support-resistance') && (
          <svg viewBox="0 0 560 180" className="w-full max-w-[560px] mx-auto h-auto" role="img" aria-label="Diagram struktur pasar dan zona support resistance">
            <rect width="560" height="180" rx="8" fill="#0F141E" />
            <rect x="40" y="88" width="480" height="18" fill="#D4AF37" fillOpacity="0.14" stroke="#D4AF37" strokeOpacity="0.45" strokeDasharray="4 3" />
            <text x="48" y="82" fill="#F2D675" fontSize="10" fontFamily="JetBrains Mono">Zona Resistance → Support (Role Reversal)</text>
            <polyline points="50,152 120,96 165,128 245,92 295,122 375,46 420,94 505,30" fill="none" stroke="#22A06B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            {[
              [120, 96, 'HH', -12],
              [165, 128, 'HL', 18],
              [245, 92, 'HH', -12],
              [295, 122, 'HL', 18],
              [375, 46, 'BOS / HH', -12],
              [420, 94, 'Retest HL', 20],
              [505, 30, 'HH Baru', -10],
            ].map(([x, y, label, dy], idx) => (
              <g key={idx}>
                <circle cx={Number(x)} cy={Number(y)} r="4" fill="#D4AF37" />
                <text x={Number(x)} y={Number(y) + Number(dy)} textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="JetBrains Mono">
                  {String(label)}
                </text>
              </g>
            ))}
          </svg>
        )}

        {(lesson.visualDiagramType === 'liquidity-sweep' || lesson.visualDiagramType === 'ob-fvg') && (
          <svg viewBox="0 0 560 180" className="w-full max-w-[560px] mx-auto h-auto" role="img" aria-label="Diagram sapuan likuiditas, order block, dan fair value gap">
            <rect width="560" height="180" rx="8" fill="#0F141E" />
            <rect x="70" y="106" width="240" height="12" fill="#D14B59" fillOpacity="0.16" stroke="#D14B59" strokeOpacity="0.45" strokeDasharray="4 3" />
            <text x="74" y="100" fill="#FDA4AF" fontSize="10" fontFamily="JetBrains Mono">SSL / Equal Lows (Area Stop Loss)</text>
            <rect x="295" y="72" width="160" height="24" fill="#22A06B" fillOpacity="0.15" stroke="#22A06B" strokeOpacity="0.4" />
            <text x="380" y="66" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="JetBrains Mono">Bullish FVG / OB</text>
            <polyline points="50,60 105,112 155,74 205,112 248,80 280,150 322,64 368,38 410,82 500,26" fill="none" stroke="#E5E7EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="280" cy="150" r="5" fill="#D4AF37" />
            <text x="280" y="168" textAnchor="middle" fill="#F2D675" fontSize="10" fontFamily="JetBrains Mono">Sweep SSL</text>
            <circle cx="322" cy="64" r="4" fill="#22A06B" />
            <text x="322" y="52" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="JetBrains Mono">CHoCH</text>
          </svg>
        )}

        {lesson.visualDiagramType === 'fibonacci' && (
          <svg viewBox="0 0 560 180" className="w-full max-w-[560px] mx-auto h-auto" role="img" aria-label="Diagram Fibonacci premium dan diskon">
            <rect width="560" height="180" rx="8" fill="#0F141E" />
            <rect x="60" y="24" width="440" height="66" fill="#D14B59" fillOpacity="0.10" />
            <rect x="60" y="90" width="440" height="66" fill="#22A06B" fillOpacity="0.10" />
            <line x1="60" y1="24" x2="500" y2="24" stroke="#64748B" strokeDasharray="3 3" />
            <line x1="60" y1="90" x2="500" y2="90" stroke="#D4AF37" strokeWidth="1.5" />
            <line x1="60" y1="115" x2="500" y2="115" stroke="#22A06B" strokeDasharray="4 3" />
            <line x1="60" y1="156" x2="500" y2="156" stroke="#64748B" strokeDasharray="3 3" />
            <text x="68" y="42" fill="#FDA4AF" fontSize="11" fontFamily="DM Sans">Area Premium (Di atas 50%)</text>
            <text x="68" y="84" fill="#F2D675" fontSize="11" fontFamily="JetBrains Mono">50,0% Equilibrium</text>
            <text x="68" y="132" fill="#6EE7B7" fontSize="11" fontFamily="JetBrains Mono">61,8% Zona Diskon Ideal</text>
            <text x="492" y="19" textAnchor="end" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">0% High</text>
            <text x="492" y="169" textAnchor="end" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">100% Low</text>
            <polyline points="80,156 260,24 380,115 470,38" fill="none" stroke="#D4AF37" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}

        {(lesson.visualDiagramType === 'risk-reward' || lesson.visualDiagramType === 'expectancy') && (
          <svg viewBox="0 0 560 165" className="w-full max-w-[560px] mx-auto h-auto" role="img" aria-label="Diagram perbandingan risk to reward 1 banding 2,5">
            <rect width="560" height="165" rx="8" fill="#0F141E" />
            {/* Risk box */}
            <rect x="70" y="96" width="120" height="44" rx="4" fill="#D14B59" fillOpacity="0.22" stroke="#D14B59" strokeWidth="1.5" />
            <text x="130" y="122" textAnchor="middle" fill="#FDA4AF" fontSize="12" fontFamily="JetBrains Mono">Risiko 1R ($100)</text>
            {/* Reward box */}
            <rect x="220" y="28" width="270" height="68" rx="4" fill="#22A06B" fillOpacity="0.20" stroke="#22A06B" strokeWidth="1.5" />
            <text x="355" y="66" textAnchor="middle" fill="#6EE7B7" fontSize="13" fontFamily="JetBrains Mono">Potensi Target 2,5R ($250)</text>
            <line x1="50" y1="96" x2="510" y2="96" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="505" y="112" textAnchor="end" fill="#F2D675" fontSize="10" fontFamily="JetBrains Mono">Harga Entry</text>
          </svg>
        )}

        {(lesson.visualDiagramType === 'sessions' ||
          lesson.visualDiagramType === 'xauusd-pair' ||
          lesson.visualDiagramType === 'macro-dxy' ||
          lesson.visualDiagramType === 'psychology-loop') && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {lesson.visualSteps.map((step, i) => (
              <div key={i} className={`rounded-lg border p-3.5 ${toneClass(step.tone)}`}>
                <div className="text-xs opacity-80">{step.label}</div>
                <div className="mt-1 text-sm font-semibold font-mono tabular-nums">{step.value}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {!(
        lesson.visualDiagramType === 'sessions' ||
        lesson.visualDiagramType === 'xauusd-pair' ||
        lesson.visualDiagramType === 'macro-dxy' ||
        lesson.visualDiagramType === 'psychology-loop'
      ) && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mt-4">
          {lesson.visualSteps.map((step, i) => (
            <div key={i} className={`rounded-lg border px-3 py-2 ${toneClass(step.tone)}`}>
              <div className="text-[11px] opacity-80">{step.label}</div>
              <div className="text-xs font-semibold font-mono tabular-nums mt-0.5">{step.value}</div>
            </div>
          ))}
        </div>
      )}

      <figcaption className="mt-3 text-xs text-[#8B98AC]">{lesson.visualDiagramCaption}</figcaption>
    </figure>
  );
}
