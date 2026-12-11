# monarchliquor.com: how to update this site

Static Eleventy site for Monarch Liquor (East Austin and Lakeway, TX). The goal of every change is more online delivery and curbside orders: people searching Google, Google Maps, or asking an AI assistant should find Monarch, get correct facts, and click through to the online store.

## Ground rules

- **Merging to `master` publishes the site.** Never push or merge to `master`. Work on a branch and open a **draft PR**; the owner reviews and merges.
- **Facts come only from `src/_data/`.** Hours, holidays, addresses, phones, delivery fee, timing, zones, and FAQs live there and feed every page, the JSON-LD, and `llms.txt`. Never type a fact into a page that the data files don't hold, and never invent prices, stock, fees, delivery areas, or hours. If an article needs a fact that isn't there, leave it out and list it under "Needs confirming" in the PR.
- **Bottle picks:** name brands already on our guides, or ones the owner confirmed. Don't state prices. List any new brand under "Needs confirming".
- **Compliance:** 21+ only. No content aimed at minors, no promoting heavy or rapid drinking, no "free alcohol" offers, no coupons or promo codes on alcohol, no alcohol as prizes or giveaways, and no brand-paid or sponsored content (TABC advertising rules). Texas package stores are closed Sundays, Thanksgiving, Christmas Day, and New Year's Day; the hours logic already knows this.
- `npm run check` must pass before a PR is ready. `TODO:` markers fail the build on purpose, so a half-written draft can't ship.

## Weekly: one new guide

1. Pick the top `next` row in `content-plan.md` (seasonal rows first when their date is close).
2. Scaffold it: `npm run new-guide -- <slug> "<Headline>"`. This writes `src/guides/<slug>.njk` with every required field and `TODO:` markers.
3. Write it, following the shape of `src/guides/alcohol-delivery-austin-how-it-works.njk`:
   - `title` 60 characters or fewer, ending `| Monarch Liquor`; `description` 120–160 characters.
   - `summary` is the answer-first paragraph AI engines quote: 40–70 words that answer the target search directly and name Monarch Liquor, Austin, and the relevant store or delivery fact.
   - 600–1,200 words. `h2`s phrased as the questions people ask. Short paragraphs and lists.
   - Link to `/delivery.html`, at least one store page (`/east-austin.html`, `/lakeway.html`), and two related guides.
   - At least one shop button: `{% order "guide-callout", "SHOP …", "btn-primary" %}` (add a category as the 4th argument: `spirits`, `wine`, `beer`).
   - Link each bottle you name to its product page in the online store when that URL is known (ask the owner or check the BottleCapps store); otherwise link the category with the 4th `order` argument.
   - Pick an existing image in `src/images/` for `image` and `card`.
4. Mark the row in `content-plan.md` as `drafted` with the date.
5. `npm run check`, then open a draft PR titled `Weekly guide: <headline>`. PR body: target search, a two-line summary, and a "Needs confirming" list.

## Monthly: refresh (first week of the month)

Run `npm run check:freshness` and work through its warnings:

- **Holiday hours** are automatic: TABC closures (Sunday, Thanksgiving, Christmas Day, New Year's Day, and the Monday after when Christmas or New Year's falls on a Sunday) are closed, and Christmas Eve, New Year's Eve and July 4th show regular hours, because the owner's rule is to open every day TABC allows. Add a manual entry in `hours.holidays` only when the owner gives different hours for a date.
- **Guides older than six months:** re-check facts and bottle picks, update the text, and bump `dateModified`.
- **Delivery terms** older than 90 days (`reviewedOn` in `src/_data/delivery.js`): ask the owner to re-confirm.
- **FAQs:** add questions customers actually asked (calls, Google reviews, Google Business Profile Q&A) to `src/_data/faqs.js`; they flow into the FAQ page, the schema, and `llms.txt`.
- Open one draft PR titled `Monthly refresh: <Month YYYY>`.

## Outside this repo (owner tasks, listed in README "Owner setup checklist")

Google Business Profile (both listings link to their store page, hours match, "Order online" goes to BottleCapps), Google Search Console, and the GA4 ID in `src/_data/site.js`.
