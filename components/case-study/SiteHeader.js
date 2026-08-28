"use client";

import { useEffect, useState } from "react";
import styles from "../CaseStudy.module.css";

const navigation = [
  ["#work", "Dự án"],
  ["#brief", "Giới thiệu"],
  ["#credits", "Ê-kíp"],
  ["#contact", "Liên hệ"],
];

export default function SiteHeader() {
  const [clock, setClock] = useState("--:--:--");
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    const tick = () => setClock(formatter.format(new Date()));
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      setHidden(
        !menuOpen && currentScrollY > lastScrollY && currentScrollY > 300,
      );
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`${styles.header} ${hidden && !menuOpen ? styles.hide : ""} ${
        menuOpen ? styles.menuOpen : ""
      }`}
    >
      <a
        className={styles.logo}
        href="#top"
        aria-label="Meow Lab Studio"
        onClick={closeMenu}
      >
        <svg viewBox="0 0 120 90" aria-hidden="true">
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 44 L22 12 L46 30" />
            <path d="M98 44 L98 12 L74 30" />
            <path d="M22 44c-5 9-7 19-7 26 0 19 16 32 45 32s45-13 45-32c0-7-2-17-7-26" />
          </g>
          <circle cx="43" cy="62" r="4" fill="currentColor" />
          <circle cx="77" cy="62" r="4" fill="currentColor" />
        </svg>
        <span>
          meow<em>lab</em>
        </span>
      </a>

      <nav
        className={`${styles.nav} ${menuOpen ? styles.open : ""}`}
        id="primary-navigation"
        aria-label="Điều hướng chính"
      >
        {navigation.map(([href, label]) => (
          <a href={href} onClick={closeMenu} key={href}>
            {label}
          </a>
        ))}
      </nav>

      <div className={styles.header__meta}>
        <span className={styles.dot} />
        <span>Đà Lạt, VN</span>
        <span className={styles.clock}>{clock}</span>
      </div>

      <button
        className={`${styles.burger} ${menuOpen ? styles.open : ""}`}
        type="button"
        aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
