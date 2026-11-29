/* Testimonials component. Fills any <section data-testimonials> from /assets/data/testimonials.json.
   Only entries with approved === true, a quote and a name are drawn; if none qualify the section stays hidden.
   Optional data-event="DMC 2026" limits a block to one event. Text is set with textContent, never as HTML. */
(function(){
'use strict';
var blocks = document.querySelectorAll('[data-testimonials]');
if(!blocks.length || !window.fetch) return;
fetch('/assets/data/testimonials.json', {cache: 'no-cache'}).then(function(r){ return r.ok ? r.json() : {entries: []}; }).then(function(d){
  var all = (d.entries || []).filter(function(e){ return e && e.approved === true && e.quote && e.name; });
  Array.prototype.forEach.call(blocks, function(b){
    var ev = b.getAttribute('data-event');
    var list = all.filter(function(e){ return !ev || e.event === ev; });
    var host = b.querySelector('[data-testimonials-list]') || b;
    if(!list.length){ b.hidden = true; return; }
    list.slice(0, 3).forEach(function(e){
      var fig = document.createElement('figure'); fig.className = 'tm';
      var q = document.createElement('blockquote'); q.textContent = e.quote; fig.appendChild(q);
      var c = document.createElement('figcaption');
      c.textContent = e.name + (e.role ? ', ' + e.role : '') + (e.org ? ', ' + e.org : '');
      fig.appendChild(c); host.appendChild(fig);
    });
    b.hidden = false;
  });
}).catch(function(){});
})();
