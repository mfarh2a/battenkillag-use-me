import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Photo from "@/components/Photo";

export const metadata: Metadata = {
  title: "Why Battenkill Ag",
  description:
    "Dependable H-2A service for small to mid-sized agricultural employers, with a dedicated team member who knows your operation.",
  alternates: { canonical: "/why-battenkill" },
};

const beliefs = [
  {
    title: "Every crew size deserves the same service",
    body: "A farm bringing in a small crew needs its workers on time just as much as a large operation. Every farm we work with gets quick answers and the same attention, whatever the crew size.",
  },
  {
    title: "Transparent pricing",
    body: "You know what you'll pay before the season starts, with no surprises along the way.",
  },
  {
    title: "You always know who to call",
    body: "A dedicated team member handles your farm from planning to the end of the season. They know your farm, your crew and your history, so you never have to explain things twice.",
  },
  {
    title: "No surprises",
    body: "We tell you what is coming before it arrives: deadlines, approvals, delays and what each one means for your season.",
  },
];

export default function WhyBattenkill() {
  return (
    <>
      <section className="hero">
        <div className="wrap split-head">
          <div className="split-title">
            <p className="eyebrow">Why Battenkill</p>
            <h1>Why we exist</h1>
          </div>
          <div className="split-body">
          <p className="muted">
            Farms run on people: the crew that comes back each season and knows the work. H-2A makes that crew
            possible. Battenkill Ag exists to give small to mid-sized agricultural employers reliable, exceptional H-2A service, with a
            dedicated team by their side all season.
          </p>
          </div>
        </div>
      </section>

      <Photo name="valleySunrise" className="photo-band" priority sizes="100vw" />

      <section className="section section-alt">
        <div className="wrap split">
          <div className="stack prose">
            <p className="eyebrow">About us</p>
            <h2>Who we are</h2>
            <p className="muted">
              Our team comes from families that have farmed in upstate New York for generations along the Battenkill River. Before starting Battenkill Ag, we spent more than five years in H-2A with one of the largest agencies in the country, filing job orders for more than 50 employers and thousands of workers each year. Our founder was also selected for the U.S. Apple Association&apos;s NextGen Fellowship, which includes hands-on advocacy for U.S. growers on labor policy and other issues.
            </p>
          </div>
          <div className="photo photo-card">
            <Image src="/images/founder.jpg" alt="Founder of Battenkill Ag standing in a field" fill sizes="(max-width: 820px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack-lg">
          <div className="stack prose">
            <p className="eyebrow">What we believe</p>
            <h2>How we work with every farm</h2>
          </div>
          <div className="grid-2">
            {beliefs.map((b) => (
              <div className="card promise" key={b.title}>
                <h3>{b.title}</h3>
                <p className="muted">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap split-head">
          <div className="split-title">
            <p className="eyebrow">Who we work with</p>
            <h2>Small to mid-sized agricultural employers with a seasonal crew</h2>
          </div>
          <div className="split-body">
          <p className="muted">
            We work with agricultural operations growing fruit, vegetables and nursery plants, orchards and vineyards, row crops, and livestock operations with seasonal work. Whether you bring in a few workers or a few dozen, you can expect the same care from our dedicated team of experts.
          </p>
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="wrap stack-lg">
          <div className="stack prose">
            <h2>Let&apos;s plan your next season</h2>
            <p>Send us your details and we will follow up with a quote.</p>
          </div>
          <div className="btn-row">
            <Link href="/contact" className="btn btn-primary">Request a quote</Link>
            <Link href="/services" className="btn btn-ghost">See our services</Link>
          </div>
        </div>
      </section>
    </>
  );
}
