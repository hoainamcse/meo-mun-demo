"use client";

import { useEffect, useRef } from "react";
import styles from "../CaseStudy.module.css";

export default function CursorFollower() {
  const cursorRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;

    const cursor = cursorRef.current;
    let x = 0;
    let y = 0;
    let currentX = 0;
    let currentY = 0;
    let animationFrame;

    const onMouseMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      cursor?.classList.add(styles.on);
    };

    const animate = () => {
      currentX += (x - currentX) * 0.16;
      currentY += (y - currentY) * 0.16;
      if (cursor) {
        cursor.style.transform = `translate3d(${currentX - 17}px, ${currentY - 17}px, 0)`;
      }
      animationFrame = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    animate();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div className={styles.cursorCat} ref={cursorRef} aria-hidden="true">
      <svg
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      >
        <path d="M18 40 L18 12 L40 28" />
        <path d="M82 40 L82 12 L60 28" />
        <path d="M18 40c-5 9-7 19-7 26 0 19 16 32 39 32s39-13 39-32c0-7-2-17-7-26z" />
      </svg>
    </div>
  );
}
