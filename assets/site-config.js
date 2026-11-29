/* One place for site-wide contact settings.
   Every contact link on the site is an <a data-contact-email>. This script turns each one into an "Email us" link that opens the
   visitor's mail app with the address already filled in, so the address itself is never shown on the page, in the page's
   structured data or in the visible text. Without JavaScript the link falls back to the M·A·N Instagram page.
   The address is put together here from two parts so it is not written out in the pages. This is a light screen against
   scrapers, not a secret: anyone who clicks the link sees the address in their mail app.
   TODO(michael): when an official mangh.org address exists, change the two parts below. */
(function(){
'use strict';
var cfg = window.MAN_SITE = { contactEmail: ['admarknet2025', 'gmail.com'].join('@') };
function init(){
  if(!cfg.contactEmail) return;
  var links = document.querySelectorAll('a[data-contact-email]');
  Array.prototype.forEach.call(links, function(a){
    var s = a.getAttribute('data-subject');
    a.href = 'mailto:' + cfg.contactEmail + (s ? '?subject=' + encodeURIComponent(s) : '');
    a.removeAttribute('target'); a.removeAttribute('rel');
    a.textContent = a.getAttribute('data-label') || 'Email us';
  });
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
