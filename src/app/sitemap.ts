import type { MetadataRoute } from "next";
import { storageServices } from "@/data/services";
import { storageGuides } from "@/data/guides";
import { absoluteUrl, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/storage-types",
    "/storage-unit-size-guide",
    "/packing-moving-supplies",
    "/storage-101",
    "/get-a-quote",
    "/contact-us",
    "/about-us",
    "/terms-conditions",
    "/accessibility-statement",
  ];

  return [
    ...paths.map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 1 : 0.7,
    })),
    ...storageServices.map((service) => ({
      url: `${site.url}${service.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...storageGuides.map((guide) => ({
      url: absoluteUrl(guide.path),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
