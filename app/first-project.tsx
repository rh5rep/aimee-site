import Link from "next/link";
import { services } from "./work/services";
import styles from "./first-project.module.css";

export function FirstProject() {
  return (
    <section className={`container ${styles.section}`} id="services" aria-labelledby="services-title" tabIndex={-1}>
      <header className={styles.header}>
        <h2 id="services-title" className={styles.heading} tabIndex={-1}>Ways we can help</h2>
        <Link className="text-link" href="/work">See all services</Link>
      </header>
      <div className={styles.choices}>
        {services.map(({ id, title, homeTask, homeReply }) => homeTask && (
          <article className={styles.pair} key={id} id={`service-${id}`} aria-labelledby={`service-title-${id}`} data-exchange>
            <h3 id={`service-title-${id}`}>{homeTask}</h3>
            <p>{homeReply}</p>
            <Link className="text-link" href={`/work#${id}`}>{title}</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
