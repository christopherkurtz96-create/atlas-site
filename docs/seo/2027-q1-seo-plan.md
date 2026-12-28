# ATLAS Demolition & Site Work — Q1 2027 SEO Plan

**Period:** 1 Jan – 31 Mar 2027
**Owner:** Chris (GBP, reviews, photos, field). Claude (site, content, technical, reporting).
**Written:** 28 Dec 2026 by the quarterly routine (scheduled for 22 Dec, ran six days late).
**Read this with:** `.claude/skills/atlas-seo/SKILL.md` (standing strategy). Last quarter's plan and monthly updates: `docs/seo/2026-q4-seo-plan.md`.

---

## 1. Quarter-end audit (28 Dec)

Live crawl of all 70 sitemap URLs, Search Console for 27 Sep – 25 Dec against 29 Jun – 26 Sep, GA4 for the same 90 days.

| Check | Result |
|---|---|
| Crawl (`site_check.py`) | 70 pages (46 at the start of the quarter). Average 277 ms. No critical or high findings. |
| Medium findings | Five meta descriptions over 160 characters: /demolition/, /demolition/asbestos-abatement/, /concrete/concrete-removal/, /blog/ and the barn post. All five trimmed in this run. /estimate/ flagged thin at 205 words; it is a form page and stays as is. |
| Redirects, host, 404 | www → apex, http → https, old /services/ URLs, /instant-bid → /estimate/, real 404, robots.txt and llms.txt all correct. |
| Sitemap | 70 URLs submitted, 0 errors, 0 warnings. Google last fetched it 27 Dec. |
| Indexing | Home, /demolition/, /concrete/parking-lot-removal/, /concrete/concrete-removal/ and /estimate/ are all "Submitted and indexed" with the apex as Google's canonical. /consultation/ reads "Page with redirect" pointing at /estimate/, which is correct. |
| Crawl freshness | Home crawled 26 Dec, concrete removal 26 Dec, /demolition/ 20 Dec, /estimate/ 21 Dec. **/concrete/parking-lot-removal/ was last crawled 24 Sep.** Google has not been back in three months. |
| PageSpeed | Not measured. The PageSpeed API returned "quota exceeded" for the third quarter-end in a row. See section 9. |
| GA4, 90 days | 936 sessions. Organic search 268, direct 516, paid search 103, organic social 22, AI assistants 13, referral 5. |

**Search Console, 90 days against the prior 90**

| Metric | This quarter | Prior quarter | Change |
|---|---|---|---|
| Clicks | 101 | 98 | +3% |
| Impressions | 8,932 | 9,170 | −3% |
| Average position | 15.0 | 8.7 | 6.3 worse |
| Land clearing impressions (retired) | 30 | 2,312 | gone, as intended |
| Demolition impressions, St. Joseph excluded | 1,336 | 1,304 | flat |
| Mobile home impressions | 494 at 11.9 | 582 at 23.1 | fewer, 11 places better |
| Asbestos impressions | 173 | 4 | new cluster |
| Concrete impressions | 448 | 26 | 17x |
| Parking lot and driveway impressions | 102 at 14.0 | 9 at 37.4 | 11x |
| St. Joseph demolition queries (out of area, position 50+) | 712 | 0 | noise |

Cluster rows count only the queries Google reports (502 this quarter, 358 prior), so read them as direction.

**How to read the flat totals.** The site swapped 2,300 land clearing impressions at position 2 for demolition, concrete and asbestos impressions that start on page 2 or 3. Totals held level through that swap. The average position fell because the easy retired terms left and 712 out-of-area St. Joseph impressions arrived at position 50. Impressions rose every month: 2,525 in October, 2,846 in November, 3,046 in the first 25 days of December.

**Where the clicks came from.** Home page 49 (29 of them through the Google Business Profile link). Mobile home cost post 12. Asbestos inspection post 8. Demolition permit post 5. /demolition/ 4. The site still has no non-brand query with more than one reported click.

**Findings that drive this plan**

1. The parking lot page drew 6 impressions all quarter and has not been recrawled since launch. It is the page the concrete lane exists to sell.
2. Concrete has demand but weak positions. "Concrete removal cost" has 74 impressions at position 35. "Driveway replacement" has 52 at 7.9 and is the first concrete term on page 1.
3. "Demolition estimate near me" is the largest non-brand query (148 impressions) and sits at position 65.
4. The town pages rank for the wrong work. Fayette, Moberly and Ashland pull "concrete repair" searches (85 impressions at 13–16), and Fulton, Boonville and Ashland pull "general contractor" searches. ATLAS sells neither.
5. /demolition/ carries 702 impressions at position 38. Most of that is the St. Joseph noise. Its local terms are still not reported.
6. Older demolition posts are losing ground: house demolition cost (713 → 442 impressions, clicks 7 → 3), demolition permit (671 → 540, clicks 9 → 5), debris disposal (position 8.6 → 19.9), hiring a contractor (14.1 → 21.7).
7. The blog task ran on schedule 8 times out of 25. Fifteen posts went out late in catch-up batches. Two are still unpublished (17 Dec and 21 Dec rows).

---

## 2. Scorecard and new targets

### Q4 2026 scorecard

| Metric | Baseline | Target | Actual | Result |
|---|---|---|---|---|
| Organic clicks per 90 days | ~100 | 300 | 101 | **Missed.** Flat. The new pages are getting seen but rank too low to be clicked. |
| Non-brand impressions per 90 days | ~4,000 | 12,000 | 2,903 | **Missed.** The baseline held 2,312 land clearing impressions that were retired. Without those and the St. Joseph noise it went 1,577 → 2,161 (+37%). |
| "demolition contractor Columbia MO" web result | not on page 1 | page 1 | Home page first in organic, ATLAS first in the map pack (hand check, 23 Nov) | **Hit**, on the hand check. Search Console does not report this query, so it was not re-verified in this run. |
| Mobile home removal cost post | position 12 | ≤5 | 7.8 on 1,967 impressions, 12 clicks | **Missed.** Up four places; clicks came after the 20 Nov refresh. |
| Concrete queries, total impressions | 13 | 1,500 | 448 | **Missed.** 34x the baseline, 30% of the target. |
| Parking lot and driveway queries | 0 | first page-1 rankings | "driveway replacement" at 7.9 (52 impressions); no parking lot query with real volume on page 1 | **Partial.** Driveway yes, parking lot no. |
| Google reviews | 11 (5.0) | 25, 5 naming concrete | 18 on 23 Nov | **Chris to fill.** |
| GBP photos added per month | ad hoc | 10+ | not readable from here | **Chris to fill.** |
| Lead form submissions | no baseline | tracked from day one | Tracked. GA4 shows 10 `consultation_submit` and 5 `generate_lead` events | **Hit.** Counts may include test submissions. |
| Phone clicks from site | not tracked | tracked from day one | Tracked. 6 `phone_click` events | **Hit.** |

Three hit, one partial, four missed, two waiting on Chris's numbers.

### Q1 2027 baseline and targets

Baseline window: 27 Sep – 25 Dec 2026. Hit targets are raised by half. Missed targets carry over unchanged.

| Metric | Baseline | 31 Mar target |
|---|---|---|
| Organic clicks per 90 days | 101 | 300 |
| Non-brand impressions per 90 days (reported queries) | 2,903 | 12,000 |
| "demolition contractor Columbia MO" | home page first (23 Nov hand check) | home page holds the top 3, checked by hand monthly |
| /demolition/ hub, average position | 38.3 | 20 or better |
| Mobile home removal cost post | position 7.8 | ≤5 |
| Concrete queries, total impressions | 448 | 1,500 |
| "driveway replacement" | position 7.9 | top 5 |
| Parking lot queries | none on page 1 with volume | one query with 10+ impressions on page 1 |
| /concrete/parking-lot-removal/ impressions | 6 | 150 |
| Google reviews | 18 on 23 Nov | 25, at least 5 naming concrete or a parking lot |
| GBP photos added per month | Chris to fill | 10+ |
| Lead form submissions per 90 days (GA4) | 15 | 23 |
| Phone clicks per 90 days (GA4) | 6 | 9 |

---

## 3. The four lanes

### Lane A — Local pack (Google Business Profile)

The profile link sent 29 of the quarter's 101 clicks, at position 4.8. It is the best-performing asset ATLAS has. Reviews and photos are what hold it.

- Reviews: 18 → 25. Ask at every completion, text the link the same day, ask them to name the work and the town.
- Photos: 2–3 a week from real jobs, captioned with town and service. The photo library still ends in January 2026, which blocks the money pages, the town pages and GBP posts alike.
- One GBP post a week, alternating demolition and concrete. CTA matches the site: "Request a free estimate."
- Land clearing impressions on the profile fell from 2,312 to 30. The October services cleanup worked. No further action.
- Monthly hand check from Columbia: "demolition contractor columbia mo," "concrete removal columbia mo," "parking lot removal columbia mo." Record map pack and organic position.

### Lane B — Organic (site and content)

**Parking lot page first.** Six impressions in 90 days and no crawl since 24 Sep.
- January week 1: request indexing in Search Console. Add a link to it from the home page concrete card, /concrete/, /demolition/commercial/ and the four parking lot posts, using "parking lot removal and replacement" in the anchor.
- Add a "recent work" block the day a finished lot photo exists.
- Four of the quarter's Thursday posts link to it (replacement cost, base, property managers, drainage).

**Refresh lines, pages losing ground**
- /blog/house-demolition-cost-columbia-mo: 2026–27 numbers, one-sentence answer with the range at the top, link from /demolition/structural/.
- /blog/demolition-permit-columbia-mo: confirm the fees and the city's process are current, add a link to the new Boone County permit post when it publishes (8 Feb).
- /blog/demolition-debris-disposal-columbia-mo: fell from 8.6 to 19.9. Add tonnage and tipping-fee numbers, link the concrete recycling post.
- /blog/hire-demolition-contractor-columbia-mo: refresh row in Notion, 18 Jan, aimed at "demolition contractor Columbia MO."
- /blog/concrete-removal-cost-columbia-mo: reworked 8 Dec for the head term. Give it until the February update, then the 11 Mar refresh row adds the sidewalk, patio, slab and driveway removal variants.

**Content for clusters with demand and weak positions**
- "Demolition estimate near me" (148 impressions, position 65): 1 Feb post on what a written bid should include. Also add 150 words to /estimate/ that say what the free estimate covers, where ATLAS works and how the number is built.
- Concrete removal variants (sidewalk, driveway, slab, patio: about 60 impressions at 20–36): 21 Jan and 28 Jan posts, then the March refresh.
- Driveway replacement (52 at 7.9): 7 Jan process post linking to /concrete/driveway-replacement/. Add "driveway replacement" to that page's H1 or first sentence if it isn't there.
- Asbestos (173 impressions, money page at 13.2): the unpublished 21 Dec abatement cost row runs this week. 25 Jan pre-demolition inspection checklist ("pre demolition inspection," 33 impressions at 21.9).
- Mobile home variants (ten queries at 9–13): add the single-wide and double-wide price table to /demolition/mobile-home-removal/ and link it from the cost post's first screen. Carried from the December update.

**Town pages.** Rewrite the concrete paragraph on the Fayette, Moberly and Ashland pages to say removal and replacement in plain words and that ATLAS does not do patch repair or leveling. Remove any "general contractor" phrasing from Fulton, Boonville and Ashland. Job notes and photos go on as real jobs finish. Town posts this quarter: Jefferson City (11 Jan), Moberly (11 Feb), Fayette (8 Mar).

**New clusters seen, noted, not chased**
- St. Joseph demolition (712 impressions at 50+). Three hours away. Ignore. If it grows, check /demolition/ for wording that reads as statewide.
- Industrial and plant demolition ("specialist demolition contractors," "industrial dismantling contractor," "plant demolition contractor": about 130 impressions at 40–60). National intent. The 1 Mar commercial building demolition post covers the local version. No industrial page.
- "Concrete contractor Columbia MO" (17 at 19.8). Watch. ATLAS is a removal-and-replacement contractor, not a general flatwork shop, so this is a GBP category question before it is a content question.

**Publishing.** 24 posts from the Notion schedule, 4 Jan → 25 Mar, Monday demolition and Thursday concrete, plus the two carried December rows this week. Run `tools/site-build/site_pass.py --no-delete` and `build_blog_index.py` after each post.

### Lane C — AI search

GA4 now reports an "AI Assistant" channel: 13 sessions from 10 people this quarter. Small, but it is the first measured AI traffic.

1. Keep the structured facts current: Business, FAQ and Service schema, `llms.txt`, price ranges on the pages.
2. Add the three new service pages from Q4 (commercial, asbestos, estimate) to `llms.txt` if they are missing.
3. Monthly hand check with Chris: ask ChatGPT, Perplexity and Gemini the three head queries and "how much to remove a mobile home in Missouri." Record whether ATLAS is named and which page is cited. This did not happen in Q4; the first one is the Q1 baseline.
4. Citations (Lane D) are the AI lever. Engines cannot confirm a business that only exists on its own site and Facebook.

### Lane D — Citations and links

The 23 Nov check found no third-party listings beyond Facebook and no backlinks. None of the October citation work happened. This is the widest gap in the plan and all of it sits in section 9.

- January: Bing Places, Apple Business Connect, Yelp. All free, two import from the Google profile.
- February: BBB profile check, Nextdoor, LinkedIn, Angi free listing, Yellow Pages.
- March: Columbia Chamber membership (first real backlink), one supplier or sub link to the parking lot page.
- The brand query "atlas demolition" sits at 9.0 because Google mixes in other Atlas Demolition companies. Listings that tie the name to Columbia and (573) 234-6641 settle that.

---

## 4. Sprints

### January — Parking lot page and the estimate query
- Week 1: publish the two carried December rows. Request indexing for the parking lot page and add its internal links. Confirm the five trimmed metas are live.
- 8 posts: house demolition, driveway replacement, Jefferson City, parking lot replacement cost, contractor refresh, sidewalk removal cost, pre-demolition inspection, driveway removal cost.
- Add copy to /estimate/. Fix the town page concrete and contractor wording.
- Chris: Bing Places, Apple Business Connect, Yelp. First AI check.
- 1 Feb report.

### February — Refreshes and citations
- 8 posts: written bid, parking lot base, Boone County permits, Moberly concrete, condemned houses, concrete vs asphalt driveway, spring scheduling, commercial lots for property managers.
- Refresh house demolition cost, demolition permit and debris disposal posts.
- Mobile home price table onto the service page.
- Chris: remaining free listings. Review push.
- 1 Mar report.

### March — Consolidate
- 8 posts: commercial building demolition, asphalt driveway, Fayette, concrete removal cost refresh, tear down and rebuild, parking lot drainage, mobile home demolish or move, pad prep.
- Chamber membership. One supplier link.
- WebP and `srcset` pass on the legacy images over 400 KB (carried from Q4, not done).
- 22 Mar: quarter report against section 2 and the Q2 plan.

---

## 5. Weekly operating rhythm

Unchanged.

| Who | When | What |
|---|---|---|
| Chris | Mon + Thu afternoons | Read the SMS from the blog task; skim the post on the phone. |
| Chris | Any job completion | Review ask + text. Two photos to GBP. |
| Chris | Friday, 20 min | One GBP post. Reply to any reviews. |
| Claude | Mon + Thu | Post publishes via the task. Run site_pass. |
| Claude | 1st of month | Crawl, GSC pull, AI check, report to Chris. |

---

## 6. Tracked queries (12)

demolition contractor Columbia MO · house demolition Columbia MO · mobile home removal cost · mobile home demolition cost · concrete removal Columbia MO · concrete removal cost per square foot · concrete removal cost · parking lot removal Columbia MO · driveway replacement · concrete driveway replacement Columbia MO · demolition Jefferson City MO · asbestos removal Columbia MO

**Swapped this quarter (3)**

| Out | In | Why |
|---|---|---|
| site preparation Columbia MO | concrete removal cost | Never reported; site work is a tail. The new term has 74 impressions at 35.3. |
| parking lot replacement cost | driveway replacement | Never reported. The new term has 52 impressions at 7.9, the closest concrete term to the top 5. Parking lots stay tracked through "parking lot removal Columbia MO." |
| demolition Columbia MO | asbestos removal Columbia MO | Never reported and close to the contractor term. The new term has 23 impressions at 14.3 with a money page behind it. |

**Where the 12 stood at quarter end:** mobile home removal cost 12.4 (was 20.3). Mobile home demolition cost 13.0 (was 26.2). Concrete removal cost per square foot 29.6 (new). Concrete removal cost 35.3 (new). Driveway replacement 7.9 (new). Asbestos removal Columbia MO 14.3 (was 12.8 on 4 impressions). The other six are not reported by Search Console.

---

## 8. What shipped in Q4 2026

- **Content:** 23 posts from the Q4 schedule, including refreshes of the mobile home cost and concrete removal cost posts. Sitemap grew from 46 to 70 URLs.
- **New pages:** /demolition/asbestos-abatement/ (20 Oct), /demolition/commercial/ (8 Dec), /blog/ index (22 Nov), /estimate/ (1 Nov, reworked to a short Free estimate form 8 Dec). /consultation/ now redirects to /estimate/.
- **Positioning:** "Mid-Missouri's Only Demolition Specialist" on the hero and hub (23 Oct). /demolition/ title changed to target "demolition contractor Columbia MO" (22 Nov).
- **Internal links:** 60 links to town pages and posts, /services in the footer, the asbestos post linked to its service page, permit and cost posts linked from the hubs.
- **Leads:** form submissions go to the ATLAS Leads app with first-touch ad tracking (10 Nov). Consent required for calls and texts. Sticky call, text and estimate bar on phones.
- **Proof:** job notes from real Jobber jobs on the Columbia, Boonville and Fayette pages (23 Nov).
- **Measured for the first time:** reviews (18), citations (none), backlinks (none), map pack (first), GA4 leads and phone clicks.
- **Not done:** citation cleanup, backlinks, AI-search checks, PageSpeed, WebP pass, photos on money pages, job proof on four town pages.

---

## 9. For Chris to do

Work down the list as time allows. Nothing here has a deadline except the weekly rhythm at the bottom. Check them off in this file or just tell Claude.

**New this quarter**

- [ ] Give Claude two numbers for the scorecard: today's Google review count and roughly how many photos went onto the profile since October.
- [ ] Open pagespeed.web.dev on your phone, run the home page and /concrete/parking-lot-removal/, and send a screenshot of each. The automated check has been blocked three quarters running.
- [ ] Decide the CTA wording for good: "Free estimate" (what the site says since 8 Dec) or "Free consultation" (what the routines and the Notion table still say). Tell Claude and he'll make them match.
- [ ] Approve the blog task fix. It ran on time 8 of 25 times last quarter. The fix is a weekday schedule with catch-up, plus keeping the Mac awake at 1 PM.
- [ ] Say what the New Franklin job was (house, building, slab) and drop the 2026 job photos onto the T9 drive. Asked in November and December.

**Quick checks**

- [ ] Submit the estimate form once from your phone and confirm where the lead lands (Leads app, Jobber, email). Tell Claude the result.
- [ ] Instagram bio says "ATLAS Demolition & Site Work" and links to https://deployatlas.com. (The Facebook page name was confirmed on 23 Nov.)

**Photos and proof (unblocks the money pages and location pages)**

- [ ] A finished concrete pour photo and a finished parking lot photo, from the concrete sub if needed. Send to Claude.
- [ ] A rough list of past jobs by town: Columbia, Jefferson City, Fulton, Moberly, Fayette, Boonville, Ashland. One line each is enough.

**Free listings to create or claim (exact name, phone, https://deployatlas.com)**

- [ ] Apple Business Connect: businessconnect.apple.com (Apple Maps and Siri)
- [ ] Bing Places: bingplaces.com (can import from the Google profile)
- [ ] Nextdoor business page
- [ ] Yelp: claim the listing, fix the name, add 5 photos. Decline the ad calls.
- [ ] LinkedIn company page
- [ ] Angi free listing only (not Angi Leads)
- [ ] Yellow Pages / yp.com listing check

**Paid, worth it**

- [ ] Columbia Chamber of Commerce membership and directory listing (best local link available)
- [ ] BBB accreditation: hold until reviews pass 25 or a commercial buyer asks for it

**Legal and admin**

- [ ] Missouri fictitious name (DBA) filing for "ATLAS Demolition & Site Work" under Prex Land Services LLC
- [ ] Certificates of insurance on file from the concrete sub before the first subbed pour is sold
- [ ] Warranty language for subcontracted work added to the proposal template

**Old name cleanup (tell Claude which accounts you're signed into in Chrome and he'll do the edits)**

- [ ] Yelp
- [ ] Facebook page
- [ ] Instagram
- [ ] Nextdoor
- [ ] Any printed material, vehicle magnets, email signature

**Skip on purpose**

- HomeAdvisor, Angi Leads, Thumbtack. They sell small jobs to five contractors at once.

**Every week, 20 minutes**

- [ ] 2–3 job photos to the Google profile, caption with town and service
- [ ] 1 Google post
- [ ] Reply to every new review
- [ ] Ask for a review at every job completion; text the link the same day; ask them to describe the work

---

## 10. Routines (the machine)

| Routine | When | What it does | Source of truth |
|---|---|---|---|
| `atlas-weekly-blog` | Mon + Thu, 1:00 PM | Takes the next row from the Notion schedule, writes and publishes the post, marks the row DONE, texts the link. | Notion "Quarterly Atlas Blog Post" table |
| `atlas-monthly-seo-review` | 1st of the month, 1:00 PM | Crawl, 28 days of Search Console against the prior 28, blog queue check, appends a "Monthly update" to this file, texts a summary. | This file, section 6 |
| `atlas-quarterly-seo-plan` | 22nd of Mar, Jun, Sep, Dec, 1:00 PM | Full audit, scorecard against section 2, next quarter's plan file, 24 new Notion rows, texts the top three asks. | This file as template |

**Blog schedule for this quarter:** 24 rows in Notion, 4 Jan → 25 Mar, plus two carried December rows (Fulton commercial concrete, asbestos abatement cost) at the top of the table for this week's runs.

**Known gaps in the routines.** The blog task misses about half its runs. The 1 Nov monthly review left no update. This quarterly run fired six days late. PageSpeed has never returned a number. The routine prompts still say "free consultation" and name /consultation/, which the site retired on 8 Dec.
