"use client";

import { useEffect, useState } from "react";
import styles from "../CaseStudy.module.css";

export default function Loader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let value = 0;
    let finishTimer;
    const interval = window.setInterval(() => {
      value = Math.min(100, value + Math.random() * 12);
      setCount(Math.floor(value));

      if (value === 100) {
        window.clearInterval(interval);
        finishTimer = window.setTimeout(() => setDone(true), 350);
      }
    }, 90);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(finishTimer);
    };
  }, []);

  return (
    <div
      className={`${styles.loader} ${done ? styles.done : ""}`}
      aria-hidden="true"
    >
      <div className={styles.loader__inner}>
        <svg
          className={styles.loader__cat}
          viewBox="0 0 120 120"
          aria-hidden="true"
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M28 46 L28 18 L50 34" />
            <path d="M92 46 L92 18 L70 34" />
            <path d="M28 46c-6 10-8 22-8 30 0 22 18 36 40 36s40-14 40-36c0-8-2-20-8-30" />
          </g>
          <circle cx="45" cy="66" r="4.5" fill="currentColor" />
          <circle cx="75" cy="66" r="4.5" fill="currentColor" />
          <path d="M60 78 l-5 5 h10 z" fill="currentColor" />
        </svg>
        <div className={styles.loader__count}>{count}%</div>
      </div>
    </div>
  );
}
