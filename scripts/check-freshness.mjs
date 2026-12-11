// Freshness report for the weekly and monthly update routine (see CLAUDE.md).
// Prints warnings only; never fails the build.
import { readFileSync, readdirSync } from "node:fs";
import business from "../src/_data/business.js";
import delivery from "../src/_data/delivery.js";
import site from "../src/_data/site.js";

const DAY = 86400000;
const todayIso = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
const today = new Date(todayIso + "T12:00:00Z");
const daysSince = (iso) => Math.round((today - new Date(iso + "T12:00:00Z")) / DAY);
const notes = [];
const warn = (m) => notes.push(m);

// 1. Guides: is a new one due, and which are stale?
const guides = readdirSync("src/guides")
  .filter((f) => f.endsWith(".njk") && f !== "index.njk")
  .map((f) => {
    const src = readFileSync(`src/guides/${f}`, "utf8");
    const get = (k) => (src.match(new RegExp(`^${k}:\\s*"?(\\d{4}-\\d{2}-\\d{2})`, "m")) || [])[1];
    return { f, published: get("datePublished"), modified: get("dateModified") || get("datePublished") };
  })
  .filter((g) => g.published);
const newest = guides.map((g) => g.published).sort().at(-1);
if (newest && daysSince(newest) > 9) warn(`Newest guide was published ${newest} (${daysSince(newest)} days ago). The weekly guide is due; see content-plan.md.`);
for (const g of guides) if (daysSince(g.modified) > 180) warn(`${g.f} last updated ${g.modified}: refresh facts and bump dateModified.`);

// 2. Holiday hours: dates that often get shorter hours but are not statutory closures.
const watch = [
  ["12-24", "Christmas Eve"],
  ["12-31", "New Year's Eve"],
  ["07-04", "Independence Day"],
];
const holidayDates = new Set(business.hours.holidays.map((h) => h.date));
for (let y = today.getUTCFullYear(); y <= today.getUTCFullYear() + 1; y++) {
  for (const [md, label] of watch) {
    const iso = `${y}-${md}`;
    const ahead = -daysSince(iso);
    if (ahead >= 0 && ahead <= 42 && !holidayDates.has(iso)) {
      warn(`${label} (${iso}) is ${ahead} days away and has no entry in hours.holidays. Add its hours, or add it with the regular hours so this stops warning.`);
    }
  }
}

// 3. Delivery facts and owner setup.
if (daysSince(delivery.reviewedOn) > 90) warn(`Delivery terms last reviewed ${delivery.reviewedOn}: ask the owner to re-confirm src/_data/delivery.js.`);
for (const z of delivery.zones) if (!z.confirmed || !z.zips.length) warn(`Delivery zone for ${z.storeId} is unconfirmed or has no ZIP list; neighborhood delivery pages are blocked on it.`);
if (!site.ga4Id) warn("No GA4 ID in src/_data/site.js: order clicks from the site are not being measured.");
const missing = site.marketplaces.filter((m) => !m.url).map((m) => m.name);
if (missing.length) warn(`No store link yet for: ${missing.join(", ")} (src/_data/site.js marketplaces).`);
for (const s of business.stores) if (!/writereview\?placeid=|g\.page\//.test(s.reviewUrl)) warn(`${s.shortName} has no direct Google review link (needs the listing's Place ID).`);

console.log(notes.length ? `Freshness: ${notes.length} item(s)\n- ${notes.join("\n- ")}` : "Freshness: nothing due.");
