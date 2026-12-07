import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import Photo from "@/components/Photo";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Reliable H-2A Service for Small to Mid-Sized Agricultural Employers` },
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
            <h1>Reliable <span className="nowrap">H-2A</span> service</h1>
            <p className="subline">{site.subline}</p>
          </div>
          <div id="quote">
            <ContactForm heading="Request a quote" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack-lg">
          <div className="band">
            <h2>What we do</h2>
            <p className="intro">Job order, DOL application and USCIS petition, filed for you. We help small to mid-sized agricultural employers from planning to the end of the season.</p>
          </div>
          <div className="band">
            <h2>Our background</h2>
            <div className="stack-lg">
              <p className="muted">
              Before starting Battenkill Ag, we spent more than five years in H-2A with one of the largest agencies in the country, filing job orders for more than 50 employers and thousands of workers each year. Our founder was also selected for the U.S. Apple Association&apos;s NextGen Fellowship, which includes hands-on advocacy for U.S. growers on labor policy and other issues.
            </p>
              <div className="btn-row">
                <Link href="/services" className="btn btn-primary">See our services</Link>
                <Link href="/why-battenkill" className="btn btn-primary">Why Battenkill</Link>
              </div>
            </div>
          </div>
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
