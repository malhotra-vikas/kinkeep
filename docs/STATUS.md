# The Care File — where we are

**Updated:** 28 July 2026, end of day.
**Read this first when resuming.** It says what's built, what's blocking launch, and how to pick up.

---

## One-line status

The landing page is **built, wired to the live Google Sheet, and verified end to end locally.**
It is **not deployed** and **not tracking**. Four things block go-live; two need only you.

---

## Done and verified

| Thing | State |
|---|---|
| `landing/index.html` | Single self-contained page, ~29 KB, zero external requests on load |
| Headline A/B | Variant A live; B and C swappable via one constant |
| Founder price anchor | "$99 first year / standard $15 per month", price-anchored **waitlist — no payment, no checkout** |
| Form | email + `caring_status`, native validation, inline confirmation, friendly error with retry |
| Attribution | 5 × `utm_*` + `fbclid` + `offer` captured into hidden fields on load |
| Lead capture | **Live.** Real submit landed in the Sheet with every field populated |
| `landing/privacy.html` | Written, linked from footer, reachable at `/privacy` and `/privacy.html` |
| Railway config | `package.json` runs `serve . -l ${PORT:-3000}`, `serve` pinned as a dependency |
| Meta Pixel + `Lead` | Code in place, **commented out**, no-ops safely until an ID is pasted |

Verified submit (7/28 16:09) wrote: `email`, `caring_status`, `utm_source`, `utm_medium`,
`utm_campaign`, `utm_content`, `fbclid`, `offer=founder_99_first_year`. The Apps Script
redirect/CORS path works — that was the main technical risk and it's cleared.

---

## Blocking go-live

### 1. Rotate the Apps Script URL — the repo is public
`github.com/malhotra-vikas/kinkeep` is **public**, and the `/exec` URL is committed in
`92165bf` (`landing/index.html:544`). Anyone who finds it can POST junk rows straight into
the Leads sheet and corrupt the cost-per-qualified-lead number this whole test exists to produce.

Removing it from the current file is **not** enough — it's in git history.

Fix: Apps Script → **Deploy → New deployment** (this mints a *new* `/exec` URL) → archive the old
deployment → keep the new URL **out of git** via the env-var wiring in item 2.

### 2. Move the URL and pixel ID into Railway env vars
Follows from 1. Needs a small start-time substitution step so `landing/index.html` keeps
`PASTE_*` placeholders in git and the real values are injected at boot. **Not built yet** — ask
Claude to do it; it's a short change to `package.json` plus one script.

### 3. Domain + `contact@` email, then fill it into the privacy page
`landing/privacy.html:167` and `:186` both read `PASTE_CONTACT_EMAIL`. A privacy policy with no
working contact address is not a functioning privacy policy, and ad review notices.

**Decided:** the domain is **`thecarefile.com`** (chosen 2026-07-31, confirmed available at the
registry) and the site's address is **`contact@thecarefile.com`**, on free tiers. Still to do:
actually buy the domain.

Order of operations:
1. **Buy the domain**, then point its nameservers at **Cloudflare** (free plan).
2. **Set up forwarding** for `contact@` → your personal inbox. Two free options:
   - **Cloudflare Email Routing** (recommended) — built into the Cloudflare dashboard you're
     already in, adds the MX and SPF records for you, no third party. Free, unlimited addresses.
   - **ImprovMX** free tier — works fine, but it's a second vendor and you add its MX + SPF
     records by hand. Free tier is 25 aliases, forwarding only.
   Either way it's **forwarding only** — you receive at `contact@` but replies come from your
   personal address unless you also configure "send as" in Gmail.
3. **Send a real test email to `contact@`** and confirm it arrives. Don't skip this: a privacy
   policy pointing at an address that silently bounces is worse than no address, because you'd
   never learn that someone asked to be deleted.
4. **Then** replace `PASTE_CONTACT_EMAIL` in both places in `landing/privacy.html`.

### 4. Meta Pixel ID
`landing/index.html:30` and `:34`. Paste the numeric ID **and uncomment lines 20–35**. Without
it the page still works and leads still land, but there is no conversion optimization and no
cost-per-lead in Ads Manager.

---

## Then deploy

1. Push to GitHub (already has `origin`).
2. Railway → New Project → Deploy from GitHub repo → **Settings → Root Directory = `landing`**.
   Without that, Railway looks at the repo root, finds no `package.json`, and the build fails.
3. Custom domain: Railway → Settings → Networking → Custom Domain → it gives you a CNAME target,
   which you add in Cloudflare DNS.
   **Set that record to DNS-only (grey cloud), not proxied (orange cloud).** Proxying in front of
   Railway is the standard cause of redirect loops and cert-issuance failures here; if you do want
   the orange cloud later, Cloudflare SSL mode must be **Full (strict)**, never Flexible.
   Adding the domain in Cloudflare also gets you free HTTPS and is the same dashboard where email
   routing lives — do both in one sitting.
4. Verify the domain in Meta Business, or post-iOS14 you lose conversion attribution.
5. **Submit one real test lead through the live Railway URL**, confirm the row lands, then delete it.
   This is the step that catches a broken deployment before you spend money, not after.

---

## Housekeeping

- **Delete the test row** in the Sheet: `DELETE-ME-claude-test@kinkeep.invalid`, 7/28 16:09.
- Ads in `facebook-ads-pack.md` still promise a free list while the page now leads with a price.
  That ad-to-page mismatch raises cost. Update the three ad variants to mention founder pricing.

---

## Resuming tomorrow

```bash
cd /Volumes/SSD/builderspace/kinkeep/landing
npm install          # only if node_modules is gone
npm start            # → http://localhost:3000
```

There is no build step and no watcher — edit `index.html`, then **hard-refresh** (`Cmd+Shift+R`).

To test the form without touching the real Sheet:
```bash
node tools/mock-lead-endpoint.js    # separate terminal → :4000
```
then point `SCRIPT_URL` (`landing/index.html:544`) at `http://localhost:4000`.

Checking the phone layout: use DevTools device toolbar (`Cmd+Shift+M`), **not** by resizing the
window — at wide window widths the ≥640px styles apply and you get the desktop layout at phone height.

---

## Where things live

| What | Where |
|---|---|
| Lead endpoint | `landing/index.html:544` |
| Meta Pixel | `landing/index.html:14, 30, 34` (block is lines 20–35) |
| Headline variant | `landing/index.html:63` — `ACTIVE_VARIANT` |
| Price on/off | `landing/index.html:75` — `SHOW_PRICING` |
| Offer copy + price | `landing/index.html` — `CAREFILE.OFFER` |
| Privacy contact | `landing/privacy.html:167, 186` |
| Google Sheet | `1QER7WXqiatvMx5wWO7iNbdT0BT0WmDWVPKDODE6CzSk`, tab `Leads` |

---

## Decisions already made — don't re-litigate

- **Pricing is shown on the page.** This overrides the original "no pricing" guardrail; `CLAUDE.md`
  has been updated. Modelled on interpretis.ai.
- **No payment is taken.** Price-anchored waitlist only. Real pre-pay was considered and rejected:
  it creates refund obligations pre-product, and at a realistic pre-pay conversion rate $500 of
  traffic yields too few sales to conclude anything. **Do not add a checkout without asking.**
- **Price:** $99 first year, standard $15/month.
- **`SHOW_PRICING: false`** cleanly reverts to a no-price page and stamps those leads `no_price`,
  so price-vs-no-price stays measurable. The `offer` column is what makes the two arms distinguishable.
- **Select, not radio buttons**, for the qualifying question — compactness matters, the CTA is
  already tight against the fold.
- **`serve` must not use `-s`.** That's single-page-app mode; it rewrites every path to
  `index.html` and silently makes `privacy.html` unreachable. This bug already happened once.

---

## Known limitations

- **A failed submit loses the lead permanently.** One client-side POST, no retry, no queue, no
  server-side copy. On paid traffic each loss is spent money. A retry-and-queue is ~20 lines and
  needs no backend — not built, ask if you want it.
- **The endpoint is unauthenticated** by design. A sudden burst of identical rows is spam, not
  demand. Cheap fix if needed: a shared-secret field the script checks.
- **Above-the-fold on small phones:** price + email + qualifier clear the fold everywhere, but the
  button sits ~42px below on iPhone 14 and ~116px below on iPhone SE. Deliberate — closing that gap
  meant shrinking type below what a 45–55 audience should be reading.
