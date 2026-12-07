import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { homeFaqs } from "@/lib/home-faqs";
import JsonLd, { faqSchema } from "@/components/JsonLd";
import SeasonTimeline from "@/components/SeasonTimeline";
import Photo from "@/components/Photo";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Reliable H-2A Service for Small to Mid-Sized Agricultural Employers` },
  description: site.description,
  alternates: { canonical: "/" },
};

const outcomes = [
  { title: "Your crew on your date", body: "We start early and watch every step, so workers arrive when your season starts." },
  { title: "Case management", body: "A dedicated team member from your first call to the end of your season." },
  { title: "Paperwork simplified", body: "Filings, deadlines and agency questions handled, so you can run the farm." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="stack-lg">
            <h1>
              {site.headline.split("H-2A").map((part, i, arr) => (
                <span key={i}>{part}{i < arr.length - 1 && <span className="nowrap">H-2A</span>}</span>
              ))}
            </h1>
            <p className="subline">{site.subline}</p>
            <p className="lead">Job order, DOL application and USCIS petition, filed for you.</p>
          </div>
          <div id="quote">
            <ContactForm heading="Request a quote" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="stack prose">
            <h2>Our background</h2>
            <p className="muted">
              Before starting Battenkill Ag, we spent more than five years in H-2A with one of the largest agencies in the country, filing job orders for more than 50 employers and thousands of workers each year. Our founder was also selected for the U.S. Apple Association&apos;s NextGen Fellowship, which includes hands-on advocacy for U.S. growers on labor policy and other issues.
            </p>
            <p><Link href="/why-battenkill" className="btn btn-primary">Why Battenkill</Link></p>
          </div>
          <Photo name="battenkillRiver" className="photo-card" />
        </div>
      </section>

      <section className="trust-strip" aria-label="What you get">
        <div className="wrap trust-grid">
          {outcomes.map((o) => (
            <div key={o.title}><strong>{o.title}</strong><span>{o.body}</span></div>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap stack-lg">
          <div className="stack prose">
            <p className="eyebrow">What we handle</p>
            <h2>H-2A, start to finish</h2>
            <p className="muted">You run the farm and stay the employer. We handle the filings, the deadlines and the back and forth with the agencies.</p>
          </div>
          <SeasonTimeline />
          <p><Link href="/services" className="btn btn-primary">See everything we do</Link></p>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack-lg">
          <h2>Common questions</h2>
          <div className="faq prose">
            {homeFaqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p className="muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="wrap stack-lg">
          <div className="stack prose">
            <h2>Planning next season?</h2>
            <p>We help small to mid-sized agricultural employers. Start about four months before you need your crew.</p>
          </div>
          <div className="btn-row">
            <a href="#quote" className="btn btn-primary">Request a quote</a>
          </div>
        </div>
      </section>
    </>
  );
}
