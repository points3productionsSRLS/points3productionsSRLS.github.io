/* 3 Points Productions — porta l'app dentro www.3pointsproductions.com (Fabrik).
   In Fabrik basta una riga: <script src="https://points3productionssrls.github.io/sito.js"></script> */
(function(){
  var APP='https://points3productionssrls.github.io/',ORG='https://points3productionssrls.github.io';
  var SEZ=['home','listino','preventivo','portfolio','scuole','contatti','chi-siamo','festival','lavora'];
  var VECCHIE={'/pages/about':'chi-siamo','/pages/work-with-us':'lavora','/pages/trapani-film-festival':'festival'};
  var d=document,L=location,path=L.pathname.replace(/\/+$/,'')||'/';
  if(window.__sito3pp)return;window.__sito3pp=1;
  /* il vecchio portfolio (elenco e schede) porta ai progetti nuovi; le edizioni del Festival alla sua pagina */
  if(/^\/portfolio(\/|$)/.test(path))VECCHIE[path]=/^\/portfolio\/.*trapani-?film/.test(path)?'festival':'portfolio';
  if(VECCHIE[path]){L.replace('/#'+VECCHIE[path]);return}
  var home=path==='/',lang='it';
  try{lang=localStorage.getItem('pp_lang')==='en'?'en':'it'}catch(e){}
  function salva(l){lang=l;try{localStorage.setItem('pp_lang',l)}catch(e){}d.documentElement.lang=l}
  function t(a,b){return lang==='en'?b:a}
  d.documentElement.lang=lang;
  var css=d.createElement('style');
  css.textContent="html.pp-home,html.pp-home body{overflow:hidden;height:100%;background:#000}html.pp-home .site-wrap{display:none}"
  +"#pp-bar{position:fixed;top:0;left:0;right:0;height:34px;z-index:9999;background:#000;border-bottom:1px solid #222;display:flex;justify-content:flex-end;align-items:center;gap:26px;padding:0 24px;font-family:'Work Sans',Helvetica,Arial,sans-serif}"
  +"#pp-bar a{color:#c8c8c8;font-size:11px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;white-space:nowrap;line-height:34px}#pp-bar a:hover,#pp-bar a:focus,#pp-bar a.on{color:#fff}#pp-bar a.on{box-shadow:inset 0 -2px #fff}"
  +"#pp-app{position:fixed;top:34px;left:0;width:100%;height:calc(100% - 34px);border:0;z-index:9998;background:#000}"
  +"@media(max-width:600px){#pp-bar{justify-content:space-between;gap:8px;padding:0 14px}#pp-bar a{font-size:10px;letter-spacing:.06em}}"
  +"body h1,body h2,body h3{font-family:'Work Sans',Helvetica,Arial,sans-serif!important;font-weight:600!important;letter-spacing:.04em}"
  +".site-wrap,.site-wrap p,.site-wrap li,.site-wrap a:not([class*=icon]){font-family:'Work Sans',Helvetica,Arial,sans-serif!important}"
  +".main-header-nav .menu li a{font-size:12px!important;font-weight:500!important;letter-spacing:.07em!important}.main-header-nav .menu li{margin-left:15px!important;padding-left:0!important}"
  +".main-header-titles{flex-shrink:0!important}.main-header .brand-img img{width:96px!important;min-width:96px;height:auto!important}"
  +".menu .pp-l button{background:none;border:0;padding:0 4px;color:#8a8a8a;font:600 12px 'Work Sans',Helvetica,Arial,sans-serif;letter-spacing:.07em;cursor:pointer}.menu .pp-l button[aria-pressed=true]{color:#fff;text-decoration:underline;text-underline-offset:4px}.mobile-nav .pp-l button{font-size:20px}";
  (d.head||d.documentElement).appendChild(css);
  if(home)d.documentElement.classList.add('pp-home');

  function sez(){var h=L.hash.slice(1);return SEZ.indexOf(h)>-1?h:'home'}
  var bar,vista;
  function barra(){
    var V=[['chi-siamo',t('Chi siamo','About us')],['lavora',t('Lavora con noi','Work with us')]];
    bar.setAttribute('aria-label',t('Altre pagine','More pages'));
    bar.innerHTML=V.map(function(v){return '<a href="/#'+v[0]+'"'+(v[0]===vista?' class="on" aria-current="page"':'')+'>'+v[1]+'</a>'}).join('');
  }
  function apriApp(){
    if(d.getElementById('pp-app'))return;
    vista=sez();bar=d.createElement('nav');bar.id='pp-bar';barra();
    var base=APP+'?lang='+lang,f=d.createElement('iframe');f.id='pp-app';f.title='3 Points Productions';
    f.allow='autoplay; fullscreen; clipboard-write; web-share';f.allowFullscreen=true;f.src=base+'#'+vista;
    d.body.appendChild(bar);d.body.appendChild(f);
    window.addEventListener('hashchange',function(){var s=sez();if(s!==vista)f.contentWindow.location.replace(base+'#'+s)});
    window.addEventListener('message',function(e){
      if(e.origin!==ORG||e.source!==f.contentWindow||!e.data||!e.data.app3pp)return;
      if(e.data.lang==='it'||e.data.lang==='en')salva(e.data.lang);
      if(SEZ.indexOf(e.data.view)>-1){vista=e.data.view;history.replaceState(null,'',vista==='home'?'/':'/#'+vista)}
      barra();
    });
  }

  /* Blog: titoli e testi nelle due lingue. Gli articoli nuovi, non elencati qui, restano come scritti in Fabrik. */
  var BLOG={
   'gallery':[['Gallery','Alcune delle nostre esperienze.'],['Gallery','Some of our experiences.']],
   'trapani-film-festival-3d-edition':[['Trapani Film Festival, terza edizione','La sede principale del Festival cambia: dalla Casina delle Palme ci spostiamo ai Chiostri di San Domenico.','Informazioni e biglietti: <a href="https://www.trapanifilmfestival.com/" target="_blank" rel="noopener">trapanifilmfestival.com</a>'],['Trapani Film Festival, third edition','The main venue is changing: from the Casina delle Palme we are moving to the San Domenico Cloisters.','Info and tickets: <a href="https://www.trapanifilmfestival.com/" target="_blank" rel="noopener">trapanifilmfestival.com</a>']],
   'mls':[['Mike Loves Sicily su YouTube','«Mike Loves Sicily» è una serie di viaggio dedicata alla Sicilia. Mike e Francesco esplorano tutta l\'isola, puntata dopo puntata.','<a href="https://www.youtube.com/@mikelovessicily" target="_blank" rel="noopener">Guarda il canale YouTube</a>'],['Mike Loves Sicily on YouTube','«Mike Loves Sicily» is a travel show dedicated to Sicily. Mike and Francesco explore the whole island, episode after episode.','<a href="https://www.youtube.com/@mikelovessicily" target="_blank" rel="noopener">Watch the YouTube channel</a>']],
   'trapani-film-festival-2nd-edition':[['Trapani Film Festival, seconda edizione','Siamo pronti a presentarvi la nuova edizione del Trapani Film Festival. Iscrizioni aperte.','<a href="https://www.trapanifilmfestival.com" target="_blank" rel="noopener">trapanifilmfestival.com</a> · <a href="https://filmfreeway.com/TrapaniFILMFest" target="_blank" rel="noopener">FilmFreeway</a>'],['Trapani Film Festival, second edition','We are ready to share the new edition of the Trapani Film Festival. Submissions are open.','<a href="https://www.trapanifilmfestival.com" target="_blank" rel="noopener">trapanifilmfestival.com</a> · <a href="https://filmfreeway.com/TrapaniFILMFest" target="_blank" rel="noopener">FilmFreeway</a>']],
   'mio-caro-salvatore-wins-unofex-film-awards':[['«Mio Caro Salvatore» vince agli UNOFEX Film Awards','Il nostro «Mio Caro Salvatore» ha vinto agli UNOFEX Film Awards.'],['«My Dear Salvatore» wins at the UNOFEX Film Awards','Our short film «My Dear Salvatore» has won at the UNOFEX Film Awards.']],
   'press-conference-taormina-film-festival':[['Conferenza stampa al Taormina Film Festival','Oggi siamo stati ospiti alla conferenza stampa di inaugurazione della 68ª edizione del Taormina Film Festival con il nostro nuovo travel show, «Mike Loves Sicily», dedicato a ogni luogo e a ogni sfaccettatura della cultura siciliana.'],['Press conference at the Taormina Film Festival','Today we were guests at the opening press conference of the 68th Taormina Film Festival with our new travel show, «Mike Loves Sicily», about every place and every facet of Sicilian culture.']],
   '3-points-productions':[['3 Points Productions','Benvenuti sul nostro nuovo sito: qui trovate gli aggiornamenti sui nostri progetti.','Contatti: +39 389 614 4413 · +1 (716) 563-0221 · <a href="mailto:points3productions@gmail.com">points3productions@gmail.com</a>'],['3 Points Productions','Welcome to our new website: here you will find updates on our projects.','Contact us: +39 389 614 4413 · +1 (716) 563-0221 · <a href="mailto:points3productions@gmail.com">points3productions@gmail.com</a>']]
  };
  function paginaFabrik(){
    var voci=[['/#listino',t('Listino','Rates')],['/#preventivo',t('Preventivo','Quote')],['/#portfolio',t('Progetti','Projects')],['/#festival','Trapani Film Festival'],['/#scuole',t('Scuole','Schools')],['/#contatti',t('Contatti','Contact')],['/#chi-siamo',t('Chi siamo','About us')],['/#lavora',t('Lavora con noi','Work with us')]];
    d.querySelectorAll('.main-header .menu').forEach(function(u){
      u.innerHTML=voci.map(function(v){return '<li><a href="'+v[0]+'">'+v[1]+'</a></li>'}).join('')
      +'<li class="pp-l"><button type="button" data-l="it" aria-pressed="'+(lang==='it')+'" aria-label="Italiano">IT</button><button type="button" data-l="en" aria-pressed="'+(lang==='en')+'" aria-label="English">EN</button></li>';
      u.querySelectorAll('[data-l]').forEach(function(b){b.onclick=function(){salva(b.getAttribute('data-l'));paginaFabrik()}});
    });
    d.querySelectorAll('.post-info').forEach(function(p){
      var a=p.querySelector('.post-title a');if(!a)return;var k=a.getAttribute('href').split('/').pop(),v=BLOG[k];if(!v)return;v=v[lang==='en'?1:0];
      a.textContent=v[0];a.title=v[0];var c=p.querySelector('.post-content');if(!c)return;
      [].slice.call(c.children).forEach(function(e){if(!e.querySelector('img,video,iframe')&&!/^(IMG|FIGURE|IFRAME)$/.test(e.tagName))e.remove()});
      var w=d.createElement('div');w.innerHTML=v.slice(1).map(function(x){return '<p style="color:#fff">'+x+'</p>'}).join('');c.insertBefore(w,c.firstChild);
      w.querySelectorAll('a').forEach(function(x){x.style.color='#fff';x.style.textDecoration='underline'});
    });
    var f=d.querySelector('.main-footer-upper-inner p');if(f)f.textContent=t('Casa di produzione cinematografica italo-americana con base in Sicilia. Ideatori del Trapani Film Festival.','Italian-American film production company based in Sicily. Creators of the Trapani Film Festival.');
    var g=d.querySelector('.main-footer-lower p');if(g)g.textContent='© '+new Date().getFullYear()+' 3 Points Productions S.R.L.S. '+t('Tutti i diritti riservati.','All rights reserved.');
  }
  function avvia(){home?apriApp():paginaFabrik()}
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',avvia);else avvia();
})();
