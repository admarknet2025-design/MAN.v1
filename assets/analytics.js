/* Cookie notice for Google Analytics. The Google tag itself is in each page's <head> and starts with
   analytics cookies denied (consent mode); Accept switches them on, Decline keeps them off. */
(function(){
'use strict';
var GA_ID = 'G-CDT1GX4GJ6';
var KEY = 'man_analytics';

function gtag(){ (window.dataLayer = window.dataLayer || []).push(arguments); }
if(!window.gtag) window.gtag = gtag;

function getChoice(){ try { return localStorage.getItem(KEY); } catch(e) { return null; } }
function setChoice(v){ try { localStorage.setItem(KEY, v); } catch(e) {} }

function grant(){ gtag('consent', 'update', { analytics_storage: 'granted' }); }

/* Declining switches cookies off and clears the ones GA already set */
function deny(){
  gtag('consent', 'update', { analytics_storage: 'denied' });
  var host = location.hostname.split('.');
  var domains = [location.hostname];
  if(host.length > 1) domains.push('.' + host.slice(-2).join('.'));
  document.cookie.split(';').forEach(function(c){
    var n = c.split('=')[0].trim();
    if(n === '_ga' || n.indexOf('_ga_') === 0 || n === '_gid' || n.indexOf('_gat') === 0){
      domains.forEach(function(d){
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=' + d;
      });
      document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    }
  });
}

var banner = null;
function hideBanner(){ if(banner){ banner.remove(); banner = null; } }
function showBanner(){
  if(banner) return;
  banner = document.createElement('div');
  banner.className = 'ck';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Cookie notice');
  banner.innerHTML =
    '<p class="ck-t">We use Google Analytics to count visits and see which shared flyers bring people here. ' +
    'Accept lets it use cookies. Decline and it only counts page views, with no cookies. ' +
    'Nothing from the sponsorship form is sent to it. <a href="/privacy">Privacy and Terms</a></p>' +
    '<div class="ck-b"><button type="button" class="btn" data-ck="no">Decline</button>' +
    '<button type="button" class="btn btn-f" data-ck="yes">Accept</button></div>';
  banner.addEventListener('click', function(e){
    var b = e.target.closest('[data-ck]');
    if(!b) return;
    if(b.getAttribute('data-ck') === 'yes'){ setChoice('granted'); grant(); }
    else { setChoice('denied'); deny(); }
    hideBanner();
  });
  document.body.appendChild(banner);
}

function addSettingsLink(){
  var box = document.querySelector('.fb-lnks');
  if(!box) return;
  var a = document.createElement('a');
  a.href = '#';
  a.textContent = 'Cookie settings';
  a.addEventListener('click', function(e){ e.preventDefault(); showBanner(); });
  box.appendChild(a);
}

/* Every link to the ticket page reports where on the page it was clicked */
function ticketPlace(el){
  if(el.closest('#sticky-reg')) return 'sticky bar';
  if(el.closest('nav')) return 'nav';
  if(el.closest('.mm')) return 'mobile menu';
  if(el.closest('.hero')) return 'hero';
  if(el.closest('footer')) return 'footer';
  var sec = el.closest('section[id]');
  return sec ? sec.id : 'other';
}
document.addEventListener('click', function(e){
  var a = e.target.closest && e.target.closest('a[href*="tickets.mojo-pay.com"]');
  if(!a) return;
  window.gtag('event', 'ticket_click', { link_location: ticketPlace(a), page_path: location.pathname });
});

document.addEventListener('click', function(e){
  var a = e.target.closest && e.target.closest('a[data-cal]');
  if(a) window.gtag('event', 'calendar_add', { method: a.getAttribute('data-cal') });
});

/* A tick in any element marked data-cta records a call-to-action click: <a data-cta="join_man_hero"> */
document.addEventListener('click', function(e){
  var a = e.target.closest && e.target.closest('[data-cta]');
  if(a) window.gtag('event', 'cta_click', { cta: a.getAttribute('data-cta'), link_location: ticketPlace(a), page_path: location.pathname });
});

/* Form submissions. Every form posts through /api/form-submit, and only a response Google actually stored counts. */
var FORM_EVENTS = {
  '1FAIpQLSeqrp_YIh4-8Hjd5M6rkfoetbzMpURy_eq1PN4q_wkoKypWJQ': 'join_man_submit',
  '1FAIpQLSeTARgNGhqSIpnaDbnM1nkFLywGVH9CImomrSNBrZfVC6irVg': 'partner_interest_submit',
  '1FAIpQLSe4jbGTpQMYBdIOwCc1dQ-ZxfUG02sPNsdjK68KtUVhe8Mv5Q': 'breakout_choice_submit',
  '1FAIpQLSc9W9k-Ok1aW-0fdTT3Pvnyxi8bzf25zyyIa2o0y9aKeHDbdQ': 'survey_submit',
  '1FAIpQLSdwGwi4UH8toxKSgX9K8QiHpFXXtlose5o5URz2eLw8_bxtJQ': 'dmc2027_interest_submit'
};
if(window.fetch && !window.MAN_fetchTracked){
  window.MAN_fetchTracked = true;
  var nativeFetch = window.fetch;
  window.fetch = function(url, opts){
    var p = nativeFetch.apply(this, arguments);
    try {
      if(url === '/api/form-submit' && opts && typeof opts.body === 'string'){
        var ev = FORM_EVENTS[JSON.parse(opts.body).form];
        if(ev) p.then(function(r){ if(r && r.ok) window.gtag('event', ev, { page_path: location.pathname }); }, function(){});
      }
    } catch(e) {}
    return p;
  };
}

function init(){
  if(/^\/partners\/?$/.test(location.pathname)) window.gtag('event', 'partners_view', { page_path: location.pathname });
  addSettingsLink();
  if(getChoice() === null) showBanner(); /* 'granted' was already applied by the tag in <head> */
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
