/* Consent guard for every form that collects personal details (join, partner, DMC 2027 interest, survey, breakout choice).
   A form with a [data-consent] block cannot be sent until its tick box is ticked. This runs in the capture phase, so it
   stops the submit before the page's own handler sees it. Nothing is stored; the box is not sent anywhere. */
(function(){
'use strict';
document.addEventListener('submit', function(e){
  var form = e.target;
  if(!form || !form.querySelector) return;
  var box = form.querySelector('[data-consent]');
  if(!box) return;
  var input = box.querySelector('input[type="checkbox"]');
  var err = box.querySelector('.jconsent-err');
  if(input && input.checked){ if(err) err.hidden = true; return; }
  e.preventDefault();
  e.stopImmediatePropagation();
  if(err) err.hidden = false;
  box.classList.add('bad');
  if(input){ input.focus(); if(box.scrollIntoView) box.scrollIntoView({behavior: 'smooth', block: 'center'}); }
}, true);
document.addEventListener('change', function(e){
  var t = e.target;
  if(!t || !t.closest) return;
  var box = t.closest('[data-consent]');
  if(!box) return;
  var err = box.querySelector('.jconsent-err');
  if(t.checked){ if(err) err.hidden = true; box.classList.remove('bad'); }
});
})();
