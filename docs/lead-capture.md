# Lead Capture — without signing up for another SaaS

You don't want another product like Formspree just yet. Fair. Here are the alternatives, ranked for your situation. All of them capture **email + the qualifying question + hidden UTM fields**, which is what the CAC test needs.

## The short version
- **Best fit → Google Apps Script → Google Sheet.** Uses the Google account you already have. No new product. Leads land straight in the Sheet that's already your CAC tracker. Full control, free. ~10 min setup.
- **Fastest / zero-signup → FormSubmit.co.** No account at all — point your form at your email address, confirm once, done. Leads arrive by email.
- **Most control → your own endpoint on Railway.** Since you're already deploying there, add a tiny backend route + Railway Postgres. No new vendor, but it's the most code.
- **Simplest but ugly → embed a Google Form.** Zero code, but the form's look is Google's and UTM capture is clunky.

---

## Option 1 (recommended): Google Apps Script → Google Sheet

Uses only your Google account. Your custom HTML form POSTs to a Google-hosted script URL that appends each lead to a sheet.

### Set up (once)
1. Create a Google Sheet named `The Care File Leads`. Add a tab called `Leads` with headers: `timestamp | email | caring_status | utm_source | utm_medium | utm_campaign | utm_content | utm_term | fbclid | offer`.

> `fbclid` and `offer` are the last two columns. `offer` records which price anchor the visitor saw (`founder_99_first_year`, or `no_price` when `SHOW_PRICING` is off) — without it you cannot compare the price-shown and no-price arms of the test.
2. In the Sheet: **Extensions → Apps Script**. Paste this:

```javascript
function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Leads') || ss.insertSheet('Leads');
  var d = e.parameter; // form-urlencoded fields arrive here
  sheet.appendRow([
    new Date(),
    d.email || '',
    d.caring_status || '',
    d.utm_source || '',
    d.utm_medium || '',
    d.utm_campaign || '',
    d.utm_content || '',
    d.utm_term || '',
    d.fbclid || '',
    d.offer || ''
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ result: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. **Deploy → New deployment → Web app.** Execute as: **Me**. Who has access: **Anyone**. Deploy, authorize, and copy the **`/exec` URL** it gives you.

### Front-end (put in the landing page form)
Post as `application/x-www-form-urlencoded` — this is a "simple" request, so it avoids the CORS preflight that trips people up with Apps Script.

```html
<form id="lead-form">
  <input type="email" name="email" required placeholder="Your email" />
  <select name="caring_status" required>
    <option value="">Are you caring for an aging parent?</option>
    <option>Yes, actively</option>
    <option>Just started (last few months)</option>
    <option>Planning ahead / soon</option>
    <option>No, just interested</option>
  </select>
  <!-- hidden UTM fields, filled on load -->
  <input type="hidden" name="utm_source"><input type="hidden" name="utm_medium">
  <input type="hidden" name="utm_campaign"><input type="hidden" name="utm_content">
  <input type="hidden" name="utm_term">
  <button type="submit">Get early access</button>
</form>

<script>
  // fill hidden UTM fields from the URL
  var p = new URLSearchParams(location.search);
  ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(function(k){
    var el = document.querySelector('input[name="'+k+'"]'); if (el) el.value = p.get(k) || '';
  });

  var SCRIPT_URL = 'PASTE_YOUR_APPS_SCRIPT_EXEC_URL_HERE';
  document.getElementById('lead-form').addEventListener('submit', function(ev){
    ev.preventDefault();
    var body = new URLSearchParams(new FormData(ev.target)); // form-urlencoded → no CORS preflight
    fetch(SCRIPT_URL, { method:'POST', body: body })
      .then(function(){
        // fire Meta Lead event, then show confirmation
        if (window.fbq) fbq('track', 'Lead');
        ev.target.innerHTML = "<p>You're on the list. We'll be in touch soon — thank you.</p>";
      })
      .catch(function(){ alert('Something went wrong — please try again.'); });
  });
</script>
```

That's the whole thing. No third-party form product, leads stream into your tracker Sheet in real time.

---

## Option 2 (zero signup): FormSubmit.co

Genuinely no account. You point the form at your email; the first submission sends you a one-time confirmation link to activate.

```html
<form action="https://formsubmit.co/YOUR_EMAIL@example.com" method="POST">
  <input type="email" name="email" required>
  <select name="caring_status" required> ...same options... </select>
  <input type="hidden" name="utm_source"><!-- + the other utm_* hidden fields -->
  <input type="hidden" name="_subject" value="New The Care File early-access lead">
  <input type="hidden" name="_captcha" value="false">
  <input type="hidden" name="_next" value="https://YOUR_DOMAIN/thanks.html"> <!-- optional redirect -->
  <button type="submit">Get early access</button>
</form>
```

- Prefer to keep the inline confirmation (no redirect)? POST to the AJAX endpoint instead: `https://formsubmit.co/ajax/YOUR_EMAIL@example.com` via `fetch`, same as Option 1.
- Downside vs Option 1: leads arrive as **emails**, not a tidy sheet — you'd copy them into your tracker (or forward to a Sheet later). Fine for a one-week test; Option 1 is nicer if you want the data structured from day one.

---

## Option 3 (most control, most code): your own Railway endpoint

Since the page is already on Railway, run it as a small Node/Express app and add a route:

```javascript
app.post('/lead', express.urlencoded({ extended: true }), async (req, res) => {
  const { email, caring_status, utm_source, utm_medium, utm_campaign, utm_content } = req.body;
  // store it — pick ONE:
  // a) append to Railway Postgres (add the Postgres plugin in your Railway project — same account, no new vendor)
  // b) forward to the Apps Script URL from Option 1
  res.json({ ok: true });
});
```

- **Don't** store leads only in a local file on Railway — the filesystem is ephemeral and wipes on redeploy/restart, so you'd lose signups. Use Railway's Postgres add-on (in-account, no new signup) or forward to the Sheet.
- This is the "no new vendor at all" path, but it's more to build and babysit than Option 1 for the same result.

---

## Option 4 (simplest, least control): embed a Google Form

Make a Google Form (email + the qualifying question), embed it on the page. Zero code, uses your Google account, responses go to a Sheet automatically. Trade-offs: it looks like a Google Form (weaker conversion) and capturing UTMs means pre-filling hidden entries via URL — clunky. Fine as an emergency fallback, not ideal for a conversion test.

---

## Recommendation
Go with **Option 1 (Apps Script → Sheet).** It costs you nothing, adds no new product, gives you full design control of the form, and your leads land pre-structured in the exact tracker you're using to compute cost-per-qualified-lead. Keep **FormSubmit.co** in your back pocket if you want something live in five minutes.
