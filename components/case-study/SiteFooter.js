"use client";

import { useState } from "react";
import styles from "../CaseStudy.module.css";

export default function SiteFooter() {
  const [copied, setCopied] = useState(false);
  const [newsMessage, setNewsMessage] = useState("");

  const copyEmail = async () => {
    const email = "xinchao@meowlab.vn";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const subscribe = (event) => {
    event.preventDefault();
    setNewsMessage("Cảm ơn bạn! Đàn mèo sẽ gửi thư sớm 🐾");
    event.currentTarget.reset();
  };

  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.footer__big}>
        <p>Cùng làm điều gì đó</p>
        <p>
          <em>đáng yêu</em> nhé?
        </p>
      </div>

      <div className={styles.footer__cols}>
        <div>
          <h4>Liên hệ</h4>
          <button className={styles.copy} type="button" onClick={copyEmail}>
            xinchao@meowlab.vn
            <span>{copied ? "đã chép ✓" : "sao chép"}</span>
          </button>
          <p>+84 909 000 111</p>
          <p>12 Trần Hưng Đạo, Đà Lạt</p>
        </div>
        <div>
          <h4>Theo dõi</h4>
          <span className={styles.socialItem}>Instagram</span>
          <span className={styles.socialItem}>Behance</span>
          <span className={styles.socialItem}>Facebook</span>
        </div>
        <div className={styles.news}>
          <h4>Thư mèo hằng tháng</h4>
          <form onSubmit={subscribe}>
            <input
              type="email"
              placeholder="email của bạn"
              required
              aria-label="Email"
            />
            <button type="submit" aria-label="Đăng ký">
              →
            </button>
          </form>
          <small aria-live="polite">{newsMessage}</small>
        </div>
      </div>

      <div className={styles.footer__bar}>
        <span>© 2026 Meow Lab Studio</span>
        <span className={styles.footer__tag}>
          nơi mọi thứ bắt đầu bằng một tiếng “meo”
        </span>
        <button
          className={styles.toTop}
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Lên đầu ↑
        </button>
      </div>
    </footer>
  );
}
