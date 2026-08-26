import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { CtaSection } from "@/components/sections/cta-section";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, webPageSchema } from "@/data/schema";
import { storageGuides } from "@/data/guides";
import { createPageMetadata } from "@/data/site";

export const metadata = createPageMetadata(
  "Storage 101",
  "Plan a smoother storage move with practical guidance on unit sizes, packing, climate control, pickup, and access—plus in-depth NYC storage guides.",
  "/storage-101",
);

const resources = [
  { n: "01", title: "Choose the right size", text: "Start with your largest furniture, then account for boxes, shelving, and a little room to move.", href: "/storage-unit-size-guide" },
  { n: "02", title: "Pack for protection", text: "Use sturdy boxes, label every side, avoid overpacking, and wrap fragile surfaces before the move.", href: "/packing-moving-supplies" },
  { n: "03", title: "Think about climate", text: "Artwork, antiques, documents, and other sensitive belongings may benefit from a steadier environment.", href: "/storage-types/climate-controlled-storage-nyc" },
  { n: "04", title: "Plan the move-in", text: "Confirm timing, building access, elevators, parking, and whether you need pickup or delivery help.", href: "/storage-types/moving-storage-nyc" },
  { n: "05", title: "Keep access in mind", text: "Place items you may need sooner near the front and leave a narrow path through larger units.", href: "/contact-us" },
  { n: "06", title: "Ask before guessing", text: "A quick conversation with an advisor can prevent renting too much—or too little—space.", href: "/get-a-quote" },
];

export default function Storage101Page() {
  return <>
    <JsonLd data={[
      webPageSchema({
        path: "/storage-101",
        name: "Storage 101 | New York S. Storage",
        description: "Plan a smoother storage move with practical guidance on unit sizes, packing, climate control, pickup, and access—plus in-depth NYC storage guides.",
      }),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Storage 101", path: "/storage-101" },
      ]),
    ]} />
    <PageHero
      eyebrow="Storage 101"
      title="A smarter start to storing your things"
      description="Practical guidance for choosing a unit, packing carefully, and making move-in day feel much less improvised."
    />
    <section className="section">
      <div className="shell">
        <div className="resource-grid">
          {resources.map((item) => (
            <article className="resource-card" key={item.n}>
              <span>{item.n}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <Link href={item.href}>Learn more <Icon name="arrow" /></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className="section content-section">
      <div className="shell">
        <p className="eyebrow">Guides</p>
        <h2>In-depth storage guides</h2>
        <p className="section-lede">Longer reads for common New York storage questions—written to support your planning without replacing our solution pages.</p>
        <div className="resource-grid guide-grid">
          {storageGuides.map((guide, index) => (
            <article className="resource-card" key={guide.slug}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{guide.title}</h3>
              <p>{guide.summary}</p>
              <Link href={guide.path}>Read guide <Icon name="arrow" /></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
    <CtaSection title="Have a storage question we missed?" />
  </>;
}
