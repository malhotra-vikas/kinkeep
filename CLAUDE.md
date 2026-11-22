# CLAUDE.md — The Care File project context

Read this first, then skim `docs/` before doing work. This file orients you; the docs have the detail.

## What this is
**The Care File** — an early-stage product idea: one shared, always-current record for a family caring for an aging parent, so the lead caregiver isn't the only one who knows everything.

**We are NOT building the product yet.** Current stage is **demand validation**. This week's only goal: ship a landing page + run ~$500 of Meta ads to measure **cost per qualified lead**. Every technical choice should serve "get a live, fast, tracked landing page," not "build a scalable app."

## Who we're building the page for
"Diane" — a 45–55-year-old working daughter who just became the lead caregiver after a trigger event (a fall, a hospital discharge, a dementia diagnosis). Overwhelmed, time-poor, reading on her phone. Tone: warm, respectful, plain language. Never clinical, never pity, never "senior-care-industry."

## Repo layout
```
docs/
  launch-week-runbook.md    day-by-day plan (Railway deploy steps, tracking) — the master plan
  landing-page-prompt.md    full spec for the landing page (copy, structure, design, tech)
  facebook-ads-pack.md      ad copy, audiences, UTM scheme — for cross-checking the page matches the ads
  lead-capture.md           how leads are captured (Google Apps Script → Sheet). Has ready code.
landing/                    the landing page code goes HERE (currently just a README placeholder)
```

## Your first task
Build the landing page in `landing/` per `docs/landing-page-prompt.md`. Specifically:
1. A single, self-contained, **static** page (`landing/index.html`, inline or linked CSS/JS — no heavy framework needed). It must be **mobile-first and fast** (this runs on paid traffic).
2. Implement the **default headline (Variant A)** and leave B and C as easy-to-swap commented constants.
3. Wire the form to the **Google Apps Script** approach in `docs/lead-capture.md`: fields = `email` + `caring_status` (required qualifying question); capture `utm_*` into hidden fields on load; POST as `application/x-www-form-urlencoded` (avoid the CORS preflight); show inline confirmation; fire the Meta `Lead` event on success. Use a clearly-marked `PASTE_APPS_SCRIPT_EXEC_URL` placeholder.
4. Add placeholders for the Meta Pixel (`<head>`) and mark where the pixel ID goes.
5. Make `landing/` **Railway-deployable as a static site** — add the `package.json` with the `serve` start script noted in `landing/README.md`.

## Guardrails — do NOT
- Don't invent testimonials, logos, press, or user counts. It's honest early access.
- Don't make medical claims or imply medical advice.
- Don't add a login or a dashboard — it's a pre-product waitlist.
- **Pricing IS shown** (changed 2026-07-28): the page carries a "Founding Member Offer" price anchor — **$99 for your first year, standard $15/month** — modelled on interpretis.ai. This is a *price-anchored waitlist*: we state the price to qualify for willingness-to-pay, but **we take no money and there is no checkout**. Do not add a payment button, Stripe link, or pre-pay flow without asking. Live in `CAREFILE.OFFER` in `landing/index.html`; `SHOW_PRICING:false` reverts to a no-price page and stamps those leads `no_price`.
- Don't add form fields beyond email + the one qualifying question.
- Don't commit secrets (pixel IDs tied to accounts, tokens) or real lead data — `.gitignore` already covers `.env` and `leads.*`.
- Keep the ad promise and the page promise identical (the three angles in `facebook-ads-pack.md` map 1:1 to the three page headlines) — mismatch raises ad cost.

## Definition of done for task 1
`landing/index.html` exists, looks clean on a phone, form validates and POSTs to the placeholder endpoint with UTM fields, Meta Pixel + `Lead` hooks are in and labeled, and `landing/` builds/serves on Railway with no extra config. Then tell me how to test the full funnel locally before I deploy.