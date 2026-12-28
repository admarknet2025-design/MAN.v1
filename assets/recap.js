/* DMC 2026 recap video. Reads /assets/data/recap.json. With a YouTube id it fills #recap-embed with a privacy-friendly
   (youtube-nocookie) player and points every [data-recap-link] at the video. Without one the placeholder stays.
   The id must be exactly 11 letters, digits, "-" or "_"; anything else is ignored. */
(function(){
'use strict';
var embed = document.getElementById('recap-embed'), links = document.querySelectorAll('[data-recap-link]');
if(!window.fetch || (!embed && !links.length)) return;
fetch('/assets/data/recap.json', {cache: 'no-cache'}).then(function(r){ return r.ok ? r.json() : null; }).then(function(d){
  var id = d && typeof d.youtubeId === 'string' ? d.youtubeId.trim() : '';
  if(!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
  Array.prototype.forEach.call(links, function(a){ a.href = 'https://www.youtube.com/watch?v=' + id; a.target = '_blank'; a.rel = 'noopener noreferrer'; });
  if(embed){
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0&modestbranding=1&color=white';
    f.title = (d.title || 'DMC 2026 recap');
    f.allowFullscreen = true;
    f.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    embed.textContent = ''; embed.appendChild(f); embed.hidden = false;
    var ph = document.getElementById('recap-ph'); if(ph) ph.hidden = true;
  }
}).catch(function(){});
})();
