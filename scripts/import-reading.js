// Adds links from your Snippets folder to the "What I'm reading" list.
//
// Usage:  npm run reading
//         npm run reading -- "D:\some\other\folder"
//
// Each .txt file should hold a headline on the first line and a link below it
// (the format the Magzter share button produces). New links are added to the top of
// src/_data/reading.json; links already in the list are skipped. Tracking parameters
// (everything after "?") are removed so no account IDs end up on the public site.
import fs from "node:fs";
import path from "node:path";

const DEFAULT_DIR = "E:/Google Drive/My Drive/Sanket/Abhedya Capital/Snippets";
const dir = process.argv[2] || DEFAULT_DIR;
const dataFile = new URL("../src/_data/reading.json", import.meta.url);

const data = JSON.parse(fs.readFileSync(dataFile, "utf8"));
data.items ||= [];
const known = new Set(data.items.map((i) => i.url));

// Magzter magazine IDs we have confirmed; add more as you find them.
const MAGZTER = { "31552": "The Wall Street Journal" };

const sourceFor = (url) => {
  const mag = url.match(/magzter\.com\/stories\/(\d+)\//);
  if (mag && MAGZTER[mag[1]]) return MAGZTER[mag[1]];
  const host = new URL(url).hostname.replace(/^www\./, "");
  return { "magzter.com": "Magzter" }[host] || host;
};

const found = [];
for (const name of fs.readdirSync(dir)) {
  if (!name.toLowerCase().endsWith(".txt")) continue;
  const file = path.join(dir, name);
  const text = fs.readFileSync(file, "utf8");
  const match = text.match(/https?:\/\/\S+/);
  if (!match) continue;
  const url = match[0].split("?")[0];
  const title = text.slice(0, match.index).trim().replace(/\s+/g, " ");
  if (!title || known.has(url)) continue;
  known.add(url);
  found.push({ title, url, source: sourceFor(url), added: fs.statSync(file).mtime.toISOString().slice(0, 10) });
}

found.sort((a, b) => b.added.localeCompare(a.added));
data.items = [...found, ...data.items];
fs.writeFileSync(dataFile, JSON.stringify(data, null, 2) + "\n");
console.log(found.length ? `Added ${found.length} new link(s):\n` + found.map((f) => `  • ${f.title}`).join("\n") : "No new links found.");
