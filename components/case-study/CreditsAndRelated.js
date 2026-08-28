import styles from "../CaseStudy.module.css";
import { credits, relatedProjects } from "./data";

export function CreditsSection() {
  return (
    <section className={styles.credits} id="credits">
      <h2 className={styles.reveal}>Đội ngũ</h2>
      <ul className={styles.reveal}>
        {credits.map(([role, name]) => (
          <li key={role}>
            <span>{role}</span>
            <b>{name}</b>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function RelatedSection() {
  return (
    <section className={styles.related}>
      <h2 className={styles.reveal}>Dự án khác</h2>
      <div className={styles.related__grid}>
        {relatedProjects.map(([emoji, name, category, color]) => (
          <article
            className={`${styles.relatedCard} ${styles.reveal}`}
            style={{ "--card-color": color }}
            key={name}
          >
            <span className={styles.relatedCard__art} aria-hidden="true">
              {emoji}
            </span>
            <b>{name}</b>
            <i>{category}</i>
          </article>
        ))}
      </div>
    </section>
  );
}
