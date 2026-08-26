import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { CtaSection } from "@/components/sections/cta-section";
import { JsonLd } from "@/components/seo/json-ld";
import { articleSchema, breadcrumbSchema, webPageSchema } from "@/data/schema";
import { createGuideMetadata } from "@/data/site";
import { getGuide } from "@/data/guides";

const guide = getGuide("how-to-prepare-furniture-for-storage-nyc")!;
const path = guide.path;

export const metadata = createGuideMetadata(guide.title, guide.description, path, guide.datePublished);

export default function PrepareFurnitureGuidePage() {
  return <>
    <JsonLd data={[
      webPageSchema({ path, name: `${guide.title} | New York S. Storage`, description: guide.description }),
      articleSchema({ path, name: guide.title, description: guide.description, datePublished: guide.datePublished }),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Storage 101", path: "/storage-101" },
        { name: "Prepare Furniture for Storage", path },
      ]),
    ]} />
    <PageHero eyebrow={guide.eyebrow} title={guide.title} description={guide.summary} compact />
    <section className="section content-section">
      <article className="shell content-narrow prose">
        <p className="article-meta"><time dateTime={guide.datePublished}>{guide.dateLabel}</time> · Storage 101 guide</p>

        <p>
          Furniture is usually the heaviest, bulkiest, and most scratch-prone part of any New York storage move.
          Whether you are between apartments, clearing space for a renovation, downsizing, or storing pieces for
          a longer stretch, a little preparation protects finishes and makes the unit easier to use later.
        </p>
        <p>
          This guide focuses on practical prep—not promises about facility rules or outcomes. When you need
          supplies, start with <Link href="/packing-moving-supplies">packing and moving supplies</Link>. For
          sizing help, use the <Link href="/storage-unit-size-guide">storage unit size guide</Link>.
        </p>

        <h2>Clean before you store</h2>
        <p>
          Dust, crumbs, and body oils travel with furniture into a closed unit. Wipe hard surfaces with a cleaner
          appropriate for the material. Vacuum sofas, chairs, and mattress edges. Empty drawers and cabinets—
          leftover items shift in transit and can damage interiors.
        </p>
        <p>
          For wood, use a dry or slightly damp cloth unless the manufacturer recommends a specific polish. Avoid
          soaking surfaces. For upholstery, spot-clean carefully and let everything dry fully before wrapping.
        </p>

        <h2>Let furniture dry completely</h2>
        <p>
          Moisture trapped under plastic is a common storage mistake. After cleaning—or after a humid NYC day—
          give wood, fabric, and mattresses time to air out. If anything still feels damp, wait. Wrapping wet
          furniture can encourage mildew and finish damage, especially during longer stays.
        </p>

        <h2>Disassemble what you can (safely)</h2>
        <p>
          Taking apart bed frames, dining tables, and shelving units can free a surprising amount of space and
          reduce stress on joints. Only disassemble what you are comfortable reassembling. Photograph each step
          before you start; the photos become your reassembly guide later.
        </p>

        <h3>Label hardware as you go</h3>
        <p>
          Place screws, bolts, and brackets in sealed bags. Label each bag with the furniture name and, if needed,
          the matching piece (“left rail,” “headboard”). Tape bags to a related part or keep all hardware in one
          clearly marked “parts” box near the front of the unit so it does not disappear behind a sofa.
        </p>

        <h2>Protect wood furniture</h2>
        <p>
          Soft blankets, furniture pads, or moving covers help prevent scuffs. Corners take the most abuse in
          narrow NYC hallways and elevators—add extra padding there. Keep wood finishes from rubbing directly
          against metal, stone tabletops, or unfinished wood.
        </p>
        <p>
          For longer storage, avoid sealing wood in non-breathable plastic wrap that traps humidity against the
          surface. Breathable covers or pads are usually the safer everyday approach unless an advisor or
          conservator recommends otherwise for a specialty piece.
        </p>

        <h2>Upholstered furniture</h2>
        <p>
          Vacuum thoroughly, including under cushions. If you use a cover, choose one that protects from dust
          without clamping moisture against the fabric. Store sofas and chairs upright whenever possible, and
          avoid stacking heavy boxes on upholstered seats for months at a time.
        </p>

        <h2>Mattresses</h2>
        <p>
          Use a mattress bag designed for moving or storage. Make sure the mattress is dry first. Stand mattresses
          on edge when the unit layout allows; this can save floor space and keep the sleep surface cleaner.
          Do not compress a mattress under heavy furniture.
        </p>

        <h2>Glass and tabletops</h2>
        <p>
          Remove glass leaves or tabletops when you can transport them separately. Mark panes as fragile, pad both
          faces, and store them vertically with protection between each piece. Never rely on a single thin blanket
          for unprotected glass in a busy move.
        </p>

        <h2>Wrapping vs. trapping moisture</h2>
        <p>
          Wrap to prevent abrasion—not to create a sealed greenhouse. Plastic can be useful for short, dry moves,
          but long-term contact against wood or fabric in humid conditions is risky. If you must use plastic,
          keep it loose enough for air movement or use it as an outer layer over breathable padding for transit
          only, then adjust for longer storage.
        </p>

        <h2>Maximize storage space without overpacking</h2>
        <ul>
          <li>Place wardrobes, sofas, and mattresses along walls first to create a stable perimeter.</li>
          <li>Fill hollow spaces (under tables, inside dresser cavities) with soft, labeled bags—not heavy tools.</li>
          <li>Stack sturdy boxes by weight class: heavy low, light high.</li>
          <li>Leave a narrow aisle if you may need seasonal clothing or documents later.</li>
          <li>Stop when the unit is organized—not when every cubic inch is forced full.</li>
        </ul>
        <p>
          Overpacking makes retrieval harder and increases the chance of damage. If the unit feels tight before
          you finish, reconsider size with an advisor rather than compressing fragile pieces.
        </p>

        <h2>Keep frequently needed items accessible</h2>
        <p>
          Even furniture-heavy units often include a few “need soon” items: a desk chair, a lamp, bedding, or
          tools for reassembly. Keep those near the door. For move-related storage,{" "}
          <Link href="/storage-types/moving-storage-nyc">moving storage</Link> planning works best when the first
          things you will need in the new apartment are not buried behind a dresser wall.
        </p>

        <h2>When climate control should be considered</h2>
        <p>
          Solid wood, antiques, leather, musical instruments, and some upholstered pieces can be sensitive to
          New York’s seasonal swings during longer storage. If your furniture will sit for months—or includes
          irreplaceable finishes—ask whether{" "}
          <Link href="/storage-types/climate-controlled-storage-nyc">climate-controlled storage</Link> is a
          better fit. Specialty pieces may also relate to{" "}
          <Link href="/storage-types/antique-storage-nyc">antique storage</Link> or{" "}
          <Link href="/storage-types/apartment-storage-nyc">apartment storage</Link> planning, depending on your
          situation.
        </p>

        <h2>Quick pre-move checklist</h2>
        <ul>
          <li>Clean and fully dry every piece.</li>
          <li>Disassemble bulky items and bag labeled hardware.</li>
          <li>Pad corners and protect finishes from abrasion.</li>
          <li>Wrap smartly—avoid trapping moisture.</li>
          <li>Plan the unit layout: large items first, aisle if needed, “open first” zone at the front.</li>
          <li>Confirm unit size before move day.</li>
        </ul>

        <p>
          Ready for the next step? Browse <Link href="/storage-types">storage solutions</Link>, revisit{" "}
          <Link href="/storage-101">Storage 101</Link>, or <Link href="/get-a-quote">get a quote</Link> and tell
          us what furniture you are storing. We can help you think through size and timing without guesswork.
        </p>

        <p><Link href="/storage-101">← Back to Storage 101</Link></p>
      </article>
    </section>
    <CtaSection title="Need help sizing a furniture-heavy unit?" description="Describe what you are storing. An advisor can help you estimate space and plan a cleaner move-in." />
  </>;
}
