/* Opportunities list for /opportunities. Reads /assets/data/opportunities.json and draws only approved items.
   With none approved the page keeps its empty-state message. Text is set with textContent; links must be https. */
(function(){
'use strict';
var host = document.getElementById('opp-list'), empty = document.getElementById('opp-empty');
if(!host || !window.fetch) return;
fetch('/assets/data/opportunities.json', {cache: 'no-cache'}).then(function(r){ return r.ok ? r.json() : {items: []}; }).then(function(d){
  var items = (d.items || []).filter(function(i){ return i && i.approved === true && i.title; });
  if(!items.length) return;
  if(empty) empty.hidden = true;
  items.forEach(function(i){
    var li = document.createElement('li'); li.className = 'opp';
    var h = document.createElement('h3');
    if(i.url && /^https:\/\//.test(i.url)){ var a = document.createElement('a'); a.href = i.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = i.title; h.appendChild(a); }
    else h.textContent = i.title;
    li.appendChild(h);
    var meta = [i.org, i.type, i.location, i.deadline ? 'Deadline: ' + i.deadline : ''].filter(Boolean).join(' · ');
    if(meta){ var m = document.createElement('p'); m.className = 'opp-meta'; m.textContent = meta; li.appendChild(m); }
    if(i.note){ var n = document.createElement('p'); n.textContent = i.note; li.appendChild(n); }
    host.appendChild(li);
  });
}).catch(function(){});
})();
