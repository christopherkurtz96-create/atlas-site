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
| PageSpeed | Measured by hand on 28 Dec (table below). The API returned "quota exceeded" for the third quarter-end in a row. |
| GA4, 90 days | 936 sessions. Organic search 268, direct 516, paid search 103, organic social 22, AI assistants 13, referral 5. |

**PageSpeed Insights, 28 Dec (lab data; no real-user data yet)**

| Page | Device | Performance | Accessibility | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Home | Mobile | 97 | 93 | 92 | 1.5 s | 170 ms | 0.004 |
| Home | Desktop | 100 | 93 | 92 | 0.4 s | 20 ms | 0.033 |
| /concrete/parking-lot-removal/ | Mobile | 100 | 92 | 100 | 1.5 s | 50 ms | 0.002 |
| /concrete/parking-lot-removal/ | Desktop | 98 | 92 | 100 | 0.9 s | 90 ms | 0.035 |

Flags: about 7 MB of oversized images on the home page, seven "Learn More" links with no descriptive text, render-blocking font and stylesheet requests, minor contrast and heading-order items. The first two were fixed the same day (section 8).

**Local search, hand check 28 Dec (signed out, location Columbia)**

| Query | Map pack | Organic |
|---|---|---|
| demolition contractor columbia mo | 1st | 1st (home page) |
| concrete removal columbia mo | 2nd, behind Lage's Concrete | 2nd (/concrete/concrete-removal/), behind Watson Concrete |
| parking lot removal columbia mo | 1st | 1st (/concrete/parking-lot-removal/) |

Google reviews: 19 at 5.0.

**AI search, hand check 28 Dec (signed out)**

ATLAS was named in 4 of 4 ChatGPT answers and 4 of 4 Gemini answers for the three head queries and "how much to remove a mobile home in Missouri." ChatGPT listed ATLAS first for the demolition query, third of five for concrete removal, and after four others for parking lots. Gemini listed ATLAS first for demolition and parking lots. Both quote the mobile home price ranges from the service page. Perplexity would not answer signed out.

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

1. The parking lot page ranks first in the map pack and in organic for "parking lot removal columbia mo," but drew only 6 reported impressions all quarter and has not been recrawled since launch. The local query is won; the volume is in the cost and replacement terms, where the site has no page-1 position yet.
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
| "demolition contractor Columbia MO" web result | not on page 1 | page 1 | Home page first in organic, ATLAS first in the map pack (hand checks 23 Nov and 28 Dec) | **Hit.** |
| Mobile home removal cost post | position 12 | ≤5 | 7.8 on 1,967 impressions, 12 clicks | **Missed.** Up four places; clicks came after the 20 Nov refresh. |
| Concrete queries, total impressions | 13 | 1,500 | 448 | **Missed.** 34x the baseline, 30% of the target. |
| Parking lot and driveway queries | 0 | first page-1 rankings | "driveway replacement" at 7.9 (52 impressions); "parking lot removal columbia mo" first in organic and the map pack (hand check 28 Dec) | **Hit.** The parking lot term has almost no reported volume yet. |
| Google reviews | 11 (5.0) | 25, 5 naming concrete | 19 (5.0) on 28 Dec | **Missed.** Eight new in the quarter against a target of 14. |
| GBP photos added per month | ad hoc | 10+ | not readable from here | **Chris to fill.** |
| Lead form submissions | no baseline | tracked from day one | Tracked. GA4 shows 10 `consultation_submit` and 5 `generate_lead` events | **Hit.** Counts may include test submissions. |
| Phone clicks from site | not tracked | tracked from day one | Tracked. 6 `phone_click` events | **Hit.** |

Four hit, five missed, one waiting on Chris's number (GBP photos).

### Q1 2027 baseline and targets

Baseline window: 27 Sep – 25 Dec 2026. Hit targets are raised by half. Missed targets carry over unchanged.

| Metric | Baseline | 31 Mar target |
|---|---|---|
| Organic clicks per 90 days | 101 | 300 |
| Non-brand impressions per 90 days (reported queries) | 2,903 | 12,000 |
| "demolition contractor Columbia MO" | first in map pack and organic (28 Dec) | holds first in both, checked by hand monthly |
| "concrete removal Columbia MO" | second in map pack and organic (28 Dec) | first in one of the two |
| /demolition/ hub, average position | 38.3 | 20 or better |
| Mobile home removal cost post | position 7.8 | ≤5 |
| Concrete queries, total impressions | 448 | 1,500 |
| "driveway replacement" | position 7.9 | top 5 |
| Parking lot queries | local term first by hand check; none reported with volume | one query with 10+ reported impressions on page 1 |
| /concrete/parking-lot-removal/ impressions | 6 | 150 |
| Google reviews | 19 on 28 Dec | 25, at least 5 naming concrete or a parking lot |
| AI answers naming ATLAS (ChatGPT + Gemini, 4 queries each) | 8 of 8 | 8 of 8, and listed in the top 3 for concrete removal and parking lots |
| GBP photos added per month | Chris to fill | 10+ |
| Lead form submissions per 90 days (GA4) | 15 | 23 |
| Phone clicks per 90 days (GA4) | 6 | 9 |

---

## 3. The four lanes

### Lane A — Local pack (Google Business Profile)

The profile link sent 29 of the quarter's 101 clicks, at position 4.8. It is the best-performing asset ATLAS has. Reviews and photos are what hold it.

- Reviews: 19 → 25. Ask at every completion, text the link the same day, ask them to name the work and the town.
- Photos: 2–3 a week from real jobs, captioned with town and service. Correction to the November note: the Drive folder `ATLAS/Media - iCloud Import` holds 635 files from ten 2026 jobs through 27 Aug, including 186 from the New Franklin house demolition. Jobs after August are not in it, and there is still no finished pour or finished parking lot photo.
- One GBP post a week, alternating demolition and concrete. CTA matches the site: "Request a free estimate."
- Land clearing impressions on the profile fell from 2,312 to 30. The October services cleanup worked. No further action.
- Monthly hand check from Columbia: "demolition contractor columbia mo," "concrete removal columbia mo," "parking lot removal columbia mo." Record map pack and organic position.

### Lane B — Organic (site and content)

**Parking lot page.** First for the local query, six reported impressions, no crawl since 24 Sep.
- January week 1: request indexing in Search Console (Chris or Kelly, from the Search Console screen; there is no API for it).
- Internal links are already in place: the nav, the home card, /concrete/, /demolition/commercial/ and all five parking lot posts link to it. No link work needed.
- Add a "recent work" block the day a finished lot photo exists.
- Four of the quarter's Thursday posts link to it (replacement cost, base, property managers, drainage).

**Refresh lines, pages losing ground**
- /blog/house-demolition-cost-columbia-mo: 2026–27 numbers, one-sentence answer with the range at the top, link from /demolition/structural/.
- /blog/demolition-permit-columbia-mo: confirm the fees and the city's process are current, add a link to the new Boone County permit post when it publishes (8 Feb).
- /blog/demolition-debris-disposal-columbia-mo: fell from 8.6 to 19.9. Add tonnage and tipping-fee numbers, link the concrete recycling post.
- /blog/hire-demolition-contractor-columbia-mo: refresh row in Notion, 18 Jan, aimed at "demolition contractor Columbia MO."
- /blog/concrete-removal-cost-columbia-mo: reworked 8 Dec for the head term. Give it until the February update, then the 11 Mar refresh row adds the sidewalk, patio, slab and driveway removal variants.

**Content for clusters with demand and weak positions**
- "Demolition estimate near me" (148 impressions, position 65): 1 Feb post on what a written bid should include. /estimate/ got 200 words on what the estimate covers, what ATLAS bids and where it works (done 28 Dec).
- Concrete removal variants (sidewalk, driveway, slab, patio: about 60 impressions at 20–36): 21 Jan and 28 Jan posts, then the March refresh.
- Driveway replacement (52 at 7.9): 7 Jan process post linking to /concrete/driveway-replacement/. Add "driveway replacement" to that page's H1 or first sentence if it isn't there.
- Asbestos (173 impressions, money page at 13.2): the unpublished 21 Dec abatement cost row runs this week. 25 Jan pre-demolition inspection checklist ("pre demolition inspection," 33 impressions at 21.9).
- Mobile home variants (ten queries at 9–13): add the single-wide and double-wide price table to /demolition/mobile-home-removal/ and link it from the cost post's first screen. Carried from the December update.

**Town pages.** All seven already say ATLAS does not do leveling or patch repair, which is the sentence the "concrete repair" searches match; nothing to rewrite there. Jobber shows completed 2026 work only in Columbia (six jobs) and New Franklin (one), so on 28 Dec the "we work here regularly" lines on the other pages were reworded to service-area statements and the New Franklin note now names the job (house and shed, hole filled, lot graded). Job notes and photos go on as real jobs finish. Next: pull three New Franklin photos from Drive onto the Boonville and Fayette pages. Town posts this quarter: Jefferson City (11 Jan), Moberly (11 Feb), Fayette (8 Mar).

**New clusters seen, noted, not chased**
- St. Joseph demolition (712 impressions at 50+). Three hours away. Ignore. If it grows, check /demolition/ for wording that reads as statewide.
- Industrial and plant demolition ("specialist demolition contractors," "industrial dismantling contractor," "plant demolition contractor": about 130 impressions at 40–60). National intent. The 1 Mar commercial building demolition post covers the local version. No industrial page.
- "Concrete contractor Columbia MO" (17 at 19.8). Watch. ATLAS is a removal-and-replacement contractor, not a general flatwork shop, so this is a GBP category question before it is a content question.

**Publishing.** 24 posts from the Notion schedule, 4 Jan → 25 Mar, Monday demolition and Thursday concrete, plus the two carried December rows this week. Run `tools/site-build/site_pass.py --no-delete` and `build_blog_index.py` after each post.

### Lane C — AI search

GA4 now reports an "AI Assistant" channel: 13 sessions from 10 people this quarter. Small, but it is the first measured AI traffic.

1. Keep the structured facts current: Business, FAQ and Service schema, `llms.txt`, price ranges on the pages.
2. Add the three new service pages from Q4 (commercial, asbestos, estimate) to `llms.txt` if they are missing.
3. Monthly hand check: ask ChatGPT, Perplexity and Gemini the three head queries and "how much to remove a mobile home in Missouri." Record whether ATLAS is named and which page is cited. Baseline taken 28 Dec: 8 of 8 on ChatGPT and Gemini (section 1). Perplexity needs a signed-in check.
4. Citations (Lane D) are the AI lever. Engines cannot confirm a business that only exists on its own site and Facebook.

### Lane D — Citations and links

The 23 Nov check found no third-party listings beyond Facebook and no backlinks. The 28 Dec check found one: a claimed, verified Rooted CoMo listing (rootedcomo.com/listing/atlas-demolition-site-work/) with the right name, phone and a followed link to the site. It only lacks business hours. The rest of the October citation work has not happened and sits in section 9.

- Instagram still shows the name "ATLAS Demo & Site." Both Instagram and Facebook link to `http://www.deployatlas.com`, which redirects twice. Facebook's About line still says "demolition and land clearing." All three need an edit from someone signed in.

- January: Bing Places, Apple Business Connect, Yelp. All free, two import from the Google profile.
- February: BBB profile check, Nextdoor, LinkedIn, Angi free listing, Yellow Pages.
- March: Columbia Chamber membership, Venture tier at $500 a year (one directory category and a listing with a website link). One supplier or sub link to the parking lot page.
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
| Claude | Mon + Thu (weekday catch-up) | Post publishes via the task. Run site_pass. |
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
- **Not done:** citation cleanup, backlinks, WebP pass, photos on money pages, job proof on four town pages.
- **28 Dec, after the audit:** home page images cut from 8.7 MB to about 2.5 MB (five files resized and recompressed, the About photo now lazy-loads). The seven "Learn More" links on the home page now name their service. /estimate/ gained a section on what the estimate covers. Town page wording brought in line with Jobber. Not changed: the render-blocking font and stylesheet requests, because both pages already score 97–100 on performance.

---

## 9. For Chris to do

Work down the list as time allows. Nothing here has a deadline except the weekly rhythm at the bottom. Check them off in this file or just tell Claude.

**New this quarter**

- [ ] Give Claude one number for the scorecard: roughly how many photos went onto the Google profile since October. (Review count came in on 28 Dec: 19.)
- [ ] Request indexing for /concrete/parking-lot-removal/ in Search Console (URL inspection, "Request indexing").
- [x] CTA wording decided 28 Dec: "Free estimate" everywhere. Notion table and all three routine prompts updated.
- [x] Blog task fix approved 28 Dec: it now runs every weekday at 1 PM and publishes up to two overdue posts per run.
- [ ] Add Claude to Login Items (System Settings, General, Login Items) so it reopens after a restart or power loss. The Mac is already set to never sleep and to restart after power loss, so no wake schedule is needed.
- [ ] Drop photos onto the T9 drive for the jobs missing from Drive: Columbia deck removal and bathroom gut (June), the Vandiver Place and Clark mobile homes (October), the two Columbia interior jobs (November), the Rocheport greenhouse, deck and fence removal (November), and anything shot after 27 Aug.
- [ ] Say whether any finished work exists in Jefferson City, Fulton, Moberly, Fayette, Boonville or Ashland that is not in Jobber. Until then those pages make no job claims.
- [ ] Approve the Instagram name, the two website links and the Facebook About line being changed (Instagram: "ATLAS Demolition & Site Work"; both links: https://deployatlas.com; Facebook About: drop land clearing, add concrete).

**Quick checks**

- [ ] Submit the estimate form once from your phone and confirm where the lead lands (Leads app, Jobber, email). Tell Claude the result.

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
| `atlas-weekly-blog` | Every weekday, 1:00 PM | Posts are dated Mon and Thu. Each run publishes up to two overdue rows from the Notion schedule, marks them DONE and texts the link. Tue, Wed and Fri runs exit silently when nothing is overdue. | Notion "Quarterly Atlas Blog Post" table |
| `atlas-monthly-seo-review` | 1st of the month, 1:00 PM | Crawl, 28 days of Search Console against the prior 28, blog queue check, appends a "Monthly update" to this file, texts a summary. | This file, section 6 |
| `atlas-quarterly-seo-plan` | 22nd of Mar, Jun, Sep, Dec, 1:00 PM | Full audit, scorecard against section 2, next quarter's plan file, 24 new Notion rows, texts the top three asks. | This file as template |

**Blog schedule for this quarter:** 24 rows in Notion, 4 Jan → 25 Mar, plus two carried December rows (Fulton commercial concrete, asbestos abatement cost) at the top of the table for this week's runs.

**Outside this repo.** Two routines run elsewhere as of 28 Dec: a Monday 8 AM social and GBP draft routine, and a first-Monday local and AI search check that repeats the 28 Dec hand checks. Their results should be copied into the monthly update here.

**Known gaps in the routines.** The blog task misses about half its runs. The 1 Nov monthly review left no update. This quarterly run fired six days late. The PageSpeed API has never returned a number (the 28 Dec figures were taken by hand). The routine prompts were switched to "Free estimate" and /estimate/ on 28 Dec.

---

## Monthly update — 2027-01-01

### Numbers (28 days vs prior 28)

Windows: 2 Dec – 29 Dec 2026 against 4 Nov – 1 Dec 2026.

| Metric | This 28 days | Prior 28 | Change |
|---|---|---|---|
| Clicks | 27 | 31 | −13% |
| Impressions | 3,574 | 2,201 | +62% |
| Average position | 22.1 | 14.2 | 7.9 worse |
| Non-brand impressions (reported queries) | 1,613 | 649 | +149% |
| St. Joseph queries (noise) | 679 at 51.7 | 115 at 55.2 | +490% |

Read the position line with the St. Joseph line. Twelve St. Joseph queries put 679 impressions on the home page and /demolition/ at position 50+. That is most of the impression gain and all of the position loss. Take them out and impressions are up roughly 39% (about 2,900 against 2,090).

No reported query earned a click this window. The 27 clicks came from the home page (6), the Google profile link (5), the asbestos inspection post (3), the permit post (3), the mobile home cost post (2) and the hub (2). The mobile home post is where the clicks went: 8 down to 2 at the same position, in the last four weeks of the year.

**Tracked queries**

| Query | Position | Impressions | Prior position | Change |
|---|---|---|---|---|
| demolition contractor Columbia MO | not seen | — | not seen | — |
| house demolition Columbia MO | not seen | — | not seen | — |
| mobile home removal cost | 8.6 | 7 | 21.0 | up 12.4 |
| mobile home demolition cost | 11.9 | 46 | 13.0 | up 1.1 |
| concrete removal Columbia MO | not seen | — | not seen | — |
| concrete removal cost per square foot | 22.8 | 8 | 37.8 | up 15.0 |
| concrete removal cost | 43.0 | 22 | 32.3 | down 10.7 |
| parking lot removal Columbia MO | not seen | — | not seen | — |
| driveway replacement | 6.3 | 49 | 12.0 | up 5.7 |
| concrete driveway replacement Columbia MO | not seen | — | not seen | — |
| demolition Jefferson City MO | not seen | — | not seen | — |
| asbestos removal Columbia MO | 11.4 | 9 | 11.4 | flat |

**Top 15 non-brand queries by impressions**

| Query | Impressions | Position | Prior |
|---|---|---|---|
| demolition estimate near me | 104 | 52.1 | 37 at 79.2 |
| demolition company st joseph mo | 82 | 53.6 | 39 at 55.4 |
| house demolition st joseph mo | 81 | 51.0 | 25 at 56.3 |
| structure demolition st joseph mo | 79 | 55.5 | 3 at 60.0 |
| commercial demolition st joseph mo | 69 | 44.9 | 2 at 45.5 |
| residential demolition st joseph mo | 67 | 53.2 | 30 at 54.1 |
| building demolition st joseph mo | 64 | 48.8 | new |
| demolition services st joseph mo | 53 | 51.3 | 12 at 54.7 |
| selective demolition st joseph mo | 53 | 51.3 | 2 at 62.0 |
| driveway replacement | 49 | 6.3 | 14 at 12.0 |
| demolition contractor st joseph mo | 46 | 54.6 | new |
| mobile home demolition cost | 46 | 11.9 | 25 at 13.0 |
| industrial dismantling contractor | 45 | 41.3 | new |
| demolition for site preparation branson, mo | 43 | 39.2 | new |
| specialist demolition contractors | 42 | 58.5 | 20 at 64.2 |

**Top 10 pages by impressions**

| Page | Impressions | Clicks | Position | Prior |
|---|---|---|---|---|
| / | 737 | 6 | 46.1 | 276 at 30.1 |
| /blog/mobile-home-removal-cost-mid-missouri | 657 | 2 | 7.7 | 499 at 7.5 |
| /demolition/ | 580 | 2 | 42.2 | 123 at 36.0 |
| /blog/asbestos-inspection-before-demolition-missouri | 332 | 3 | 9.6 | 341 at 8.3 |
| /blog/concrete-removal-cost-columbia-mo | 224 | 0 | 15.8 | 166 at 18.1 |
| / (Google profile link) | 156 | 5 | 5.6 | 251 at 6.7 |
| /blog/house-demolition-cost-columbia-mo | 146 | 0 | 9.3 | 108 at 5.5 |
| /locations/fayette-mo | 140 | 0 | 42.9 | 42 at 16.2 |
| /blog/demolition-permit-columbia-mo | 131 | 3 | 7.8 | 112 at 8.3 |
| /locations/fulton-mo | 115 | 1 | 24.3 | 69 at 14.6 |

**Clusters that moved more than 30%**

- St. Joseph demolition: 115 → 679 impressions. Noise, three hours away. Lands on the home page (497), /demolition/ (270) and the Fayette page (65).
- Industrial and plant demolition: 31 → 186 at 50.8. National intent, lands on /demolition/.
- Driveway: 22 → 79 impressions, position 15.9 → 13.7. The head term is at 6.3. Best real gain of the month.
- Demolition estimate and "near me": 63 → 141, position 49.2 → 41.9. The 28 Dec copy on /estimate/ had one day in this window, so this is not that yet.
- Concrete, all queries: 109 → 183 at 25.3. The "concrete repair <town>" searches (69 impressions at 12–16) land on the Fayette, Moberly and Ashland pages.
- Asbestos: 69 → 44, position 12.9 → 14.7. Down 36%.
- Permit queries: 11 → 3. Small numbers, but the permit post itself held at 7.8 with 3 clicks.
- Parking lot: 1 impression. The page is still not being crawled.
- The Fayette, Fulton, Ashland and Boonville pages show positions 10–27 worse. That is St. Joseph and industrial impressions landing on them, not lost ground on local terms.

### Site check

72 pages, average 275 ms, 0 issues. All seven host, redirect and error checks pass. No fixes needed.

### Blog

Shipped 6 in December (7, 10, two on 17, two on 28 Dec; counted from git, since the Notion table was replaced on 28 Dec and only shows the two carried rows as DONE). Missed 0 open. Queue depth 24 (4 Jan → 25 Mar). Rows added 0.

### Suggestions (ranked by expected impact)

1. Rewrite the title and meta description on the mobile home cost post to lead with the price range, and put the single-wide and double-wide table on /demolition/mobile-home-removal/. It is the largest page on the site by real impressions (657 at 7.7) and it got 2 clicks; the listing is being seen and passed over.
2. Put "driveway replacement" in the H1 or first sentence of /concrete/driveway-replacement/ before the 7 Jan post links to it. The term moved from 12.0 to 6.3 on 49 impressions and is the closest concrete query to the top 5.
3. Pull the house demolition cost refresh forward from February to the week of 4 Jan. The post fell from 5.5 to 9.3 on 146 impressions, and Monday's house demolition post will link straight to it.
4. Link /demolition/ to /estimate/ with the words "demolition estimate" in the link. "Demolition estimate near me" is the top non-brand query (104 impressions, 79 → 52) and Google shows the hub for it twice as often as the estimate page.
5. Do the statewide-wording check on the home page and /demolition/ that section 3 called for if St. Joseph grew. It grew six times over. It costs no clicks, but it buries the average position figure, so future updates should report impressions and position with St. Joseph removed.

### For Chris this month

- Request indexing for /concrete/parking-lot-removal/ in Search Console (URL inspection, "Request indexing"). Two minutes. One impression in 28 days.
- Create the Bing Places listing at bingplaces.com by importing the Google profile. Ten minutes. Still zero citations beyond Rooted CoMo and Facebook.
- Text the review link to the last three finished jobs and ask them to name the work and the town. 19 reviews against a target of 25.
