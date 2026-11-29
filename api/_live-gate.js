/* DMC Live public switch. DMC 2026 is over, so the public pages and their API are OFF by default.
     /live, /live/screen, /api/live-state, /api/live-submit  answer 404 unless the environment variable LIVE_PUBLIC is exactly "1".
   A request carrying the admin login still passes, so the team can test. /live/control and the other team routes keep their own login.
   To run DMC Live again (a Session or DMC 2027): set LIVE_PUBLIC=1 in Vercel and redeploy; set it back (or delete it) afterwards.
   Nothing here deletes any code or data. */
'use strict';

const { authorised } = require('./_auth');

function liveOpen() { return process.env.LIVE_PUBLIC === '1'; }

/* true when the request may continue; otherwise a 404 has been sent */
function liveGate(req, res) {
  if (liveOpen() || authorised(req)) return true;
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.status(404).setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.send('Not found');
  return false;
}

module.exports = { liveOpen, liveGate };
