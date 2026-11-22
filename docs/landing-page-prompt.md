# Landing Page Generation Prompt — The Care File (Caregiver Validation Test)

> Paste everything below into your AI website builder (v0, Lovable, Bolt, Framer AI, etc.).
> Working product name: **The Care File** (easy to swap if you change it — it appears as `The Care File` throughout).
> Deploy target: Railway. Lead capture: Google Apps Script → Google Sheet (no new SaaS). See `lead-capture.md` and the form section below.

---

## ROLE & OBJECTIVE

You are a senior conversion copywriter and front-end engineer. Build a single-page, mobile-first landing page for an early-stage product called **The Care File**.

This page is **not a marketing site — it is a validation experiment.** Its only job is to measure whether we can acquire a specific type of user affordably from paid ads (Meta / Facebook). Success = a visitor gives us their email AND answers one qualifying question. Optimize every decision for **conversion of the right person**, not for looking impressive. Keep it fast, focused, and honest (this is early access — do not imply a finished product or invent testimonials).

**Build it as a simple, self-contained project that deploys cleanly on Railway** — a single static `index.html` (with inline or linked CSS/JS) is ideal, OR a minimal Next.js app if you default to React. Avoid heavy dependencies, databases, or anything requiring server-side secrets. The form posts to an external endpoint (Formspree), so no backend is required.

## WHO THIS IS FOR (write to this one person)

The primary user is **"Diane" — a 45–55-year-old adult daughter, working full-time, who has just become the lead caregiver for an aging parent** after a trigger event (a fall, a hospital discharge, a dementia diagnosis). She is overwhelmed, time-poor, and the single person in her family who knows everything about her parent's care. She keeps it all in a Notes app, a shoebox of discharge papers, and scattered doctor portals. She is not tech-averse but has zero patience for clutter. Speak to her with warmth and respect — never pity, never clinical jargon, never "senior care industry" tone.

## CORE MESSAGE / POSITIONING

The Care File turns the scattered mess of a parent's care — medications, doctors, appointments, updates — into **one shared, always-current record the whole family can see**, so the lead caregiver stops being the single point of failure and carrying it all alone.

## COPY TO USE (use this copy — do not rewrite the substance; you may lightly polish for rhythm)

### Headline — make it easy to swap (single variable/constant). Implement VARIANT A as default; include B and C as commented alternatives:

- **Variant A (overwhelm / single point of failure):** "You shouldn't have to be the only one who knows everything."
- **Variant B (source of truth):** "Everything about Mom and Dad's care, finally in one place."
- **Variant C (sibling coordination):** "Stop being your family's on-call answering service."

### Subheadline (same for all variants):
"The Care File turns the scattered mess of your parent's care — medications, doctors, appointments, updates — into one shared record your whole family can actually see. So you're not carrying it alone."

### Three value props (icon + short heading + one line each):
1. **One record, always current.** Meds, conditions, doctors, insurance — all in one place. Snap a photo of the discharge papers and we organize it for you.
2. **Never forget what the doctor said.** Talk into your phone for 60 seconds after an appointment and get a clean, shareable summary.
3. **Keep siblings in the loop, without the 9pm texts.** Everyone sees the same updates, so you're not the family's information desk.

### How it works (3 steps):
1. **Add your parent's info** once — meds, doctors, the essentials.
2. **Capture each appointment** in seconds, by voice.
3. **Share with family** so everyone's finally on the same page.

### Primary call to action:
Button label: **"Get early access"**
Supporting line under the form: "We're onboarding a small group of family caregivers now. Add your email and we'll reach out."

### Qualifying question (CRITICAL — this is the whole point of the test):
Directly in the form, include ONE required qualifying question so we capture qualified leads, not curious clicks:

**"Are you currently caring for an aging parent?"** — single-select (radio buttons or dropdown):
- Yes, actively
- Just started (in the last few months)
- Planning ahead / expecting to soon
- No, just interested

Keep the form to **email + this one required question only.** Do not add more fields; every extra field costs conversion.

### Trust line (near the form):
"Your family's information is private and encrypted. We will never sell your data."

### Confirmation state (after submit):
"You're on the list. We'll be in touch soon — thank you for trusting us with something this personal."

## PAGE STRUCTURE (single page, in this order)

1. **Hero** — headline, subheadline, primary CTA (email + qualifying question) above the fold. On mobile the form must be reachable with minimal scroll.
2. **The problem** — a short, empathetic 2–3 sentence section that names Diane's reality (the shoebox, the Notes app, the sibling who keeps asking "how's Dad?"). Make her feel seen.
3. **Three value props** (from copy above).
4. **How it works** (3 steps).
5. **Second CTA** — repeat the email + qualifier form at the bottom (same fields, same behavior).
6. **Minimal footer** — The Care File, a placeholder privacy link, and a plain-language "This is an early-access product in development" note.

## DESIGN DIRECTION

- Warm, calm, trustworthy, human — think "a capable friend who has your back," NOT clinical, NOT corporate healthcare, NOT startup-neon.
- Soft, warm neutral palette with a single calm accent (muted blue or warm sage green). Generous white space. Large, highly readable type (this audience is 45–55 and often reading on a phone in a hospital hallway).
- Mobile-first and fully responsive; must look and convert well on a phone above all.
- Accessible: WCAG AA contrast, real form labels, keyboard-navigable, `prefers-reduced-motion` respected, minimal/no animation.
- No stock photos of smiling elderly couples on a beach. If imagery is used, keep it abstract, warm, and understated — or use tasteful iconography only.

## FORM & LEAD CAPTURE (Google Apps Script endpoint — no third-party form product)

- The form submits to a **Google Apps Script web-app URL** (a Google Sheet backend). Use a clearly-marked placeholder I will replace: `PASTE_APPS_SCRIPT_EXEC_URL`.
- Fields submitted: `email` (required, validated), `caring_status` (the required qualifying question).
- **Capture attribution:** on page load, read the URL query string and store `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` (and `fbclid` if present) into **hidden form fields** so every lead record carries which ad/channel it came from. This is essential — without it we cannot compute cost-per-lead per channel.
- **POST as `application/x-www-form-urlencoded`** (build the body with `URLSearchParams`/`FormData`, do NOT set a JSON content-type). This keeps it a "simple" CORS request and avoids the preflight that breaks Apps Script calls.
- On success, show the confirmation state inline (no full page reload) and fire the Meta `Lead` event. On error, show a friendly retry message.
- Reference implementation (script + front-end snippet) is in `lead-capture.md`. If I later switch to FormSubmit.co or a Railway endpoint, only the submit URL changes — keep the form fields and UTM logic identical.

## TECHNICAL REQUIREMENTS

- Single self-contained page. Fast load (this runs on paid traffic — every 100ms hurts CAC). Aim for a strong mobile Lighthouse score.
- Include placeholders, clearly marked, for the **Meta (Facebook) Pixel** in the `<head>`, and fire a **`Lead` standard event on successful form submit**. Also add a placeholder for Google Analytics 4 if trivial.
- Do NOT use browser localStorage/sessionStorage. Hold any state in memory only.
- Headline must be trivially swappable (single variable/constant) so I can A/B test A vs B vs C.
- Provide the project in a form I can push to a GitHub repo and deploy on Railway with zero extra config (include a `package.json` with a start/serve script if it's not pure static).

## CONSTRAINTS — DO NOT

- Do not invent testimonials, logos, press mentions, user counts, or "as seen in" badges.
- Do not make medical claims or imply the product provides medical advice.
- Do not add pricing, a login, or a dashboard — this is a pre-product waitlist.
- Do not add form fields beyond email + the one qualifying question.
- Do not use a clinical/insurance/"senior living facility" visual tone.

## DELIVERABLE

A single, responsive, self-contained landing page implementing all of the above: headline variant easily swappable, form wired to the marked Formspree placeholder with hidden UTM fields, Meta Pixel + `Lead` event hooks in place and clearly labeled, and the project structured to deploy on Railway with no extra configuration.
