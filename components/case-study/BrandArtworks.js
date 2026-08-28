function CatGlyph({ transform, fill, eyeFill, compact = false }) {
  return (
    <g transform={transform}>
      <path d="M-90 0 L-90 -104 L-18 -56" fill={fill} />
      <path d="M90 0 L90 -104 L18 -56" fill={fill} />
      <path
        d="M-90 0c-18 34-26 72-26 100 0 74 62 124 116 124s116-50 116-124c0-28-8-66-26-100z"
        fill={fill}
      />
      {!compact && (
        <>
          <circle cx="-50" cy="84" r="12" fill={eyeFill} />
          <circle cx="50" cy="84" r="12" fill={eyeFill} />
        </>
      )}
    </g>
  );
}

function Paw({ transform }) {
  return (
    <g transform={transform}>
      <ellipse rx="34" ry="28" />
      <circle cx="-34" cy="-40" r="13" />
      <circle cx="-8" cy="-52" r="13" />
      <circle cx="20" cy="-50" r="13" />
      <circle cx="42" cy="-32" r="13" />
    </g>
  );
}

export function SignArtwork() {
  return (
    <svg viewBox="0 0 1200 620" role="img" aria-label="Biển hiệu quán">
      <rect width="1200" height="620" fill="#1c1a17" />
      <g transform="translate(600 260)">
        <path d="M-110 20 L-110 -110 L-20 -50" fill="#f3ede3" />
        <path d="M110 20 L110 -110 L20 -50" fill="#f3ede3" />
        <path
          d="M-110 20c-22 42-32 88-32 122 0 90 76 152 142 152s142-62 142-152c0-34-10-80-32-122z"
          fill="#f3ede3"
        />
        <circle cx="-62" cy="112" r="15" fill="#1c1a17" />
        <circle cx="62" cy="112" r="15" fill="#1c1a17" />
      </g>
      <text
        x="600"
        y="560"
        textAnchor="middle"
        fill="#f3ede3"
        fontFamily="var(--serif)"
        fontSize="64"
        letterSpacing="8"
      >
        MÈO MUN
      </text>
    </svg>
  );
}

export function CupArtwork() {
  return (
    <svg viewBox="0 0 800 800" role="img" aria-label="Ly cà phê">
      <rect width="800" height="800" fill="#e2d7c6" />
      <path
        d="M270 210 h260 l-30 420 a40 40 0 0 1-40 36 h-120 a40 40 0 0 1-40-36 z"
        fill="#f3ede3"
      />
      <rect x="255" y="180" width="290" height="46" rx="23" fill="#1c1a17" />
      <CatGlyph
        transform="translate(400 380) scale(.62)"
        fill="#1c1a17"
        eyeFill="#f3ede3"
      />
    </svg>
  );
}

export function CardArtwork() {
  return (
    <svg viewBox="0 0 800 800" role="img" aria-label="Danh thiếp">
      <rect width="800" height="800" fill="#7d8a6f" />
      <g transform="rotate(-8 400 400)">
        <rect x="180" y="290" width="440" height="260" rx="10" fill="#f3ede3" />
        <CatGlyph
          transform="translate(400 400) scale(.4)"
          fill="#1c1a17"
          compact
        />
        <text
          x="400"
          y="510"
          textAnchor="middle"
          fontFamily="var(--sans)"
          fontSize="26"
          letterSpacing="6"
          fill="#1c1a17"
        >
          MÈO MUN · ĐÀ LẠT
        </text>
      </g>
    </svg>
  );
}

export function PatternArtwork() {
  return (
    <svg viewBox="0 0 1200 400" role="img" aria-label="Hoạ tiết dấu chân mèo">
      <rect width="1200" height="400" fill="#d4552a" />
      <g fill="#f3ede3">
        <Paw transform="translate(150 150) rotate(-15)" />
        <Paw transform="translate(400 260) rotate(10)" />
        <Paw transform="translate(650 140) rotate(-8)" />
        <Paw transform="translate(900 270) rotate(14)" />
        <Paw transform="translate(1090 150) rotate(-12)" />
      </g>
    </svg>
  );
}

export function BagArtwork() {
  return (
    <svg viewBox="0 0 800 800" role="img" aria-label="Túi giấy mang đi">
      <rect width="800" height="800" fill="#f3ede3" />
      <path d="M230 250 h340 v420 h-340 z" fill="#1c1a17" />
      <path d="M230 250 l50-60 h240 l50 60 z" fill="#2a2723" />
      <CatGlyph
        transform="translate(400 440) scale(.55)"
        fill="#d4552a"
        eyeFill="#1c1a17"
      />
    </svg>
  );
}

export function UniformArtwork() {
  return (
    <svg viewBox="0 0 800 800" role="img" aria-label="Đồng phục nhân viên">
      <rect width="800" height="800" fill="#1c1a17" />
      <path
        d="M280 230 l-110 60 40 90 60-30 v290 h260 v-290 l60 30 40-90 -110-60 -70 40 -100 0 z"
        fill="#e2d7c6"
      />
      <CatGlyph
        transform="translate(400 420) scale(.3)"
        fill="#1c1a17"
        compact
      />
    </svg>
  );
}

export function MenuArtwork() {
  return (
    <svg viewBox="0 0 1200 620" role="img" aria-label="Bộ thẻ menu">
      <rect width="1200" height="620" fill="#e2d7c6" />
      <g fill="#f3ede3">
        <rect x="100" y="120" width="280" height="380" rx="8" />
        <rect x="460" y="120" width="280" height="380" rx="8" />
        <rect x="820" y="120" width="280" height="380" rx="8" />
      </g>
      <g
        fontFamily="var(--serif)"
        fontSize="40"
        fill="#1c1a17"
        textAnchor="middle"
      >
        <text x="240" y="330">Cà phê sữa</text>
        <text x="600" y="330">Cold brew</text>
        <text x="960" y="330">Trà thông</text>
      </g>
      <g
        fill="#d4552a"
        fontFamily="var(--sans)"
        fontSize="24"
        textAnchor="middle"
      >
        <text x="240" y="390">45.000đ</text>
        <text x="600" y="390">55.000đ</text>
        <text x="960" y="390">50.000đ</text>
      </g>
    </svg>
  );
}

export function InteriorArtwork() {
  return (
    <svg viewBox="0 0 1200 620" role="img" aria-label="Không gian quán">
      <rect width="1200" height="620" fill="#7d8a6f" />
      <rect x="0" y="430" width="1200" height="190" fill="#5f6b54" />
      <g fill="#1c1a17" opacity=".9">
        <rect x="120" y="300" width="220" height="130" rx="6" />
        <rect x="860" y="260" width="220" height="170" rx="6" />
      </g>
      <g transform="translate(600 330)">
        <path d="M-70 0 L-70 -80 L-14 -44" fill="#1c1a17" />
        <path d="M70 0 L70 -80 L14 -44" fill="#1c1a17" />
        <path
          d="M-70 0c-14 26-20 56-20 78 0 58 48 96 90 96s90-38 90-96c0-22-6-52-20-78z"
          fill="#1c1a17"
        />
        <circle cx="-38" cy="66" r="10" fill="#f3ede3" />
        <circle cx="38" cy="66" r="10" fill="#f3ede3" />
      </g>
    </svg>
  );
}
