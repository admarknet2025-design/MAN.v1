/* GET /live, /live/screen, /live/control (rewritten to this function in vercel.json) — the three DMC Live pages.
     /live          attendee phone view: public, no login, noindex. OFF (404) unless LIVE_PUBLIC=1
     /live/screen   projector view: OFF (404) unless LIVE_PUBLIC=1; when on, public (the operator opens it on the venue laptop), unlinked, noindex
     /live/control  operator panel: admin login only (ADMIN_USER / ADMIN_PASSWORD; the studio login is refused), never cached
   The pages are static HTML in lib/live/; they read their data from /api/live-state and /api/live-submit. */
'use strict';

const fs = require('fs');
const path = require('path');
const { requireAuth } = require('./_auth');
const { liveGate } = require('./_live-gate');

const FILES = { phone: 'phone.html', screen: 'screen.html', control: 'control.html' };
const CSP = (ancestors) => "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; font-src 'self' data:; frame-ancestors " + ancestors + "; base-uri 'none'; form-action 'self'";

module.exports = function handler(req, res) {
  const which = FILES[req.query && req.query.p] ? req.query.p : 'phone';
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.setHeader('Allow', 'GET, HEAD'); return res.status(405).send('GET only'); }
  if (which === 'control') { if (!requireAuth(req, res, 'DMC Live control')) return; }
  else {
    if (!liveGate(req, res)) return; /* off unless LIVE_PUBLIC=1 (see _live-gate.js) */
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    /* the page itself is the same for everyone: let the edge absorb 250 phones opening it at once */
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=300');
  }
  const html = fs.readFileSync(path.join(__dirname, '..', 'lib', 'live', FILES[which]), 'utf8');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  /* the operator panel shows a live preview of the projector page, so only that page may be framed (by the same site) */
  res.setHeader('Content-Security-Policy', CSP(which === 'screen' ? "'self'" : "'none'"));
  return res.status(200).send(html);
};
