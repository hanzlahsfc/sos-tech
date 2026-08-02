// SOS Tech shared interactions
document.addEventListener('DOMContentLoaded', function(){
  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.mobile-nav');
  if (toggle && nav){
    toggle.addEventListener('click', function(){
      nav.classList.toggle('show');
      var icon = toggle.querySelector('i');
      if(icon) icon.className = nav.classList.contains('show') ? 'fas fa-times' : 'fas fa-bars';
    });
    nav.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){ nav.classList.remove('show'); var i=toggle.querySelector('i'); if(i) i.className='fas fa-bars'; });
    });
  }

  // Reveal on scroll
  var revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{threshold:.12});
    revealEls.forEach(function(el){ io.observe(el); });
  } else { revealEls.forEach(function(el){ el.classList.add('in'); }); }

  // Counter animation
  var counters = document.querySelectorAll('[data-count]');
  function animate(counter){
    var target = parseFloat(counter.getAttribute('data-count'));
    var suffix = counter.getAttribute('data-suffix')||'';
    var dur = 1100, start = performance.now();
    function step(now){
      var p = Math.min((now-start)/dur,1);
      counter.textContent = Math.round(target*(1-Math.pow(1-p,3))) + (p===1? suffix : '');
      if(p<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if(counters.length && 'IntersectionObserver' in window){
    var cio = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ animate(e.target); cio.unobserve(e.target); } });
    },{threshold:.4});
    counters.forEach(function(c){ cio.observe(c); });
  }

  // Contact forms (client-side demo)
  var forms = document.querySelectorAll('form[data-form]');
  forms.forEach(function(form){
    form.addEventListener('submit', function(ev){
      ev.preventDefault();
      var note = form.querySelector('.form-note');
      if(note){ 
        note.className = 'form-note ok';
        note.innerHTML = '<i class="fas fa-circle-check"></i> Thank you — your inquiry was submitted. Our team will respond within 24 hours.';
        form.reset();
        setTimeout(function(){ note.style.display='none'; note.className='form-note'; note.style.display=''; var n=form.querySelector('.form-note'); n.style.display='none'; },6000);
      }
    });
  });
});