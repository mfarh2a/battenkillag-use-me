import type { Metadata } from "next";
import { renderContent } from "@/lib/markdown";

export const metadata: Metadata = { title: "Terms of Use", description: "The terms for using the Battenkill Ag website.", alternates: { canonical: "/terms" } };

export default async function Terms() {
  const html = await renderContent("terms.md");
  return (
    <section className="section">
      <div className="wrap">
        <article className="markdown prose" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </section>
  );
}
