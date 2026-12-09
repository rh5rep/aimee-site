"use client";

import { useSearchParams } from "next/navigation";
import { email } from "../../components/site-shell";
import { services, type ServiceId } from "../work/services";
import styles from "./contact.module.css";

const generalInquiry = {
  title: "Tell us what you’re working on.",
  description: "A few lines about one task are enough. We’ll talk through where it gets stuck and what a useful first pass would look like.",
  prompts: [
    "What task would you like help with?",
    "Where do you get stuck?",
    "What would a useful result look like?",
  ],
};

const serviceInquiries: Record<ServiceId, typeof generalInquiry> = {
  workshops: {
    title: "Plan a team workshop.",
    description: "Tell us about one task your team already does. We’ll talk through who should join and what your team could practice together.",
    prompts: [
      "What task does your team repeat?",
      "Who would join the workshop?",
      "What would you like the team to be able to do afterward?",
    ],
  },
  "one-on-one": {
    title: "Ask about one-on-one coaching.",
    description: "Tell us what you’re working on and where you’d like a second pair of eyes. We’ll talk through what we could work on together.",
    prompts: [
      "What are you working on?",
      "Where would you like help?",
      "What would you like to be able to do on your own next time?",
    ],
  },
  "workflow-design": {
    title: "Talk through a workflow.",
    description: "Show us where a recurring task gets stuck. We’ll talk through who checks the result and which step we could test first.",
    prompts: [
      "What task does your team repeat?",
      "What inputs do you use, and who checks the result?",
      "Where does it get stuck?",
    ],
  },
  implementation: {
    title: "Discuss a workflow implementation.",
    description: "Tell us what your team has already tried. We’ll talk through what’s worth building and how your team would review the results.",
    prompts: [
      "Which step are you looking to build?",
      "What have you already tried?",
      "What would your team need to check before relying on it?",
    ],
  },
};

function Inquiry({ serviceId }: { serviceId?: string | null }) {
  const service = services.find(({ id }) => id === serviceId);
  const { title, description, prompts } = service ? serviceInquiries[service.id] : generalInquiry;
  const subject = service ? `${service.title} with Max and Rami` : "Working with Max and Rami";
  const body = ["Hi Max and Rami,", ...prompts, ""].join("\n\n");
  const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <>
      <header className="page-intro">
        <h1>{title}</h1>
        <p className="lede">{description}</p>
      </header>
      <div className={styles.exchange}>
        <section aria-labelledby="email-title">
          <h2 id="email-title">Email Max and Rami</h2>
          <p className={styles.emailNote}>Opens a draft in your email app with these prompts. Leave confidential files and personal information out of your first email.</p>
          <a className="button" href={href}>Open an email draft</a>
          <p className={styles.address}>{email}</p>
        </section>
        <section className={styles.guidance} aria-labelledby="include-title">
          <h2 id="include-title">What to include</h2>
          <ul>{prompts.map((prompt) => <li key={prompt}>{prompt}</li>)}</ul>
        </section>
      </div>
    </>
  );
}

export function GeneralInquiry() {
  return <Inquiry />;
}

export function ContactInquiry() {
  const serviceId = useSearchParams().get("service");
  return <Inquiry serviceId={serviceId} />;
}
