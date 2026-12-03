import React, { useRef, useState } from 'react';

interface Token1808Props {
  serialCode: string;
  playerName: string;
}

export const Token1808: React.FC<Token1808Props> = ({ serialCode, playerName }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 18;
    const rx = (0.5 - py) * 14;
    setTilt({
      rx,
      ry,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div className="w-full flex flex-col items-center select-none">
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full max-w-[360px] py-3 cursor-grab active:cursor-grabbing animate-float-token"
        style={{
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        aria-label={`1808 입장 토큰 - ${playerName} (${serialCode})`}
      >
        {/* Ambient metallic glow behind the 1808 silhouette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-full blur-2xl opacity-35"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(243, 229, 171, 0.55), rgba(212, 175, 55, 0.12) 65%, transparent 80%)`,
          }}
        />

        <svg
          viewBox="0 0 380 164"
          className="relative z-10 w-full h-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.85)]"
          role="img"
          aria-label="1808 shaped metallic piece token"
        >
          <defs>
            {/* Primary burnished gold metallic gradient */}
            <linearGradient id="goldBevel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF5CC" />
              <stop offset="28%" stopColor="#E6C253" />
              <stop offset="55%" stopColor="#B8891E" />
              <stop offset="82%" stopColor="#F3DC86" />
              <stop offset="100%" stopColor="#7A570C" />
            </linearGradient>

            {/* Inner dark obsidian brushed metal */}
            <linearGradient id="obsidianCore" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#26252D" />
              <stop offset="50%" stopColor="#121216" />
              <stop offset="100%" stopColor="#08080A" />
            </linearGradient>

            {/* Dynamic specular highlight responding to pointer */}
            <radialGradient id="goldSheen" cx={`${tilt.gx}%`} cy={`${tilt.gy}%`} r="60%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
              <stop offset="45%" stopColor="#F3E5AB" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </radialGradient>

            {/* Bridge plate gradient */}
            <linearGradient id="bridgePlate" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#16161C" />
              <stop offset="50%" stopColor="#212029" />
              <stop offset="100%" stopColor="#16161C" />
            </linearGradient>
          </defs>

          {/* Connecting horizontal chassis bar uniting the 1808 digits into a solid token */}
          <polygon
            points="16,66 364,66 372,74 372,96 364,104 16,104 8,96 8,74"
            fill="url(#bridgePlate)"
            stroke="url(#goldBevel)"
            strokeWidth="1.8"
          />
          <line x1="16" y1="71" x2="364" y2="71" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="0.8" />
          <line x1="16" y1="99" x2="364" y2="99" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="0.8" />

          {/* Corner machined rivets on bridge */}
          <circle cx="17" cy="85" r="2.6" fill="url(#goldBevel)" />
          <circle cx="363" cy="85" r="2.6" fill="url(#goldBevel)" />

          {/* ==================== DIGIT 1 ==================== */}
          <g>
            {/* Outer gold sculptural body */}
            <polygon
              points="46,16 68,16 68,120 78,120 78,136 30,136 30,120 42,120 42,40 28,48 28,30"
              fill="url(#goldBevel)"
              stroke="#FFF3C4"
              strokeWidth="1.2"
            />
            {/* Inner obsidian recessed inlay */}
            <polygon
              points="51,23 61,23 61,126 72,126 72,130 36,130 36,126 48,126 48,33 34,41 34,34"
              fill="url(#obsidianCore)"
              stroke="#D4AF37"
              strokeWidth="0.8"
              strokeOpacity="0.7"
            />
            {/* Center facet line */}
            <line x1="54.5" y1="28" x2="54.5" y2="122" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.55" />
          </g>

          {/* ==================== DIGIT 8 (FIRST) ==================== */}
          <g>
            {/* Outer octagonal silhouette of 8 */}
            <polygon
              points="106,16 154,16 168,30 168,66 156,76 168,86 168,122 154,136 106,136 92,122 92,86 104,76 92,66 92,30"
              fill="url(#goldBevel)"
              stroke="#FFF3C4"
              strokeWidth="1.2"
            />
            {/* Inner obsidian bezel */}
            <polygon
              points="109,22 151,22 161,32 161,63 148,74 148,78 161,89 161,120 151,130 109,130 99,120 99,89 112,78 112,74 99,63 99,32"
              fill="url(#obsidianCore)"
              stroke="#D4AF37"
              strokeWidth="0.9"
              strokeOpacity="0.75"
            />
            {/* Upper octagonal cutout */}
            <polygon
              points="117,36 143,36 148,41 148,59 143,64 117,64 112,59 112,41"
              fill="#09090C"
              stroke="url(#goldBevel)"
              strokeWidth="1.5"
            />
            {/* Lower octagonal cutout */}
            <polygon
              points="117,88 143,88 148,93 148,111 143,116 117,116 112,111 112,93"
              fill="#09090C"
              stroke="url(#goldBevel)"
              strokeWidth="1.5"
            />
            {/* Center diamond node inside 8 */}
            <polygon points="130,70 137,76 130,82 123,76" fill="url(#goldBevel)" />
          </g>

          {/* ==================== DIGIT 0 ==================== */}
          <g>
            {/* Outer octagonal ring of 0 */}
            <polygon
              points="204,16 252,16 266,30 266,122 252,136 204,136 190,122 190,30"
              fill="url(#goldBevel)"
              stroke="#FFF3C4"
              strokeWidth="1.2"
            />
            {/* Inner obsidian bezel */}
            <polygon
              points="207,22 249,22 259,32 259,120 249,130 207,130 197,120 197,32"
              fill="url(#obsidianCore)"
              stroke="#D4AF37"
              strokeWidth="0.9"
              strokeOpacity="0.75"
            />
            {/* Hollow center window of 0 */}
            <polygon
              points="216,38 240,38 245,43 245,109 240,114 216,114 211,109 211,43"
              fill="#09090C"
              stroke="url(#goldBevel)"
              strokeWidth="1.6"
            />
            {/* Subtle Devil's Plan style floating inner diamond compass inside 0 */}
            <polygon
              points="228,58 236,76 228,94 220,76"
              fill="none"
              stroke="#D4AF37"
              strokeOpacity="0.65"
              strokeWidth="1.1"
            />
            <circle cx="228" cy="76" r="2.2" fill="#F3E5AB" />
          </g>

          {/* ==================== DIGIT 8 (SECOND) ==================== */}
          <g>
            {/* Outer octagonal silhouette of 8 */}
            <polygon
              points="302,16 350,16 364,30 364,66 352,76 364,86 364,122 350,136 302,136 288,122 288,86 300,76 288,66 288,30"
              fill="url(#goldBevel)"
              stroke="#FFF3C4"
              strokeWidth="1.2"
            />
            {/* Inner obsidian bezel */}
            <polygon
              points="305,22 347,22 357,32 357,63 344,74 344,78 357,89 357,120 347,130 305,130 295,120 295,89 308,78 308,74 295,63 295,32"
              fill="url(#obsidianCore)"
              stroke="#D4AF37"
              strokeWidth="0.9"
              strokeOpacity="0.75"
            />
            {/* Upper octagonal cutout */}
            <polygon
              points="313,36 339,36 344,41 344,59 339,64 313,64 308,59 308,41"
              fill="#09090C"
              stroke="url(#goldBevel)"
              strokeWidth="1.5"
            />
            {/* Lower octagonal cutout */}
            <polygon
              points="313,88 339,88 344,93 344,111 339,116 313,116 308,111 308,93"
              fill="#09090C"
              stroke="url(#goldBevel)"
              strokeWidth="1.5"
            />
            {/* Center diamond node inside 8 */}
            <polygon points="326,70 333,76 326,82 319,76" fill="url(#goldBevel)" />
          </g>

          {/* Lower engraved nameplate plaque */}
          <polygon
            points="98,142 282,142 290,150 282,158 98,158 90,150"
            fill="#111116"
            stroke="url(#goldBevel)"
            strokeWidth="1.1"
          />
          <text
            x="190"
            y="153"
            textAnchor="middle"
            fill="#F3E5AB"
            fontSize="8.5"
            fontFamily="Cinzel, serif"
            fontWeight="700"
            letterSpacing="2.8"
          >
            NEW START · 2027.01.01
          </text>

          {/* Interactive specular light overlay */}
          <rect
            x="0"
            y="0"
            width="380"
            height="164"
            fill="url(#goldSheen)"
            style={{ mixBlendMode: 'screen', pointerEvents: 'none' }}
          />
        </svg>
      </div>

      <p className="mt-1 text-[11px] font-mono-tabular tracking-[0.2em] text-[#9C9CA6]">
        TOKEN 1808 · {serialCode}
      </p>
    </div>
  );
};
