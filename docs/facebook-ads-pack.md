# The Care File — Facebook (Meta) Ads Pack

**Goal of this spend:** find out whether we can reach a qualified caregiver (a "Diane") and get her onto the early-access list at a cost that could ever support a real business. The output is **cost-per-qualified-lead, broken down by ad angle and audience.**

**Budget this week:** ~$500 total, ~$70/day over 7 days.
**Not a special ad category:** caregiving is not housing/employment/credit/politics, so normal age + gender + interest targeting is allowed.

---

## 1. Campaign structure (keep it simple)

**One campaign → two ad sets (audiences) → three ads (angles) in each.**

- **Campaign objective:** **Leads** (conversion location: Website). See the "learning phase" note below for how to optimize with low volume.
- **Budget:** Use **Advantage Campaign Budget (CBO)** at **$70/day**, let Meta distribute across the two ad sets. (If you prefer control, set $35/day per ad set instead.)
- **Schedule:** 7 days. Don't touch it for the first 3–4 days (see decision rules).

### Ad Set A — "Interest" audience
- Location: United States
- Age: **45–60**
- Gender: **Women** (Diane is overwhelmingly the lead caregiver; test broadening later)
- Detailed targeting (any of): **Caregiving**, **Alzheimer's Association**, **AARP**, **Aging**, **Elderly care**, **Assisted living**, **Dementia awareness**, **Home care**
- Placements: **Advantage+ (automatic)** to start — but expect **Facebook Feed** to do the heavy lifting for this age group.

### Ad Set B — "Broad" audience
- Location: United States
- Age: **45–60**
- Gender: **Women**
- Detailed targeting: **none** (let Meta's algorithm find them — broad often beats interest targeting now)
- Placements: Advantage+ (automatic)

> Running Interest vs Broad head-to-head tells you whether you even need to hand-pick audiences, which matters a lot for scaling later.

### The learning-phase reality (important)
A brand-new pixel won't have enough `Lead` events to optimize for conversions right away (Meta wants ~50/week per ad set to exit "learning"). With $70/day you likely won't hit that. So:
- **Start optimizing for "Landing page views"** (or link clicks) for the first few days so Meta spends efficiently and the pixel gathers `Lead` events.
- Once you've accumulated a couple dozen `Lead` events, **switch optimization to "Leads / conversions."**
- Cheaper alternative to compare against: a **Meta Instant Form** (native lead form, no landing page). It usually gets a much lower cost-per-lead but lower-quality leads and doesn't test your actual page. Optional: run one Instant Form ad as a benchmark.

---

## 2. The three ads (copy) — same three in each ad set

Each ad = **Primary text + Headline + Description + image**. These map to the three landing-page headline angles so the ad and page tell one continuous story (better relevance = lower cost).

### Ad 1 — "Overwhelm" (pairs with landing Variant A)
- **Primary text:**
  "If you've become the one who keeps track of everything for Mom or Dad — the meds, the doctors, the endless appointments — you know how heavy it gets carrying it alone.
  The Care File puts it all in one shared place your whole family can see, so you're not the only one who knows everything.
  Join the early-access list 👇"
- **Headline:** You shouldn't be the only one who knows everything.
- **Description:** One shared record for your parent's care.

### Ad 2 — "Source of truth" (pairs with Variant B)
- **Primary text:**
  "The discharge papers. The pill bottles. Four different doctor portals with four different passwords.
  Caring for an aging parent means keeping track of a hundred things at once — usually in your head.
  The Care File turns that scattered mess into one clear record: always current, always shared with your family. Get early access 👇"
- **Headline:** Everything about Mom & Dad's care, in one place.
- **Description:** Meds, doctors, appointments — finally organized.

### Ad 3 — "Sibling coordination" (pairs with Variant C)
- **Primary text:**
  "Tired of being your family's 'how's Dad doing?' hotline?
  The Care File keeps your siblings in the loop automatically — everyone sees the same updates, so you're not repeating yourself over text at 9pm.
  Join the early-access list 👇"
- **Headline:** Stop being your family's on-call answering service.
- **Description:** Keep siblings updated, without the endless texts.

**Call-to-action button:** "Sign Up" (or "Learn More").

---

## 3. Creative direction (images)

You need one image per ad. Keep it cheap and warm — this audience distrusts glossy ads.

- **Style:** simple, warm, real. A calm home setting; a woman 45–55 looking at her phone; hands sorting papers/pill bottles; a warm neutral background with the headline as bold text overlay.
- **Text-on-image** versions convert well here — put the headline right on the image in large readable type (keep text light; Meta no longer hard-caps text but cluttered images underperform).
- **Avoid:** beach-couple stock photos, hospital/clinical imagery, anything that looks like an insurance ad.
- **Format:** make a **1:1 (1080×1080)** and a **4:5 (1080×1350)** version; 4:5 wins in Feed. A **9:16** version helps if Stories/Reels get delivery.
- Fastest path: 3 simple text-overlay graphics in Canva, one per angle. UGC-style (a selfie-style video of a real caregiver telling her story) tends to outperform static — worth a v2 if the test shows promise.

---

## 4. UTM tracking (do NOT skip — this is how you get per-channel CAC)

In each ad, fill the **"URL parameters" / "Website URL" tracking** field so every click carries its source to the landing page (where the hidden form fields capture it). Use this scheme:

```
utm_source=facebook&utm_medium=paid_social&utm_campaign=carefile_earlyaccess&utm_content=ANGLE_AUDIENCE
```

Set `utm_content` per ad so you can tell angles and audiences apart, e.g.:
- Ad 1 in Ad Set A → `utm_content=overwhelm_interest`
- Ad 2 in Ad Set A → `utm_content=sourceoftruth_interest`
- Ad 3 in Ad Set B → `utm_content=siblings_broad`

(You can also use Meta dynamic params like `utm_content={{ad.name}}` if you name ads consistently.)

**Naming convention** (so the report is readable):
- Campaign: `The Care File | EarlyAccess | Leads`
- Ad sets: `A_Interest_W45-60_US` and `B_Broad_W45-60_US`
- Ads: `Overwhelm`, `SourceOfTruth`, `Siblings`

---

## 5. Step-by-step setup in Meta Ads Manager

1. **Prereqs:** a Facebook Page for The Care File, a Meta Business account, the **Meta Pixel installed on the landing page** with a **`Lead` event on form submit** (the landing-page prompt already asks for this). Verify the pixel fires using the Meta Pixel Helper Chrome extension before spending a dollar.
2. **Create campaign** → objective **Leads** → name it `The Care File | EarlyAccess | Leads` → turn **Advantage Campaign Budget ON**, set **$70/day**.
3. **Ad Set A** → Conversion location **Website** → Pixel selected → Performance goal **"Maximize landing page views"** (switch to conversions later) → set audience (A_Interest above) → placements Advantage+ → save.
4. **Duplicate Ad Set A → Ad Set B**, change the audience to Broad (remove detailed targeting), rename.
5. **Build 3 ads in each ad set** using the copy + images above; paste the UTM string into the URL parameters field (unique `utm_content` per ad); set the CTA button.
6. **Review** → check pixel is connected, previews look right on mobile, links resolve to the live Railway URL with UTMs intact.
7. **Publish.** Meta will review ads (usually < 24h).

---

## 6. What to watch + decision rules

Check once a day (not more — you'll starve the algorithm). Key numbers: **spend, link clicks, cost-per-landing-page-view, form submissions (Leads), and cost-per-qualified-lead** (qualified = Formspree answer is "Yes, actively" or "Just started").

- **Days 1–3:** let it run. Don't edit. You're waiting out the learning phase.
- **Day 3–4 check:** kill any single ad with lots of spend and near-zero clicks (bad creative). Note which **angle** and which **audience** is cheapest.
- **Day 5–7:** shift budget toward the winning ad set/angle; consider switching optimization to Leads if you have ~20+ events.
- **Rough read on results** (calibrate to your own LTV, don't over-anchor):
  - Landing-page CTR **> ~1%** = creative is resonating; **< 0.5%** = weak angle.
  - Landing-page → signup conversion **> ~10%** = page + message are aligned; **< 3%** = page or targeting mismatch.
  - **Cost-per-qualified-lead** is the headline number. If even your best angle/audience can't get qualified Dianes at a price any believable subscription LTV could support, that's the real finding — the consumer-paid channel is broken, and you pivot to partnership/employer distribution.

---

## 7. Guardrails

- Don't run more than 3 ads per ad set — you'll split the budget too thin to learn anything.
- Don't judge before day 3 or before ~$150 spent; early numbers are noise.
- Keep the ad promise and the landing page promise identical — mismatch tanks conversion and raises cost.
- Qualified-lead rate matters more than raw lead count. 40 cheap "just interested" emails is a worse result than 12 "Yes, actively" caregivers.
