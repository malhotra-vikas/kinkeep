# The Care File

One shared, always-current record for a family caring for an aging parent — so the lead caregiver isn't the only one who knows everything.

**Current stage:** demand validation. This week's goal is a live landing page + ~$500 of Meta ads to measure **cost per qualified lead**. Building the product comes *after* the demand signal.

## Repo structure

```
kinkeep/
├── README.md               ← you are here
├── .gitignore
├── docs/
│   ├── launch-week-runbook.md    ← day-by-day plan (start here)
│   ├── facebook-ads-pack.md      ← campaign structure, ad copy, targeting, UTMs
│   ├── landing-page-prompt.md    ← brief to generate the landing page in an AI builder
│   └── lead-capture.md           ← how to collect signups WITHOUT a new SaaS (Apps Script / FormSubmit)
└── landing/                ← the landing page code goes here (see landing/README.md)
```

## Where to start
1. Read `docs/launch-week-runbook.md`.
2. Generate the page from `docs/landing-page-prompt.md`, drop it in `landing/`.
3. Wire lead capture using `docs/lead-capture.md` (no new product required).
4. Deploy `landing/` to Railway, point the ads (`docs/facebook-ads-pack.md`) at it.

## Name
**The Care File**, on `thecarefile.com` (chosen 2026-07-31). It says what the product is, so an ad's
display URL reinforces the promise instead of asking Diane to learn a brand first.

Previously **Kinkeep**; dropped because `kinkeep.com` was squatted and the string reads as
"kink-eep" to some. Also considered: Front Porch (an existing senior-living org already brands
itself Front Porch), Cairn, Hearth, Tandem.
