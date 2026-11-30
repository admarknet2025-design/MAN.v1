/* In the News. Reads /assets/data/news.json and draws only entries with approved === true (and an https link).
   [data-news-list]   full list on /news, with year filter buttons ([data-nf]).
   [data-news-strip]  the latest three on the home page; the whole section stays hidden if nothing is approved.
   Everything is a link to the original article: text is set with textContent, never as HTML. */
(function(){
'use strict';
var lists = document.querySelectorAll('[data-news-list]'), strips = document.querySelectorAll('[data-news-strip]');
if(!window.fetch || (!lists.length && !strips.length)) return;
function fmt(d){
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ''); if(!m) return '';
  var M = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  return (+m[3]) + ' ' + M[+m[2] - 1] + ' ' + m[1];
}
function card(e){
  var li = document.createElement('li'); li.className = 'news-i'; li.setAttribute('data-event', e.event || '');
  var meta = document.createElement('p'); meta.className = 'news-meta';
  meta.textContent = [e.outlet, fmt(e.date), e.event].filter(Boolean).join(' · ');
  var h = document.createElement('h3');
  var a = document.createElement('a'); a.href = e.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = e.headline;
  a.setAttribute('data-cta', 'news_read');
  h.appendChild(a);
  li.appendChild(meta); li.appendChild(h);
  if(e.summary){ var p = document.createElement('p'); p.textContent = e.summary; li.appendChild(p); }
  var r = document.createElement('a'); r.className = 'news-read'; r.href = e.url; r.target = '_blank'; r.rel = 'noopener noreferrer';
  r.textContent = 'Read at ' + e.outlet + ' ↗'; r.setAttribute('data-cta', 'news_read');
  li.appendChild(r);
  return li;
}
fetch('/assets/data/news.json', {cache: 'no-cache'}).then(function(r){ return r.ok ? r.json() : {entries: []}; }).then(function(d){
  var all = (d.entries || []).filter(function(e){ return e && e.approved === true && e.headline && e.outlet && /^https:\/\//.test(e.url || ''); });
  all.sort(function(a, b){ return (b.date || '').localeCompare(a.date || ''); });
  Array.prototype.forEach.call(strips, function(s){
    if(!all.length){ s.hidden = true; return; }
    var host = s.querySelector('[data-news-items]') || s;
    all.slice(0, 3).forEach(function(e){ host.appendChild(card(e)); });
    s.hidden = false;
  });
  Array.prototype.forEach.call(lists, function(l){
    var empty = document.querySelector('[data-news-empty]'), bar = document.querySelector('[data-news-filters]');
    if(!all.length){ return; }
    if(empty) empty.hidden = true;
    all.forEach(function(e){ l.appendChild(card(e)); });
    if(bar){
      var events = []; all.forEach(function(e){ if(e.event && events.indexOf(e.event) < 0) events.push(e.event); });
      if(events.length > 1){
        events.unshift('All');
        events.forEach(function(ev, i){
          var b = document.createElement('button'); b.type = 'button'; b.className = 'pf-b' + (i === 0 ? ' on' : '');
          b.textContent = ev; b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
          b.addEventListener('click', function(){
            Array.prototype.forEach.call(bar.querySelectorAll('.pf-b'), function(x){ var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
            Array.prototype.forEach.call(l.children, function(li){ li.hidden = !(ev === 'All' || li.getAttribute('data-event') === ev); });
          });
          bar.appendChild(b);
        });
        bar.hidden = false;
      }
    }
  });
}).catch(function(){});
})();
