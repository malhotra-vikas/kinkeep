# The Care File — Launch Week Runbook

**This week's goal:** get a live landing page on Railway, drive ~$500 of Meta traffic to it, and come out with a real **cost-per-qualified-lead** number (plus which message angle wins). Building the *product* is not this week's job — validating demand is.

**Working name:** The Care File · **Host:** Railway · **Ads:** Meta/Facebook · **Leads:** Google Apps Script → Google Sheet (no new SaaS — see `lead-capture.md`)

---

## The week at a glance

| Day | Focus | Outcome |
|-----|-------|---------|
| **Mon** | Set up accounts + generate the page | Page generated, Formspree + domain + FB Page ready |
| **Tue** | Deploy to Railway + wire tracking | Live URL, pixel firing, test lead lands in your sheet |
| **Wed** | Build ad creative + campaign | 3 images made, campaign built (not yet live) |
| **Thu** | Launch ads | Ads live and approved |
| **Fri–Sun** | Monitor + optimize | Daily numbers logged; kill losers, feed winners |
| **Sun** | Read the result | Cost-per-qualified-lead by angle/audience; go/no-go call |

---

## Monday — accounts + page

1. **Lock the name + domain.** ✅ Name is **The Care File**, domain is **`thecarefile.com`** (chosen 2026-07-31). Buy it at Cloudflare and point the nameservers there — you'll point it at Railway on Tuesday.
2. **Set up lead capture** (recommended below — no new product). Create the Google Sheet + Apps Script web app from `lead-capture.md` and copy its `/exec` URL.
3. **Generate the landing page** by pasting the `landing-page-prompt.md` brief into your AI builder (v0 / Lovable / Bolt). Paste your Formspree endpoint where the prompt marks the placeholder. Download/export the project or push it to a GitHub repo.
4. **Create the Facebook Page** for The Care File (needed to run ads) and a Meta Business account if you don't have one.
5. **Create the Meta Pixel** in Events Manager; copy the pixel ID for tomorrow.

### Recommended lead capture: **Google Apps Script → Google Sheet** (no new product)
You don't want to sign up for another SaaS, so skip Formspree. Use a **Google Apps Script web app** bound to a Google Sheet: your form POSTs to a Google-hosted URL that appends each lead (email + qualifying answer + hidden UTM fields) straight into the sheet that's already your CAC tracker. Uses only your Google account, free, full design control. Full setup + copy-paste code is in `lead-capture.md`.
- Want something live in five minutes with **zero signup at all**? **FormSubmit.co** — point the form at your email, confirm once, leads arrive by email. Keep it as a fallback; the Apps Script route is nicer because the data lands pre-structured in your sheet.

---

## Tuesday — deploy to Railway + wire tracking

### Deploy on Railway
Railway deploys straight from a GitHub repo. Two cases depending on what your AI builder produced:

**If it's a Next.js / Node app (v0, Lovable, Bolt often output this):**
1. Push the project to a GitHub repo.
2. In Railway: **New Project → Deploy from GitHub repo →** pick the repo.
3. Railway auto-detects Next.js/Node (Nixpacks), installs, builds, and runs it. No config needed for a static-ish marketing page.
4. When the build finishes, open the generated `*.up.railway.app` URL and confirm the page loads.

**If it's a plain static `index.html`:**
1. Put the files in a repo with a tiny `package.json` so Railway knows how to serve it:
   ```json
   {
     "name": "carefile-landing",
     "scripts": { "start": "npx serve -s . -l $PORT" }
   }
   ```
2. Railway → New Project → Deploy from GitHub repo → it runs `npm start` and serves the static files on `$PORT`.
3. Confirm the live URL loads.

**Custom domain:**
1. Railway → your service → **Settings → Networking → Custom Domain** → enter `thecarefile.com` (or `www.`).
2. Railway shows a **CNAME** target. Add that CNAME at your domain registrar's DNS.
3. Wait for it to verify (minutes to a couple hours); Railway issues HTTPS automatically. Use the custom domain in your ads (looks trustworthy; UTMs still work).

### Wire + TEST tracking (do not skip)
1. Paste the **Meta Pixel ID** into the page (the prompt left a placeholder) and confirm the base pixel + the **`Lead` event on submit** are present.
2. Install the **Meta Pixel Helper** Chrome extension. Load your live page → it should show the pixel firing. Submit a **test lead** → it should fire the `Lead` event.
3. Confirm the **test lead lands in your Google Sheet** (via the Apps Script endpoint), and that the **UTM fields are captured** — visit your page with a test query string like `?utm_source=test&utm_medium=test&utm_content=test123` and check that `test123` shows up on the lead record. If UTMs don't carry through, fix this before spending anything — it's the difference between a useful test and a wasted one.

---

## Wednesday — creative + build the campaign

1. **Make 3 ad images** (one per angle) — simplest path is text-overlay graphics in Canva (1080×1350 + 1080×1080). Direction is in `facebook-ads-pack.md`.
2. **Build the campaign** in Ads Manager exactly per the pack: 1 campaign, 2 ad sets (Interest / Broad), 3 ads each, UTMs filled in, naming convention applied. Build it but **don't publish yet** — sleep on the copy.

---

## Thursday — launch

1. Final review: pixel connected, mobile previews clean, every ad's link opens the live custom-domain URL with its UTM string intact.
2. **Publish.** Approval usually takes a few hours to a day. Once live, do one more real click-through from your phone to confirm the whole funnel (ad → page → submit → sheet) works end to end.

---

## Friday–Sunday — monitor + optimize

Check **once a day.** Log the numbers in your tracker sheet. Follow the decision rules in `facebook-ads-pack.md`:
- Don't edit anything for the first ~3 days / first ~$150 (learning phase).
- Then kill dead ads, shift budget to the winning angle/audience.
- Track the one number that matters: **cost per *qualified* lead** (answer = "Yes, actively" or "Just started").

---

## Google Sheet CAC tracker (set up Monday, fill daily)

One tab **"Leads"** (auto-filled by the Apps Script): timestamp · email · caring_status · utm_source · utm_medium · utm_campaign · utm_content · utm_term · fbclid · offer.

`offer` records which price anchor the visitor saw (`founder_99_first_year` or `no_price`) — slice by it to compare the price-shown and no-price arms.

One tab **"Daily"** (you fill each evening):

| Date | Ad set | Angle (utm_content) | Spend | Link clicks | Landing views | Leads | Qualified leads | Cost/qualified lead |
|------|--------|--------------------|-------|-------------|---------------|-------|-----------------|---------------------|

`Cost/qualified lead = Spend ÷ Qualified leads`. This single column, sliced by angle and audience, is the deliverable for the whole week.

---

## End-of-week decision

By Sunday you should be able to answer:
1. **Can we reach Diane affordably?** What's the cost per qualified lead on the best angle/audience?
2. **Which message wins?** (overwhelm / source-of-truth / siblings) — this feeds your product positioning, not just ads.
3. **Interest vs Broad** — do we need hand-picked audiences or does Meta find them?
4. **Go / no-go:** if qualified-lead cost is plausibly supportable by a real subscription price, keep going and start the concierge test with these warm leads. If it's wildly expensive on every angle, that's your signal to pivot to partnership/employer distribution before building anything.

---

## Pre-launch checklist

> Live status is tracked in **`STATUS.md`** — read that first when resuming.

- [x] Google Sheet + Apps Script web app deployed; `/exec` URL wired in
- [x] Landing page built in `landing/` (not generated by an AI builder — hand-built to the brief)
- [x] Privacy page written and linked
- [x] Test lead lands in the sheet **with UTM fields captured** (verified locally 7/28)
- [ ] Name confirmed + domain purchased
- [ ] Domain's nameservers pointed at Cloudflare (free plan)
- [ ] `contact@<domain>` forwarding live — Cloudflare Email Routing (preferred) or ImprovMX free tier
- [ ] Test email sent to `contact@` and confirmed received
- [ ] **Apps Script URL rotated** — the current one is committed to a public repo
- [x] `PASTE_CONTACT_EMAIL` replaced in `landing/privacy.html` (2 places)
- [ ] Deployed on Railway (root directory = `landing`); custom domain live with HTTPS
- [ ] Meta Pixel fires; `Lead` event fires on submit (verified with Pixel Helper)
- [ ] Facebook Page + Business account + Pixel ready
- [ ] Ad copy updated to match the page's founder-pricing promise
- [ ] 3 ad images made
- [ ] Campaign built per the ads pack (UTMs + naming)
- [ ] Full funnel tested from a phone **against the live Railway URL** before spending
- [ ] Tracker sheet ready
