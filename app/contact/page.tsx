import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteFooter, SiteHeader } from "../../components/site-shell";
import { ContactInquiry, GeneralInquiry } from "./contact-inquiry";

export const metadata: Metadata = { title: "Contact | Max + Rami" };

export default function ContactPage() {
  return (
    <>
      <SiteHeader activePath="/contact" />
      <main className="container interior" id="main" tabIndex={-1}>
        <Suspense fallback={<GeneralInquiry />}>
          <ContactInquiry />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
