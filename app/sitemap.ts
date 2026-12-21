import type { MetadataRoute } from "next";
import { categoryDefinitions } from "../data/categories";
import { onsens } from "../data/onsen";
import { places } from "../data/places";
import { prefectureProfiles, municipalities } from "../data/regions";
import { restaurants } from "../data/restaurants";
import { themes } from "../data/themes";
import { absoluteUrl } from "../lib/site";

type Frequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = new Map<string, { changeFrequency: Frequency; priority: number }>();
  const add = (path: string, changeFrequency: Frequency = "monthly", priority = 0.6) => {
    entries.set(path, { changeFrequency, priority });
  };

  const directoryPages = [
    "/regions", "/food", "/onsen", "/categories", "/themes", "/places",
    "/plan", "/photo-credits", "/about", "/contact", "/privacy-policy",
    "/shikoku-88", "/setouchi-triennale", "/islands"
  ];

  add("/", "weekly", 1);
  for (const path of directoryPages) {
    add(path, "monthly", ["/regions", "/food", "/onsen"].includes(path) ? 0.9 : 0.7);
  }

  for (const prefecture of prefectureProfiles) add("/regions/" + prefecture.slug, "monthly", 0.8);
  for (const municipality of municipalities) {
    add("/regions/" + municipality.prefectureSlug + "/" + municipality.code, "monthly", 0.55);
  }
  for (const category of categoryDefinitions) add("/categories/" + category.slug, "monthly", 0.7);
  for (const place of places) add("/places/" + place.slug, "monthly", 0.65);
  for (const restaurant of restaurants) add("/food/" + restaurant.slug, "monthly", 0.7);
  for (const onsen of onsens) add("/onsen/" + onsen.slug, "monthly", 0.7);
  for (const theme of themes) add("/themes/" + theme.slug, "monthly", 0.75);

  const japanesePaths = Array.from(entries.keys());
  for (const locale of ["en", "ko"] as const) {
    for (const path of japanesePaths) {
      if (path === "/") add("/" + locale, "weekly", 0.9);
      else {
        const settings = entries.get(path);
        add("/" + locale + path, settings?.changeFrequency || "monthly", settings?.priority || 0.6);
      }
    }
  }

  return Array.from(entries.entries()).map(([path, settings]) => ({
    url: absoluteUrl(path),
    changeFrequency: settings.changeFrequency,
    priority: settings.priority
  }));
}
