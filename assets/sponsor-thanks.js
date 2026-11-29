/* Sponsor thank-you list on /dmc-2026. Reads /assets/data/sponsor-thanks.json and draws only entries with approved === true.
   Text only: it never draws a logo. Text is set with textContent. */
(function(){
'use strict';
var host = document.getElementById('thanks-list');
if(!host || !window.fetch) return;
fetch('/assets/data/sponsor-thanks.json', {cache: 'no-cache'}).then(function(r){ return r.ok ? r.json() : {entries: []}; }).then(function(d){
  var list = (d.entries || []).filter(function(e){ return e && e.approved === true && e.name && e.line; });
  if(!list.length){ var sec = document.getElementById('thanks'); if(sec) sec.hidden = true; return; }
  list.forEach(function(e){
    var li = document.createElement('li');
    var b = document.createElement('strong'); b.textContent = e.name; li.appendChild(b);
    li.appendChild(document.createTextNode(' — ' + e.line));
    host.appendChild(li);
  });
}).catch(function(){});
})();
