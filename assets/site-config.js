/* One place for site-wide contact settings.
   TODO(michael): official mangh.org email. Put it in contactEmail below when it exists, e.g. 'hello@mangh.org'.
   Until then every contact link on the site points to the M·A·N Instagram page, and no email address is shown,
   linked or put in the page's structured data. Do not use a personal address here. */
(function(){
'use strict';
var cfg = window.MAN_SITE = { contactEmail: '' };
function init(){
  var links = document.querySelectorAll('a[data-contact-email]');
  if(!cfg.contactEmail) return;
  Array.prototype.forEach.call(links, function(a){
    var s = a.getAttribute('data-subject');
    a.href = 'mailto:' + cfg.contactEmail + (s ? '?subject=' + encodeURIComponent(s) : '');
    a.removeAttribute('target'); a.removeAttribute('rel');
    a.textContent = a.getAttribute('data-label') || cfg.contactEmail;
  });
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
