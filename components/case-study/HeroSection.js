import styles from "../CaseStudy.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.hero__art}>
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Ảnh bìa dự án Mèo Mun"
        >
          <defs>
            <linearGradient id="hero-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f3ede3" />
              <stop offset="100%" stopColor="#e2d7c6" />
            </linearGradient>
            <radialGradient id="hero-sun" cx="50%" cy="50%">
              <stop offset="0%" stopColor="#e8703a" />
              <stop offset="100%" stopColor="#d4552a" />
            </radialGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#hero-gradient)" />
          <circle cx="800" cy="430" r="250" fill="url(#hero-sun)" />
          <g className={styles.floatSlow}>
            <path d="M620 470 L620 300 L740 380" fill="#1c1a17" />
            <path d="M980 470 L980 300 L860 380" fill="#1c1a17" />
            <path
              d="M620 470c-30 55-42 115-42 160 0 118 100 200 222 200s222-82 222-200c0-45-12-105-42-160z"
              fill="#1c1a17"
            />
            <circle cx="722" cy="590" r="20" fill="#f3ede3" />
            <circle cx="878" cy="590" r="20" fill="#f3ede3" />
            <path d="M800 660 l-26 26 h52 z" fill="#f3ede3" />
            <path
              d="M800 686 v34 M800 720 c-20 0-30-14-30-14 M800 720 c20 0 30-14 30-14"
              stroke="#f3ede3"
              strokeWidth="7"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
      <div className={styles.hero__title}>
        <h1>
          <span>Mèo</span>
          <span>
            <em>Mun</em>
          </span>
        </h1>
        <p className={styles.hero__tag}>Bộ nhận diện thương hiệu · 2026</p>
      </div>
      <div className={styles.scrollHint} aria-hidden="true">
        <span>cuộn xuống</span>
        <i />
      </div>
    </section>
  );
}
