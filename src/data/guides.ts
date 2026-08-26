export type StorageGuide = {
  slug: string;
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  datePublished: string;
  dateLabel: string;
  summary: string;
};

export const storageGuides: StorageGuide[] = [
  {
    slug: "short-term-vs-long-term-storage-nyc",
    path: "/storage-101/short-term-vs-long-term-storage-nyc",
    title: "Short-Term vs. Long-Term Storage in NYC: Which Is Right for You?",
    description:
      "Compare short-term and long-term storage in New York City for moves, renovations, seasonal items, and business needs—plus planning tips for size, access, and climate control.",
    eyebrow: "Storage planning",
    datePublished: "2026-08-24",
    dateLabel: "August 24, 2026",
    summary:
      "How long you’ll need a unit shapes size, access, and organization. Use this guide to compare short-term and long-term storage for NYC life.",
  },
  {
    slug: "how-to-prepare-furniture-for-storage-nyc",
    path: "/storage-101/how-to-prepare-furniture-for-storage-nyc",
    title: "How to Prepare Furniture for Storage in NYC",
    description:
      "Practical steps for cleaning, disassembling, wrapping, and packing furniture before storage in New York—plus tips for space, access, and climate-sensitive pieces.",
    eyebrow: "Packing guide",
    datePublished: "2026-08-26",
    dateLabel: "August 26, 2026",
    summary:
      "From cleaning and labeling hardware to protecting wood, upholstery, and mattresses—prepare furniture carefully before it goes into storage.",
  },
];

export function getGuide(slug: string) {
  return storageGuides.find((guide) => guide.slug === slug);
}
