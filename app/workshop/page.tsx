import type { Metadata } from "next";
import Link from "next/link";
import { email, SiteHeader, SiteFooter } from "../../components/site-shell";
import { WorkshopSetup } from "./workshop-setup";
import styles from "./workshop.module.css";

const questionUrl = `mailto:${email}?subject=${encodeURIComponent("Question about the Einstein workshops")}`;
const workshopTime = "2–5 p.m.";

export const metadata: Metadata = {
  title: "Practical AI for Research | Max + Rami",
  description: "Session notes and setup guides for the December 7–8 Practical AI for Research workshops.",
  robots: { index: false, follow: false },
};

const sessions = [
  {
    date: "2026-12-07",
    day: "Monday, December 7",
    title: "Experimental planning",
    audience: "graduate students and postdocs",
    practice: "an experiment idea or a troubleshooting question.",
    description: "Use AI to surface assumptions and compare options. Decide what you’d check before moving forward.",
  },
  {
    date: "2026-12-08",
    day: "Tuesday, December 8",
    title: "Writing and revision",
    audience: "faculty and trainees",
    practice: "a short passage from a draft.",
    description: "Get focused feedback and decide which edits make the argument clearer while preserving its scientific meaning.",
  },
];

export default function WorkshopPage() {
  return (
    <>
      <SiteHeader activePath="/workshop" />
      <main className="container interior" id="main" tabIndex={-1}>
        <header className={styles.intro}>
          <div>
            <h1>Practical AI <em>for Research</em></h1>
            <p className={`lede ${styles.description}`}>Session topics and reusable setup guides from our workshops at Einstein.</p>
            <div className={`actions ${styles.introActions}`}>
              <a className="button" href="#setup">Open the setup guide</a>
              <a className="text-link" href="#sessions">See the session topics</a>
            </div>
          </div>
          <aside className={styles.visit} id="details" aria-labelledby="details-title">
            <h2 id="details-title">The workshops</h2>
            <dl>
              <div><dt>Dates</dt><dd>December 7–8, 2026</dd></div>
              <div><dt>Location</dt><dd>Einstein campus</dd></div>
            </dl>
          </aside>
        </header>

        <section className={styles.sessions} id="sessions" aria-labelledby="sessions-title">
          <h2 className="section-title" id="sessions-title">Sessions</h2>
          <div className={styles.sessionGrid}>
            {sessions.map((session) => (
              <article key={session.date}>
                <p className={styles.sessionTime}>
                  <time dateTime={session.date}>{session.day}</time>
                  <span>{workshopTime}</span>
                </p>
                <h3>{session.title}</h3>
                <p className={styles.audience}>Designed for {session.audience}.</p>
                <p><strong>Try it with</strong> {session.practice}</p>
                <p>{session.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.preparation} aria-labelledby="prepare-title">
          <h2 className="section-title" id="prepare-title">What we practiced</h2>
          <div>
            <p>We started with an example. To try the method again, give AI context for your task, check what comes back, and save the instructions you’d use next time.</p>
            <p>Use material you’re allowed to share with the tool you choose.</p>
            <div className="actions">
              <Link className="text-link" href="/about">About Max and Rami</Link>
              <Link className="text-link" href="/work#workshops">Explore team workshops</Link>
            </div>
          </div>
        </section>

        <WorkshopSetup />

        <section className="contact-strip" aria-labelledby="contact-title">
          <h2 id="contact-title">Questions about the workshops?</h2>
          <a className="text-link" href={questionUrl}>Email Max and Rami</a>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
