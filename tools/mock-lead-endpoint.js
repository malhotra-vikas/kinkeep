// Local stand-in for the Google Apps Script /exec URL, for testing the form
// without writing to the real Sheet. Lives outside landing/ so it never deploys.
//
//   node tools/mock-lead-endpoint.js      → http://localhost:4000
//
// Then set SCRIPT_URL in landing/index.html to 'http://localhost:4000'.
// Remember to put PASTE_APPS_SCRIPT_EXEC_URL back before you deploy.
const http = require('http');

http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method !== 'POST') { res.writeHead(405); return res.end(); }
  let body = '';
  req.on('data', c => (body += c));
  req.on('end', () => {
    const lead = Object.fromEntries(new URLSearchParams(body));
    console.log('\n--- LEAD RECEIVED ---');
    console.log('content-type :', req.headers['content-type']);
    console.log(JSON.stringify(lead, null, 2));
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ result: 'ok' }));
  });
}).listen(4000, () => console.log('Mock lead endpoint on http://localhost:4000'));
