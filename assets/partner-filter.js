/* Year filter for the partner logo block on /partners. Every tile carries data-years ("2025", "2026" or "2026 2025").
   Without JavaScript all logos stay visible. The buttons only hide and show tiles; nothing is stored. */
(function(){
'use strict';
var bar = document.querySelector('.pf'), grid = document.getElementById('partner-grid');
if(!bar || !grid) return;
var tiles = grid.querySelectorAll('.p25-tile');
bar.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('[data-pf]');
  if(!b) return;
  var f = b.getAttribute('data-pf');
  Array.prototype.forEach.call(bar.querySelectorAll('.pf-b'), function(x){
    var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  Array.prototype.forEach.call(tiles, function(t){
    var y = (t.getAttribute('data-years') || '').split(' ');
    var show = f === 'all' || (f === 'both' ? y.length > 1 : y.indexOf(f) >= 0);
    t.hidden = !show;
  });
  if(window.gtag) window.gtag('event', 'partner_filter', {filter: f});
});
})();
