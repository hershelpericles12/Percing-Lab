/* Thème d'affichage (Auto / Clair / Sombre) — commun au site et aux pages légales.
   Le choix est gardé sur l'appareil (localStorage, clé ks_theme_v1) et n'est jamais envoyé.
   Le thème est posé avant le premier affichage par le petit script du <head> (aucun flash) ;
   ce fichier gère les boutons, la mémorisation et les changements du système. */
(function(){
  var KEY = 'ks_theme_v1';
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var reduced = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var COLORS = { dark: '#0C0B09', light: '#FAF8F3' };
  var animTimer = null;

  function validChoice(v){ return (v === 'auto' || v === 'light' || v === 'dark') ? v : null; }
  var choice = validChoice(root.getAttribute('data-theme-choice')) || 'auto';
  function resolve(c){ return c === 'auto' ? (mq ? (mq.matches ? 'dark' : 'light') : 'dark') : c; }

  // Met à jour la couleur de la barre du navigateur et l'état des boutons
  function sync(t){
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', COLORS[t]);
    var btn = document.getElementById('themeToggle');
    if (btn) btn.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
    document.querySelectorAll('[data-theme-set]').forEach(function(b){
      b.setAttribute('aria-pressed', b.getAttribute('data-theme-set') === choice ? 'true' : 'false');
    });
  }

  function apply(c, save, animate){
    choice = c;
    var t = resolve(c);
    // transition douce de 200 ms (fond et texte) seulement lors d'un changement, jamais au chargement
    if (animate && !(reduced && reduced.matches)){
      root.classList.add('theme-anim');
      clearTimeout(animTimer);
      animTimer = setTimeout(function(){ root.classList.remove('theme-anim'); }, 320);
    }
    root.setAttribute('data-theme', t);
    root.setAttribute('data-theme-choice', c);
    if (save){ try { localStorage.setItem(KEY, c); } catch(e){} }
    sync(t);
  }

  // Bascule rapide clair / sombre (l'icône du menu propose aussi « Auto »)
  var btn = document.getElementById('themeToggle');
  if (btn) btn.addEventListener('click', function(){ apply(resolve(choice) === 'dark' ? 'light' : 'dark', true, true); });

  // Sélecteur « Apparence » : Auto, Clair, Sombre
  document.querySelectorAll('[data-theme-set]').forEach(function(b){
    b.addEventListener('click', function(){
      var c = validChoice(b.getAttribute('data-theme-set'));
      if (c) apply(c, true, true);
    });
  });

  // En mode Auto, on suit les changements du système
  function onSystem(){ if (choice === 'auto') apply('auto', false, true); }
  if (mq){
    if (mq.addEventListener) mq.addEventListener('change', onSystem);
    else if (mq.addListener) mq.addListener(onSystem);
  }

  // Un autre onglet a changé le choix
  window.addEventListener('storage', function(e){
    if (e.key === KEY) apply(validChoice(e.newValue) || 'auto', false, true);
  });

  sync(resolve(choice));
})();
