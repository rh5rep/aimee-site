import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../../components/site-shell";
import styles from "./about.module.css";

export const metadata: Metadata = { title: "About | Max + Rami" };

export default function AboutPage() {
  return (
    <>
      <SiteHeader activePath="/about" />
      <main className="container interior" id="main" tabIndex={-1}>
        <header className={`page-intro ${styles.intro}`}>
          <h1>Meet <em>Max and Rami.</em></h1>
          <p className="lede">You’ll work directly with us. Max teaches AI on real tasks, and Rami designs workflows your team can run and check.</p>
          <nav className={`actions ${styles.founderLinks}`} aria-label="Founder profiles">
            <a className="text-link" href="#max">Max Horton</a>
            <a className="text-link" href="#rami">Rami Hanna</a>
          </nav>
        </header>
        <div className={styles.founders}>
          <article className={styles.profile} id="max" tabIndex={-1} aria-labelledby="max-name">
            <div className={styles.portrait}>
              <Image src="/images/max-portrait.webp" alt="Portrait of Max Horton" width={540} height={540} />
            </div>
            <header className={styles.profileHeading}>
              <h2 id="max-name">Max Horton</h2>
              <p className={styles.role}>Research and AI teaching</p>
            </header>
            <div className={styles.bio}>
              <p>I’m a PhD student at Albert Einstein College of Medicine, where I study how the liver changes with age. I use AI in my research and teach practical ways to use it in lectures, workshops, and one-on-one sessions.</p>
              <p>If you bring a draft, a question, or a decision you need to make, we can work through a first pass together and <strong>check it against the source material</strong>.</p>
              <div className="actions">
                <a className="text-link" href="https://maxwellhorton.substack.com/archive">Max’s writing</a>
                <a className="text-link" href="https://www.youtube.com/@Maxwell-Horton">Max on YouTube</a>
                <Link className="text-link" href="/work#workshops">How I teach in workshops</Link>
              </div>
            </div>
          </article>
          <article className={styles.profile} id="rami" tabIndex={-1} aria-labelledby="rami-name">
            <div className={styles.portrait}>
              <Image className={styles.ramiPortrait} src="/images/rami-portfolio.jpg" alt="Portrait of Rami Hanna" width={768} height={1150} />
            </div>
            <header className={styles.profileHeading}>
              <h2 id="rami-name">Rami Hanna</h2>
              <p className={styles.role}>Robotics and applied AI</p>
            </header>
            <div className={styles.bio}>
              <p>I studied autonomous systems at the Technical University of Denmark. At Harvard’s Microrobotics Lab, I built interfaces for operating underwater robots. In medical-device R&amp;D, I built tools to capture test data and <strong>trace it back to individual runs</strong>. I’ve also worked on computer vision for agriculture.</p>
              <p>I build with language models, too. For my own job search, I built a tool that helps draft résumés from a record of my past work, so I can check where each claim came from. I bring that same care to workflows we build with your team.</p>
              <div className="actions">
                <a className="text-link" href="https://www.rami-hanna.com/work">Rami’s projects</a>
                <a className="text-link" href="https://www.linkedin.com/in/ramiihanna/">LinkedIn</a>
              </div>
            </div>
          </article>
        </div>
        <section className={styles.closing} aria-labelledby="about-next">
          <figure className={styles.teaching}>
            <Image src="/images/max-presenting.webp" alt="Max Horton at the front of a classroom with a research slide on screen" width={1200} height={1600} />
            <figcaption>Max presenting his liver aging research at Einstein.</figcaption>
          </figure>
          <div>
            <h2 id="about-next">What would working together look like?</h2>
            <div className="actions">
              <Link className="button" href="/contact">Tell us about a task</Link>
              <a className="text-link" href="/work#how-we-start">See how we’d start</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
