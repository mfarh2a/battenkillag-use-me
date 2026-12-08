import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import Photo from "@/components/Photo";
import ContactForm from "@/components/ContactForm";
import SeasonTimeline from "@/components/SeasonTimeline";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | H-2A Agency for Agricultural Employers` },
  description: site.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <section className="hero-full">
        <Photo name="battenkillRiver" className="hero-bg" priority sizes="100vw" />
        <div className="wrap hero-grid">
          <div className="stack-lg">
            <h1>Your partner from filing to harvest</h1>
            <p className="subline">Our team proudly works with farmers by filing <span className="nowrap">H-2A</span> job orders, DOL applications and USCIS petitions. A dedicated team member supports your operation all season.</p>
          </div>
          <div id="quote">
            <ContactForm heading="Request a quote" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack-lg">
          <h2>Your season, step by step</h2>
          <SeasonTimeline />
          <p><Link href="/services" className="btn btn-primary">See our services</Link></p>
        </div>
      </section>

      <section className="section cta-band">
        <div className="wrap cta-row">
          <h2>Ready to plan your season?</h2>
          <a href="#quote" className="btn btn-primary">Request a quote</a>
        </div>
      </section>
    </>
  );
}
