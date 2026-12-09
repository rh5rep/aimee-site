import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../../components/site-shell";
import { services, workshopService } from "./services";
import styles from "./work.module.css";

export const metadata: Metadata = {
  title: "Services | Max + Rami",
  description: "Hands-on AI workshops, one-on-one sessions, team workflow design, and implementation.",
};

const workExamples = [
  {
    title: "Reviewing an annual report",
    description: "Max and a researcher caught unusable links in a grant report and drafted a checklist from last year’s files.",
  },
  {
    title: "Planning a folder structure",
    description: "We used a folder that already worked well to review a proposed structure for older files.",
  },
];

export default function WorkPage() {
  return (
    <>
      <SiteHeader activePath="/work" />
      <main id="main" tabIndex={-1}>
        <div className="container">
          <nav className={styles.index} aria-label="Jump to a service">
            {services.map((service) => (
              <a className="text-link" key={service.id} href={`#${service.id}`}>{service.indexLabel}</a>
            ))}
          </nav>
          <section className={styles.workshop} id={workshopService.id} aria-labelledby="workshops-title" tabIndex={-1}>
            <div className={styles.feature}>
              <div className={styles.offer}>
                <p className={styles.workshopLabel}>{workshopService.title}</p>
                <h1 id="workshops-title">Bring one task. <em>Take home a method.</em></h1>
                <p className="lede">{workshopService.description}</p>
                <Link className="button" href="/contact?service=workshops">{workshopService.contactLabel}</Link>
              </div>
              <div>
                <figure className={styles.workshopPhoto}>
                  <Image
                    src="/images/max-teaching-workshop.webp"
                    alt="Max gestures toward a projected figure while teaching a research workshop"
                    width={1184}
                    height={710}
                    loading="eager"
                  />
                  <figcaption>Max teaching at a research workshop.</figcaption>
                </figure>
                <section className={styles.workshopResults} id="workshop-results" aria-label="Workshop survey highlights" tabIndex={-1}>
                  <ul className={styles.workshopMetrics}>
                    <li>
                      <strong>10 of 11</strong>
                      <span>exit respondents rated the approach <b>very useful</b> for their research.</span>
                    </li>
                    <li>
                      <strong>11 of 11</strong>
                      <span>matched surveys showed <b>higher self-rated confidence</b> in at least one skill at exit.</span>
                    </li>
                  </ul>
                  <p className={styles.workshopSurveyNote}>Across two workshops, 11 of 15 opening surveys had a matching exit.</p>
                </section>
              </div>
            </div>
            <section className={`${styles.detail} ${styles.workshopStory}`} aria-labelledby="workshop-story-title">
              <h2 id="workshop-story-title">What we did in the room</h2>
              <div>
                <p>We used AI to flag a missing control in a sample experiment plan. In the writing workshop, we checked AI feedback against the evidence. Written feedback praised the practical tips and thoughtful answers.</p>
                <Link className="text-link" href="/demos#draft-review">See a fictional draft review</Link>
              </div>
            </section>
          </section>
          <section className={styles.catalog} aria-labelledby="catalog-title">
            <h2 className={styles.sectionHeading} id="catalog-title">Coaching and workflows</h2>
            <div className={styles.serviceList}>
              {services.filter((service) => service.id !== workshopService.id).map((service) => (
                <section className={`${styles.detail} ${styles.serviceRow}`} key={service.id} id={service.id} aria-labelledby={`${service.id}-title`} tabIndex={-1}>
                  <h3 id={`${service.id}-title`}>{service.title}</h3>
                  <div>
                    <p>{service.description}</p>
                    {service.id === "workflow-design" && (
                      <p>If it holds up, we can <a className={styles.inlineLink} href="#implementation">scope an implementation</a>.</p>
                    )}
                    <Link className="text-link" href={`/contact?service=${service.id}`}>{service.contactLabel}</Link>
                  </div>
                </section>
              ))}
            </div>
          </section>
          <section className={`${styles.detail} ${styles.start}`} aria-labelledby="how-we-start">
            <h2 id="how-we-start" tabIndex={-1}>How we’d start</h2>
            <div>
              <p>Show us the task and where it gets stuck. We’ll agree on a useful result, what you can share, and who should take part.</p>
            </div>
          </section>
        </div>

        <section className={`container ${styles.examples}`} id="examples" aria-labelledby="examples-title">
          <h2 className={styles.sectionHeading} id="examples-title">Examples from our work</h2>
          <div className={styles.exampleGrid}>
            {workExamples.map((example) => (
              <article key={example.title}>
                <h3>{example.title}</h3>
                <p>{example.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.demoTeaser} id="example" aria-labelledby="example-title" tabIndex={-1}>
          <div className="container contact-strip">
            <div>
              <p className="meta">Fictional workflow example</p>
              <h2 id="example-title">The Friday Report</h2>
              <p>Check the totals and find out what’s missing before sending the update.</p>
            </div>
            <Link className="text-link" href="/demos#try-report">Try the source check</Link>
          </div>
        </section>

        <section className="container contact-strip" aria-labelledby="contact-title">
          <h2 id="contact-title">Have a task in mind?</h2>
          <Link className="button" href="/contact">Tell us about a task</Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
