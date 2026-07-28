# Kinkeep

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

## Working name
**Kinkeep** (from "kin-keeper" — the family member who holds everyone together). Alternatives considered: Cairn, Hearth, Tandem.
