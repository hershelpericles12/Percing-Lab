/* Pages légales : remplit les valeurs depuis legal-config.js, active le menu mobile.
   Aucune donnée n'est envoyée ni stockée par ce script. */
(function(){
  var cfg = window.KS_CONFIG || {};
  var MARK = '[À ' + 'COMPLÉTER]';

  function get(path){
    return path.split('.').reduce(function(o, k){ return (o && o[k] !== undefined) ? o[k] : undefined; }, cfg);
  }
  function isTodo(text){ return String(text).indexOf(MARK) !== -1; }

  // Une valeur vide masque sa ligne ; une section entièrement vide disparaît.
  function hideFor(el){
    var box = el.closest('[data-opt]') || el.closest('li') || el.closest('p');
    if (box){ box.hidden = true; box.setAttribute('data-empty', ''); }
  }
  function usable(v){ return v !== undefined && v !== null && String(v).trim() !== '' && !/COMPLÉTER/.test(String(v)); }

  document.querySelectorAll('[data-cfg]').forEach(function(el){
    var v = get(el.getAttribute('data-cfg'));
    if (usable(v)) el.textContent = String(v); else hideFor(el);
  });
  document.querySelectorAll('[data-cfg-mailto]').forEach(function(el){
    var v = String(cfg.email || '');
    if (usable(v) && v.indexOf('@') !== -1){ el.href = 'mailto:' + v; el.textContent = v; } else hideFor(el);
  });
  document.querySelectorAll('[data-cfg-tel]').forEach(function(el){
    if (!usable(cfg.telephone)){ hideFor(el); return; }
    el.textContent = cfg.telephone;
    if (cfg.telephoneLien) el.href = 'tel:' + cfg.telephoneLien;
  });

  // Textes selon que le formulaire de rendez-vous est actif ou non
  var withForm = cfg.formulaireRdv === true;
  document.querySelectorAll('[data-if]').forEach(function(el){
    if ((el.getAttribute('data-if') === 'form') !== withForm){ el.hidden = true; el.setAttribute('data-empty', ''); }
    else if (!el.querySelector('[hidden]') || el.textContent.trim()) { if (el.getAttribute('data-if') === 'noform') el.hidden = false; }
  });

  // Liste des services tiers
  var ul = document.getElementById('cfgServices');
  if (ul && Array.isArray(cfg.services)){
    cfg.services.forEach(function(s){
      var li = document.createElement('li');
      var strong = document.createElement('strong');
      strong.textContent = s.nom;
      li.appendChild(strong);
      li.appendChild(document.createTextNode(' : ' + ((withForm && s.usageFormulaire) || s.usage) + '.'));
      ul.appendChild(li);
    });
  }

  // Listes puis sections sans contenu
  var main = document.querySelector('.legal-main');
  if (main){
    main.querySelectorAll('ul').forEach(function(list){
      if (!list.querySelector('li:not([hidden])')) list.hidden = true;
    });
    main.querySelectorAll('h2').forEach(function(h){
      var el = h.nextElementSibling, visible = false;
      while (el && el.tagName !== 'H2'){ if (!el.hidden) visible = true; el = el.nextElementSibling; }
      h.hidden = !visible;
    });
  }

  // En-tête et pied de page (mêmes éléments que le site)
  var wa = document.getElementById('waHeaderBtn');
  if (wa && cfg.whatsapp) wa.href = 'https://wa.me/' + cfg.whatsapp + '?text=' + encodeURIComponent("Bonjour " + (cfg.nomCommercial || 'Piercing LAB') + ", j'ai une question.");
  var fp = document.getElementById('footerPhone');
  if (fp){ fp.textContent = cfg.telephone || ''; if (cfg.telephoneLien) fp.href = 'tel:' + cfg.telephoneLien; }

  var header = document.getElementById('siteHeader');
  function onScroll(){ if (header) header.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Slidebar : mêmes éléments que sur le site (fenêtre accessible : focus piégé, page inerte, Échap, glissement) ----
  var menuBtn = document.getElementById('menuBtn');
  var overlay = document.getElementById('slideOverlay');
  var panel = document.getElementById('slidebar');
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  var opener = null, inerted = [];

  // Logo, nom, année, réseaux sociaux (seulement ceux renseignés), WhatsApp, compteur de la sélection
  var logo = document.getElementById('slideLogo'); logo.innerHTML = '<svg viewBox="195 430 694 239" aria-hidden="true" focusable="false"><use href="#pl-logo" x="195" y="430" width="694" height="239"/></svg>';
  document.getElementById('slideBrand').textContent = cfg.nomCommercial || 'Piercing LAB';
  document.getElementById('slideYear').textContent = new Date().getFullYear();
  var nets = cfg.reseaux || {};
  var labels = { instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok' };
  var box = document.getElementById('slideSocial');
  Object.keys(labels).forEach(function(k){
    var url = String(nets[k] || '');
    if (!/^https:\/\//.test(url)) return;
    var a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = labels[k];
    box.appendChild(a);
  });
  box.hidden = box.children.length === 0;
  var slideWa = document.getElementById('slideWa');
  if (slideWa && cfg.whatsapp) slideWa.href = 'https://wa.me/' + cfg.whatsapp + '?text=' + encodeURIComponent("Bonjour " + (cfg.nomCommercial || 'Piercing LAB') + ", j'ai une question.");
  try {
    var fav = JSON.parse(localStorage.getItem('ks_favoris_v1') || '[]');
    document.getElementById('slideSelCount').textContent = Array.isArray(fav) ? fav.length : 0;
  } catch(e){}

  function focusables(){
    return Array.prototype.filter.call(panel.querySelectorAll(FOCUSABLE), function(el){
      return !el.hidden && !el.closest('[hidden]') && el.getClientRects().length > 0;
    });
  }
  function openPanel(){
    if (overlay.classList.contains('open')) return;
    opener = document.activeElement;
    overlay.hidden = false;
    document.body.classList.add('nav-open');
    document.body.style.overflow = 'hidden';
    menuBtn.setAttribute('aria-expanded', 'true');
    inerted = [];
    Array.prototype.forEach.call(document.body.children, function(el){
      if (el === overlay || /^(SCRIPT|STYLE|LINK)$/.test(el.tagName) || el.inert) return;
      el.inert = true; inerted.push(el);
    });
    requestAnimationFrame(function(){ overlay.classList.add('open'); });
    setTimeout(function(){ (focusables()[0] || panel).focus({ preventScroll: true }); }, 0);
  }
  function closePanel(){
    overlay.classList.remove('open');
    document.body.classList.remove('nav-open');
    document.body.style.overflow = ''; // le défilement de la page est toujours rendu
    menuBtn.setAttribute('aria-expanded', 'false');
    inerted.forEach(function(el){ el.inert = false; });
    inerted = [];
    if (opener && opener.isConnected && opener.focus) opener.focus({ preventScroll: true });
    setTimeout(function(){ if (!overlay.classList.contains('open')) overlay.hidden = true; }, 320);
  }
  if (menuBtn && overlay && panel){
    menuBtn.addEventListener('click', openPanel);
    document.getElementById('slideClose').addEventListener('click', closePanel);
    overlay.addEventListener('click', function(e){ if (e.target === overlay) closePanel(); });
    panel.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', closePanel); });
    document.addEventListener('keydown', function(e){
      if (!overlay.classList.contains('open')) return;
      if (e.key === 'Escape'){ e.preventDefault(); closePanel(); return; }
      if (e.key === 'Tab'){
        var f = focusables();
        if (!f.length){ e.preventDefault(); panel.focus(); return; }
        var first = f[0], last = f[f.length - 1], cur = document.activeElement;
        if (e.shiftKey && (cur === first || cur === panel)){ e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && cur === last){ e.preventDefault(); first.focus(); }
      }
    });
    var sw = null;
    panel.addEventListener('touchstart', function(e){ var t = e.touches[0]; sw = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null; }, { passive: true });
    panel.addEventListener('touchend', function(e){
      if (!sw) return;
      var t = e.changedTouches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y; sw = null;
      if (dx > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) closePanel();
    }, { passive: true });
  }
})();

// En-tête qui se réduit et icônes du menu (mêmes que le site)
(function(){
  const headerEl = document.getElementById('siteHeader');
  if (!headerEl) return;
  // Logo : complet en haut de page, anneau seul dès qu'on descend (sans écouteur de défilement)
  if ('IntersectionObserver' in window){
    const top = document.createElement('div'), low = document.createElement('div');
    top.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px';
    low.style.cssText = 'position:absolute;top:24px;left:0;width:1px;height:1px';
    top.setAttribute('aria-hidden', 'true'); low.setAttribute('aria-hidden', 'true');
    document.body.prepend(top, low);
    const compact = on => { headerEl.classList.toggle('is-compact', on); };
    new IntersectionObserver(e => { if (!e[0].isIntersecting && e[0].boundingClientRect.top < 0) compact(true); }).observe(low);
    new IntersectionObserver(e => { if (e[0].isIntersecting) compact(false); }).observe(top);
  }

  // Menu : icônes, section visible, icônes du thème
  const svg = p => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  const LINK_ICONS = { '#bijoux': '<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18"/>', '#rendezvous': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    '#confiance': '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>', '#contact': '<path d="M21 12a8 8 0 0 1-11 7l-6 2 2-5a8 8 0 1 1 15-4z"/>' };
  const slideLinks = [...document.querySelectorAll('.slide-links a')];
  slideLinks.forEach(a => a.insertAdjacentHTML('afterbegin', svg(LINK_ICONS[a.getAttribute('href')] || '')));
  const THEME_ICONS = { auto: '<circle cx="12" cy="12" r="8"/><path d="M12 4v16a8 8 0 0 0 0-16z" fill="currentColor"/>', light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>', dark: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>' };
  document.querySelectorAll('.theme-seg-row [data-theme-set]').forEach(b => b.insertAdjacentHTML('afterbegin', svg(THEME_ICONS[b.dataset.themeSet])));
  if ('IntersectionObserver' in window){
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) slideLinks.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + e.target.id ? 'true' : 'false'));
    }), { rootMargin: '-40% 0px -50% 0px' });
    ['bijoux', 'rendezvous', 'confiance', 'contact'].forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });
  }

})();

// Logo : s'ouvre petit à petit à l'approche du haut de page, avec un léger amorti
(function(){
  var brand = document.querySelector('header .brand'); if (!brand) return;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var DIST = 200, cur = null, raf = 0;
  function target(){ return Math.min(1, Math.max(0, 1 - window.scrollY / DIST)); }
  function step(){
    var t = target();
    cur = (cur === null || calm.matches) ? t : cur + (t - cur) * 0.12;
    if (Math.abs(t - cur) < 0.002) cur = t;
    brand.style.setProperty('--p', cur.toFixed(3));
    raf = cur === t ? 0 : requestAnimationFrame(step);
  }
  function kick(){ if (!raf) raf = requestAnimationFrame(step); }
  window.addEventListener('scroll', kick, { passive: true });
  step();
})();
