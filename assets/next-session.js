/* "Next Session" block. Reads /assets/data/sessions.json. If no Session is confirmed (next is null or not approved),
   the block keeps the static fallback text "Next Session to be announced". Text is set with textContent. */
(function(){
'use strict';
var blocks = document.querySelectorAll('[data-next-session]');
if(!blocks.length || !window.fetch) return;
fetch('/assets/data/sessions.json', {cache: 'no-cache'}).then(function(r){ return r.ok ? r.json() : null; }).then(function(d){
  var n = d && d.next;
  if(!n || n.approved !== true || !n.title) return;
  Array.prototype.forEach.call(blocks, function(b){
    var t = b.querySelector('[data-ns-title]'), m = b.querySelector('[data-ns-meta]'), a = b.querySelector('[data-ns-link]');
    if(t) t.textContent = n.title + (n.speaker ? ' with ' + n.speaker : '');
    if(m) m.textContent = [n.quarter, n.date, n.format].filter(Boolean).join(' · ');
    if(a && n.registerUrl && /^https:\/\//.test(n.registerUrl)){ a.href = n.registerUrl; a.hidden = false; }
  });
}).catch(function(){});
})();
