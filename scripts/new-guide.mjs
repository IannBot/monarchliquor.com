// Scaffold a new guide: npm run new-guide -- <slug> "<Headline>"
// Writes src/guides/<slug>.njk with every field the article layout, schema,
// sitemap, and guides index need. TODO: markers fail `npm run check:seo`, so
// an unfinished draft cannot be published by accident.
import { existsSync, writeFileSync } from "node:fs";

const [slug, ...rest] = process.argv.slice(2);
const headline = rest.join(" ").trim();
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || !headline) {
  console.error('Usage: npm run new-guide -- <slug-in-kebab-case> "<Headline>"');
  process.exit(1);
}
const file = `src/guides/${slug}.njk`;
if (existsSync(file)) {
  console.error(`${file} already exists`);
  process.exit(1);
}

// Today's date in Austin.
const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
const q = (s) => s.replace(/"/g, '\\"');

const body = `---
layout: layouts/article.njk
title: "${q(headline)} | Monarch Liquor"
description: "TODO: 120-160 characters answering the search, naming Austin and Monarch Liquor."
headline: "${q(headline)}"
cardTitle: "${q(headline)}"
crumb: "${q(headline)}"
summary: "TODO: 40-70 word answer-first paragraph. Answer the target search directly and name Monarch Liquor, Austin, and the store or delivery fact that matters."
datePublished: "${today}"
dateModified: "${today}"
image: "/images/hero-banner-1280.jpg"
card: { src: "/images/hero-banner-768.jpg", webp: "/images/hero-banner-768.webp", width: 768, height: 432, alt: "TODO: describe the image" }
schema:
  article: true
  breadcrumbs:
    - { name: Home, url: / }
    - { name: Guides, url: /guides/ }
    - { name: "${q(headline)}", url: /guides/${slug}.html }
---
        <p>TODO: opening paragraph.</p>

        <h2>TODO: first question people ask</h2>
        <p>TODO</p>

        <div class="shop-callout">
          <p><strong>Shop this guide:</strong> TODO one line.</p>
          {% order "guide-callout", "SHOP NOW", "btn-primary" %}
        </div>

        <h2>TODO: related reading</h2>
        <p>Link /delivery.html, a store page, and two related guides.</p>
`;

writeFileSync(file, body);
console.log(`Created ${file}. Fill in every TODO, then run npm run check.`);
