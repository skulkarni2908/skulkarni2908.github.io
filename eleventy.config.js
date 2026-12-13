// Eleventy configuration — see README.md for how the site is organised.
export default function (eleventyConfig) {
  const isProduction = process.env.ELEVENTY_RUN_MODE === "build";

  // Copy static files straight through.
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy({ "src/static": "/" });

  // Drafts (`draft: true` in a post's front matter) show while previewing
  // locally with `npm start`, but are left out of the published build.
  eleventyConfig.addPreprocessor("drafts", "md", (data) => {
    if (data.draft && isProduction) return false;
  });

  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/posts/**/*.md").sort((a, b) => b.date - a.date)
  );

  // ---- Filters ----
  const fmt = (d, opts) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...opts }).format(d);
  eleventyConfig.addFilter("readableDate", (d) => fmt(d, { day: "numeric", month: "long", year: "numeric" }));
  eleventyConfig.addFilter("date", (s) => fmt(new Date(s), { day: "numeric", month: "short", year: "numeric" }));
  eleventyConfig.addFilter("isoDate", (d) => d.toISOString().slice(0, 10));
  eleventyConfig.addFilter("readingTime", (content = "") => {
    const words = String(content).replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return `${Math.max(1, Math.round(words / 220))} min read`;
  });
  eleventyConfig.addFilter("limit", (arr = [], n) => arr.slice(0, n));
  eleventyConfig.addFilter("featured", (arr = []) => arr.filter((x) => x.featured));
  eleventyConfig.addFilter("withUrl", (arr = []) => arr.filter((x) => x.url));

  // Group blog posts (from this site) and articles published elsewhere
  // (src/_data/writing.json) into categories, in the order set in writing.json.
  eleventyConfig.addFilter("writingByCategory", (posts = [], writing = {}) => {
    const order = writing.categories || [];
    const groups = new Map(order.map((c) => [c.name, { ...c, items: [] }]));
    const add = (cat, item) => {
      const name = cat || "Other";
      if (!groups.has(name)) groups.set(name, { name, description: "", items: [] });
      groups.get(name).items.push(item);
    };
    for (const p of posts) {
      add(p.data.category, {
        title: p.data.title, url: p.url, date: p.date, summary: p.data.summary,
        where: "On this site", internal: true, draft: !!p.data.draft,
      });
    }
    for (const a of writing.articles || []) {
      add(a.category, { ...a, date: a.date ? new Date(a.date) : null, internal: false });
    }
    for (const g of groups.values()) {
      g.items.sort((a, b) => (b.date || 0) - (a.date || 0));
    }
    return [...groups.values()].filter((g) => g.items.length);
  });

  // Keep only the categories that belong to one tab (technology, finance-business, fiction-poetry).
  eleventyConfig.addFilter("inSection", (groups = [], writing = {}, key) => {
    const names = new Set((writing.categories || []).filter((c) => c.section === key).map((c) => c.name));
    return groups.filter((g) => names.has(g.name));
  });
  // The tab (name + url) a category belongs to; defaults to Technology.
  eleventyConfig.addFilter("sectionOf", (category, writing = {}) => {
    const cat = (writing.categories || []).find((c) => c.name === category);
    const sections = writing.sections || [];
    return sections.find((s) => cat && s.key === cat.section) || sections[0] || { name: "Writing", url: "/" };
  });
  eleventyConfig.addFilter("category", (groups = [], name) => groups.find((g) => g.name === name));

  // Reading list: Abhedya Capital's list (src/_data/abhedya.json, from `npm run abhedya`)
  // plus any extra links in src/_data/reading.json. Duplicates removed, newest first.
  eleventyConfig.addFilter("readingAll", (reading = {}, abhedya = {}) => {
    const seen = new Set();
    const key = (r) => (r.url || r.title || "").toLowerCase();
    return [...(reading.items || []), ...(abhedya.reading || [])]
      .filter((r) => r.title && !seen.has(key(r)) && seen.add(key(r)))
      .sort((a, b) => (b.added || "").localeCompare(a.added || ""));
  });

  eleventyConfig.addShortcode("year", () => String(new Date().getFullYear()));
}

export const config = {
  dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
  markdownTemplateEngine: "njk",
  htmlTemplateEngine: "njk",
  // Set PATH_PREFIX=/repo-name/ when hosting at username.github.io/repo-name/.
  pathPrefix: process.env.PATH_PREFIX || "/",
};
