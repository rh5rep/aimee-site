import Image from "next/image";
import Link from "next/link";
import { reportFollowUp, reportStatus } from "../components/report-example";
import { SiteFooter, SiteHeader } from "../components/site-shell";
import { HomeMotion } from "./home-motion";
import { FirstProject } from "./first-project";
import styles from "./home.module.css";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <HomeMotion />
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={`container ${styles.heroInner}`}>
            <div>
              <div className={styles.byline}>
                <div className={styles.portraits} aria-hidden="true">
                  <span className={styles.portrait}>
                    <Image src="/images/max-portrait.webp" alt="" width={540} height={540} loading="eager" />
                  </span>
                  <span className={styles.portrait}>
                    <Image className={styles.ramiPortrait} src="/images/rami-portfolio.jpg" alt="" width={768} height={1150} loading="eager" />
                  </span>
                </div>
                <p>
                  <span className={styles.greeting}>Hi, we’re</span>{" "}
                  <span className={styles.maxName}>Max</span>{" "}
                  <span className={styles.ramiName}>and Rami.</span>
                </p>
              </div>

              <div className={styles.heroCopy} data-home-intro-end="">
                <h1 id="hero-title">Bring us one task <em>your team repeats.</em></h1>
                <p className={styles.heroLead}>
                  In a hands-on AI workshop, we’ll make a first pass, check the source, and save the steps.
                </p>
                <div className={`actions ${styles.heroActions}`}>
                  <Link className="button" href="/work#workshops">Explore team workshops</Link>
                  <Link className="text-link" href="/work#one-on-one">One-on-one coaching</Link>
                </div>
              </div>
            </div>

            <div id="examples-title">
              <section className={styles.demo} id="workflow-example" aria-labelledby="example-title" tabIndex={-1}>
                <div className={styles.reportStage}>
                  <div className={styles.reportPaper}>
                    <p className={styles.exampleLabel}>Fictional work sample</p>
                    <h2 id="example-title">The Friday Report</h2>
                    <dl className={styles.reportExcerpt}>
                      <div><dt>AI draft</dt><dd>{reportStatus.line}</dd></div>
                      <div><dt>Tracker</dt><dd>{reportStatus.excerpt}</dd></div>
                      <div className={styles.ownerCheck}><dt>Handoff</dt><dd>{reportFollowUp.excerpt}</dd></div>
                    </dl>
                  </div>
                </div>
                <Link className="text-link" href="/demos#try-report">Try the source check</Link>
              </section>
            </div>
          </div>
        </section>

        <FirstProject />

        <section className={`container ${styles.practice}`} id="work-in-practice" aria-labelledby="work-in-practice-title">
          <div>
            <p className={styles.exampleLabel}>From a one-on-one session</p>
            <h2 id="work-in-practice-title">Revising an annual report</h2>
          </div>
          <div>
            <p>
              Max and a researcher caught unusable links in a grant report and <strong>drafted a checklist for the next cycle</strong> from last year’s files.
            </p>
          </div>
        </section>

        <section className="container contact-strip" aria-labelledby="home-contact">
          <h2 id="home-contact">What are you working on?</h2>
          <Link className="button" href="/contact">Tell us about a task</Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
