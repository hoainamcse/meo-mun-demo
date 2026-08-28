"use client";

import { useEffect } from "react";
import styles from "../CaseStudy.module.css";

export default function RevealObserver() {
  useEffect(() => {
    const items = document.querySelectorAll(`.${styles.reveal}`);

    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add(styles.in));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.in);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return null;
}
