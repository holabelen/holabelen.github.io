/* Hola BELÉN — comportamiento compartido ES/EN
   1. rutas por ancla  2. saludo que cambia de idioma al hacer scroll  3. cabecera
   4. vista previa del índice  5. móvil con el feed de Losie Tattoo  6. visor de imágenes  7. barra de lectura */
(function(){
  var doc=document.documentElement, lang=doc.lang||'es', EN=lang==='en';
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* vídeos de las fichas: quietos si prefieres menos movimiento */
  [].forEach.call(document.querySelectorAll('.proj video'),function(v){if(reduce){v.removeAttribute('autoplay');v.pause()}});

  /* portada: el cartel llega hecho una bola y se despliega; si el vídeo no puede con ello, el cartel sale tal cual */
  (function(){
    var c=document.querySelector('.cartel-hero .cartel'),v=c&&c.querySelector('.cartel-fx');
    if(!v||reduce||!v.canPlayType||!v.canPlayType('video/webm; codecs="vp9"'))return;
    var hecho=false;function fin(){if(hecho)return;hecho=true;c.classList.remove('fx');try{v.pause()}catch(e){}requestAnimationFrame(function(){requestAnimationFrame(function(){v.hidden=true})})}
    c.classList.add('fx');
    v.addEventListener('ended',fin);v.addEventListener('error',fin);
    var suena=false;v.addEventListener('playing',function(){suena=true;try{var k=document.createElement('canvas');k.width=k.height=4;var x=k.getContext('2d');x.drawImage(v,0,0,4,4,0,0,4,4);if(x.getImageData(0,0,4,4).data[3]>200)fin()}catch(e){}});
    var p=v.play();if(p&&p.catch)p.catch(fin);
    setTimeout(function(){if(!suena)fin()},2500);setTimeout(fin,7000);
  })();
  var home=document.getElementById('home');
  var cases=[].slice.call(document.querySelectorAll('.case'));
  var ids=cases.map(function(c){return c.id});
  var baseTitle=document.title;

  /* ---------- 1. rutas: #proyecto abre su página; cualquier otra ancla vuelve a la home ---------- */
  function route(){
    var h=decodeURIComponent(location.hash.slice(1)), isProj=ids.indexOf(h)>-1;
    home.hidden=isProj;
    cases.forEach(function(c){c.hidden=(c.id!==h)});
    document.querySelectorAll('.site-head nav a[data-sec]').forEach(function(a){
      if(a.getAttribute('data-sec')===(isProj?'trabajo':h))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    });
    if(isProj){window.scrollTo({top:0,left:0,behavior:'instant'});var t=document.querySelector('#'+h+' h1');document.title=(t?t.textContent+' · ':'')+'Belén Pérez'}
    else{document.title=baseTitle;var el=h&&document.getElementById(h);if(el)el.scrollIntoView();else if(!h)window.scrollTo({top:0,left:0,behavior:'instant'})}
    updateHead(); progress();
  }
  window.addEventListener('hashchange',route);

  /* ---------- 2. saludo: Hola, Bon dia, Hello, Bonjour (los idiomas que habla) ---------- */
  var saludo=document.querySelector('.saludo'), words=[], labels=[], current=-1;
  if(saludo){
    words=[].slice.call(saludo.querySelectorAll('.w'));
    labels=[].slice.call(saludo.querySelectorAll('.langs span'));
    if(reduce)saludo.classList.add('quieto');
  }
  function show(i){
    if(i===current)return; current=i;
    words.forEach(function(w,k){w.classList.toggle('on',k===i);w.classList.toggle('fuera',k<i)});
    labels.forEach(function(l,k){l.classList.toggle('on',k===i)});
  }
  function saludoTick(){
    if(!saludo||reduce||home.hidden)return;
    var r=saludo.getBoundingClientRect(), span=r.height-innerHeight;
    var p=span>0?Math.min(1,Math.max(0,-r.top/span)):0;
    show(Math.min(words.length-1,Math.floor(p*words.length*0.999)));
    saludo.style.setProperty('--p',p.toFixed(3));
  }
  if(saludo)show(0);

  /* ---------- 3. cabecera: transparente mientras se ve el saludo ---------- */
  function updateHead(){
    var on=false;
    if(saludo&&!home.hidden){var r=saludo.getBoundingClientRect();on=r.bottom>innerHeight*.35}
    document.body.classList.toggle('en-portada',on);
  }

  /* ---------- 7. barra de lectura en las páginas de proyecto ---------- */
  var bar=document.querySelector('.leer');
  function progress(){
    if(!bar)return;
    if(!home.hidden){bar.style.transform='scaleX(0)';return}
    var max=document.documentElement.scrollHeight-innerHeight;
    bar.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')';
  }

  var ticking=false;
  window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(function(){saludoTick();updateHead();progress();ticking=false})}},{passive:true});
  window.addEventListener('resize',function(){saludoTick();updateHead()});
  route(); saludoTick();

  /* ---------- 4. vista previa que sigue al cursor en el índice ---------- */
  var peek=document.querySelector('.peek');
  if(peek&&window.matchMedia('(hover:hover)').matches){
    var pimg=null,x=0,y=0,raf=0;
    function place(){peek.style.left=x+'px';peek.style.top=y+'px';raf=0}
    document.querySelectorAll('.index a[data-img]').forEach(function(a){
      a.addEventListener('mouseenter',function(){if(!pimg){pimg=document.createElement('img');pimg.alt='';peek.appendChild(pimg)}pimg.src=a.getAttribute('data-img');peek.classList.add('on')});
      a.addEventListener('mouseleave',function(){peek.classList.remove('on')});
      a.addEventListener('mousemove',function(e){var w=peek.offsetWidth;x=(e.clientX+40+w>innerWidth)?e.clientX-40-w:e.clientX+40;y=e.clientY;if(!raf)raf=requestAnimationFrame(place)});
    });
  }

  /* ---------- 5. móvil con el feed de @losietattoomurcia (enero a mayo de 2026) ---------- */
  var FEED=[["01","2026-01-04",0],["02","2026-01-05",0],["03","2026-01-07",1],["04","2026-01-08",0],["05","2026-01-11",0],["06","2026-01-15",0],["07","2026-01-19",1],["08","2026-01-23",1],["09","2026-01-26",0],["10","2026-01-27",1],["11","2026-02-02",0],["12","2026-02-06",1],["13","2026-02-08",0],["14","2026-02-16",1],["15","2026-02-20",0],["16","2026-02-23",1],["17","2026-03-02",0],["18","2026-03-09",0],["19","2026-03-17",0],["20","2026-03-24",0],["21","2026-03-26",0],["22","2026-04-01",0],["23","2026-04-05",1],["24","2026-04-12",0],["25","2026-04-14",0],["26","2026-04-16",0],["27","2026-04-20",1],["28","2026-04-20",0],["29","2026-04-22",0],["30","2026-04-28",0],["31","2026-04-30",0],["32","2026-05-05",0],["33","2026-05-08",0],["34","2026-05-12",0],["35","2026-05-15",0],["36","2026-05-19",0],["37","2026-05-21",0],["38","2026-05-25",0],["39","2026-05-26",0],["40","2026-05-27",0],["41","2026-05-29",1]];
  /* selección y orden a propósito: en cada fila, una pieza gráfica, un tatuaje fino y uno oscuro; el rojo va saltando de lado */
  var ELEGIDAS=['38','39','33', '17','37','40', '06','19','36', '26','01','25', '02','30','15', '34','07','11'];
  var MES=EN?['Jan','Feb','Mar','Apr','May']:['Ene','Feb','Mar','Abr','May'];
  var MESL=EN?['January','February','March','April','May']:['enero','febrero','marzo','abril','mayo'];
  var T=EN?{all:'All',post:'Post',reel:'Reel',back:'Back to profile',posts:'posts',picked:'picked',bio:'Tattoo studio · Murcia',bioA:'Tattoo training',sw:'Switch account',follow:'Following',msg:'Message',filter:'Filter by month',title:'Posts'}
          :{all:'Todo',post:'Publicación',reel:'Reel',back:'Volver al perfil',posts:'publicaciones',picked:'elegidas',bio:'Estudio de tatuaje · Murcia',bioA:'Formación para tatuadores',sw:'Cambiar de cuenta',follow:'Siguiendo',msg:'Mensaje',filter:'Filtrar por mes',title:'Publicaciones'};
  function fecha(d){var m=+d.slice(5,7),dd=+d.slice(8,10);return EN?MESL[m-1]+' '+dd+', 2026':dd+' de '+MESL[m-1]+' de 2026'}
  var I={
    signal:'<svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>',
    wifi:'<svg viewBox="0 0 16 12"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.4 6.8a6.5 6.5 0 0 1 9.2 0l-1.4 1.4a4.5 4.5 0 0 0-6.4 0zM1.2 4.6a9.6 9.6 0 0 1 13.6 0l-1.4 1.4a7.6 7.6 0 0 0-10.8 0z"/></svg>',
    bat:'<svg viewBox="0 0 27 12"><rect x=".5" y=".5" width="23" height="11" rx="3" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="18" height="8" rx="1.8"/><path d="M25 4v4a2 2 0 0 0 0-4" opacity=".4"/></svg>',
    down:'<svg viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m1 1.5 5 5 5-5"/></svg>',
    plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/></svg>',
    menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg>',
    reels:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 8h18M8 3l3 5M14 3l3 5"/><path d="m10 11.5 5 3-5 3z" fill="currentColor"/></svg>',
    tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="10" r="3"/><path d="M6.5 19a6 6 0 0 1 11 0"/></svg>',
    home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/></svg>',
    search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20s-7.5-4.6-9-9.2C1.8 7 4.6 4 7.6 4c2 0 3.3 1 4.4 2.6C13.1 5 14.4 4 16.4 4c3 0 5.8 3 4.6 6.8-1.5 4.6-9 9.2-9 9.2z"/></svg>',
    chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.5 12a8.5 8.5 0 1 1-3.2-6.6A8.4 8.4 0 0 1 20.5 12zM20.5 20.5l-2.3-2.2"/></svg>',
    send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 3 3 10l7 3 3 7zM10 13l11-10"/></svg>',
    save:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12v18l-6-5-6 5z"/></svg>',
    back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 4 7 12l8 8"/></svg>',
    monograma:'<svg class="lt-mark" viewBox="0 0 107.65 151.18" aria-hidden="true"><path fill="currentColor" d="M83.83 151.18 L0 151.18 L0 .24 L17.44 .24 L17.91 135.42 L83.83 135.18 Z"/><path fill="currentColor" d="M52.98 0 L107.65 0 L107.65 150.94 L98.33 150.94 L97.15 9.55 L52.04 9.31 L52.04 0 Z"/></svg>'
  };
  var SEL=ELEGIDAS.map(function(n){return FEED.filter(function(p){return p[0]===n})[0]}), REELS=FEED.filter(function(p){return p[2]}).length;
  /* las dos cuentas que llevó; se cambia tocando el nombre, como en Instagram */
  var ACAD=[["a1","2026-03-25",1],["a2","2026-02-13",1],["a3","2026-01-28",1],["a4","2026-02-18",1],["a5","2026-01-21",1],["a6","2026-04-05",0]];
  var CUENTAS=[
    {u:'losietattoomurcia',n:'Losie Tattoo',bio:T.bio,dir:'losie',sel:SEL,st:[['41',T.posts],[REELS,'reels'],[SEL.length,T.picked]]},
    {u:'losietattooacademy',n:'Losie Tattoo Academy',bio:T.bioA,dir:'academy',sel:ACAD,roja:1,st:[['6',T.posts],['5','reels']]}
  ];
  document.querySelectorAll('[data-feed]').forEach(function(ph){
    var raiz=ph.getAttribute('data-feed').replace('losie/',''), screen=ph.querySelector('.ph-screen');
    function pinta(q,foco){
    var C=CUENTAS[q], SEL=C.sel, base=raiz+C.dir+'/';
    screen.classList.toggle('roja',!!C.roja);
    var high=function(m){var p=m?SEL.filter(function(x){return +x[1].slice(5,7)===m}).pop():SEL[0];return p?base+p[0]+'.webp':''};
    var h='<div class="ph-status" aria-hidden="true"><span class="ph-time">9:41</span><span class="ph-island"></span><span class="ph-sig">'+I.signal+I.wifi+I.bat+'</span></div>'
      +'<div class="ph-bar"><button type="button" class="ph-cta" aria-expanded="false" aria-label="'+T.sw+', '+C.u+'"><b>'+C.u+'</b>'+I.down+'</button><span class="ph-sp"></span>'+I.plus+I.menu+'</div>'
      +'<div class="ph-scroll" tabindex="-1">'
      +'<div class="ph-prof"><span class="ph-avatar" aria-hidden="true">'+I.monograma+'</span><ul class="ph-stats">'+C.st.map(function(s){return '<li><b>'+s[0]+'</b>'+s[1]+'</li>'}).join('')+'</ul></div>'
      +'<p class="ph-bio"><b>'+C.n+'</b>'+C.bio+'</p>'
      +'<div class="ph-btns" aria-hidden="true"><span>'+T.follow+' '+I.down+'</span><span>'+T.msg+'</span></div>'
      +'<div class="ph-high" role="toolbar" aria-label="'+T.filter+'"></div>'
      +'<div class="ph-tabs" aria-hidden="true"><span class="on">'+I.grid+'</span><span>'+I.reels+'</span><span>'+I.tag+'</span></div>'
      +'<div class="ph-grid"></div></div>'
      +'<div class="ph-nav" aria-hidden="true">'+I.home+I.search+I.plus+I.reels+'<span class="ph-me">'+I.monograma+'</span></div>'
      +'<div class="ph-view" hidden><div class="ph-vbar"><button type="button" class="ph-back" aria-label="'+T.back+'">'+I.back+'</button><b>'+T.title+'</b></div>'
      +'<div class="ph-vuser"><span class="ph-avatar" aria-hidden="true">'+I.monograma+'</span><b>'+C.u+'</b></div><div class="ph-vimg"><img alt=""></div>'
      +'<div class="ph-acts" aria-hidden="true">'+I.heart+I.chat+I.send+'<span class="ph-sp"></span>'+I.save+'</div><p class="ph-cap"></p></div>'
      +'<div class="ph-sheet" hidden><div class="ph-hoja" role="group" aria-label="'+T.sw+'">'+CUENTAS.map(function(c,k){return '<button type="button" data-k="'+k+'" aria-pressed="'+(k===q)+'"><span class="ph-avatar'+(c.roja?' roja':'')+'" aria-hidden="true">'+I.monograma+'</span><b>'+c.u+'</b></button>'}).join('')+'</div></div>';
    screen.innerHTML=h;
    var grid=screen.querySelector('.ph-grid'), hl=screen.querySelector('.ph-high'), view=screen.querySelector('.ph-view'), sc=screen.querySelector('.ph-scroll');
    [T.all].concat(MES).forEach(function(l,m){
      var src=high(m); if(m&&!src)return;
      var b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed',m===0?'true':'false');
      b.innerHTML='<span class="ph-ring"><img src="'+src+'" alt="" loading="lazy"></span><span class="ph-hl">'+l+'</span>';
      b.addEventListener('click',function(){
        hl.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');
        grid.querySelectorAll('button').forEach(function(t){t.hidden=!(m===0||+t.dataset.m===m)});
        sc.scrollTo({top:grid.offsetTop-sc.offsetTop-4,behavior:'smooth'});
      });
      hl.appendChild(b);
    });
    SEL.forEach(function(p){
      var b=document.createElement('button');b.type='button';b.dataset.m=+p[1].slice(5,7);
      b.setAttribute('aria-label',(p[2]?T.reel:T.post)+', '+fecha(p[1]));
      b.innerHTML='<img src="'+base+p[0]+'.webp" alt="" loading="lazy">'+(p[2]?'<span class="ph-reel" aria-hidden="true">'+I.reels+'</span>':'');
      b.addEventListener('click',function(){
        var im=view.querySelector('.ph-vimg img');im.src=base+p[0]+'.webp';im.alt=(p[2]?T.reel:T.post)+', '+fecha(p[1]);
        view.querySelector('.ph-cap').innerHTML='<b>'+C.u+'</b> '+(p[2]?T.reel:T.post)+' · '+fecha(p[1]);
        view.hidden=false;view.querySelector('.ph-back').focus();
      });
      grid.appendChild(b);
    });
    view.querySelector('.ph-back').addEventListener('click',function(){view.hidden=true;sc.focus({preventScroll:true})});
    var cta=screen.querySelector('.ph-cta'), hoja=screen.querySelector('.ph-sheet');
    function abre(s){hoja.hidden=!s;cta.setAttribute('aria-expanded',s?'true':'false');if(s)hoja.querySelector('button').focus({preventScroll:true})}
    cta.addEventListener('click',function(){abre(hoja.hidden)});
    hoja.addEventListener('click',function(e){var b=e.target.closest('button');if(!b){abre(false);return}
      if(+b.dataset.k===q){abre(false);cta.focus({preventScroll:true})}else pinta(+b.dataset.k,true)});
    hoja.addEventListener('keydown',function(e){if(e.key==='Escape'){abre(false);cta.focus({preventScroll:true})}});
    if(foco)cta.focus({preventScroll:true});
    }
    pinta(0);
    /* inclinación suave siguiendo el ratón */
    if(!reduce&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
      var fr=ph.querySelector('.ph-frame');
      ph.addEventListener('pointermove',function(e){var r=ph.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        fr.style.transform='perspective(1400px) rotateY('+(x*9).toFixed(2)+'deg) rotateX('+(-y*7).toFixed(2)+'deg)'});
      ph.addEventListener('pointerleave',function(){fr.style.transform=''});
    }
  });

  /* ---------- 6. visor: clic en una imagen de proyecto para verla a pantalla completa ---------- */
  var lb=document.createElement('dialog');lb.className='visor';
  lb.innerHTML='<button type="button" class="visor-x" aria-label="'+(EN?'Close':'Cerrar')+'">×</button>';
  document.body.appendChild(lb);
  /* la imagen del visor se crea al abrirlo, para no dejar una imagen vacía en la página */
  function visorImg(){var v=lb.querySelector('img');if(!v){v=document.createElement('img');lb.appendChild(v)}return v}
  lb.addEventListener('click',function(e){if(e.target!==lb.querySelector('img'))lb.close()});
  document.querySelectorAll('.case .plates img').forEach(function(im){if(im.closest('.phone,.flip,.browser,.quiz,.losie-logos'))return;
    im.tabIndex=0;im.setAttribute('role','button');
    function go(){var v=visorImg();v.src=im.currentSrc||im.src;v.alt=im.alt;if(lb.showModal)lb.showModal()}
    im.addEventListener('click',go);
    im.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});
  });

  /* ---------- 8. telón azul al entrar y salir de un proyecto ---------- */
  var telon=document.createElement('div');telon.className='telon';telon.setAttribute('aria-hidden','true');
  telon.innerHTML='<span></span>';document.body.appendChild(telon);
  var corriendo=false;
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href^="#"]');
    if(!a||reduce||corriendo||e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
    var to=a.getAttribute('href').slice(1), from=location.hash.slice(1);
    var cambia=(ids.indexOf(to)>-1&&to!==from)||(ids.indexOf(from)>-1&&ids.indexOf(to)===-1);
    if(!cambia)return;
    e.preventDefault();corriendo=true;
    var preview=a.matches('.index a[data-img]')&&peek?.matches('.on')&&peek.querySelector('img');
    var target=preview&&document.getElementById(to);
    var cover=target&&Array.from(target.querySelectorAll('.open img')).find(function(img){
      return img.src===preview.src;
    });
    if(cover&&preview.complete&&preview.naturalWidth&&document.startViewTransition){
      peek.style.viewTransitionName='project-cover';
      var transition=document.startViewTransition(function(){
        peek.style.viewTransitionName='';
        peek.classList.remove('on');
        cover.style.viewTransitionName='project-cover';
        cover.loading='eager';
        return cover.decode().catch(function(){}).then(function(){
          var oldURL=location.href;
          history.pushState(null,'','#'+to);
          window.dispatchEvent(new HashChangeEvent('hashchange',{oldURL:oldURL,newURL:location.href}));
        });
      });
      function finishTransition(){peek.style.viewTransitionName='';cover.style.viewTransitionName='';corriendo=false}
      transition.finished.then(finishTransition,finishTransition);
      return;
    }
    telon.querySelector('span').textContent=(document.querySelector('#'+(ids.indexOf(to)>-1?to:'x')+' h1')||{}).textContent||'';
    telon.className='telon cubre';
    setTimeout(function(){
      location.hash=to;
      setTimeout(function(){telon.className='telon destapa';setTimeout(function(){telon.className='telon';corriendo=false},560)},90);
    },520);
  });

  var mail=document.querySelector('.contact .mail');
  if(mail&&!reduce){
    var bounceTimer=0;
    mail.addEventListener('click',function(){
      mail.classList.remove('rebota');
      void mail.offsetWidth;
      mail.classList.add('rebota');
      clearTimeout(bounceTimer);
      bounceTimer=setTimeout(function(){mail.classList.remove('rebota')},520);
    });
    mail.addEventListener('animationend',function(e){
      if(e.animationName==='mail-click-bounce')mail.classList.remove('rebota');
    });
    if(window.matchMedia('(hover:hover) and (pointer:fine)').matches){
      mail.addEventListener('pointermove',function(e){
        if(e.pointerType!=='mouse')return;
        var bounds=mail.getBoundingClientRect();
        var x=(e.clientX-bounds.left)/bounds.width-.5;
        var y=(e.clientY-bounds.top)/bounds.height-.5;
        mail.style.setProperty('--contact-x',Math.max(-8,Math.min(8,x*16))+'px');
        mail.style.setProperty('--contact-y',Math.max(-5,Math.min(5,y*10))+'px');
      });
      mail.addEventListener('pointerleave',function(){
        mail.style.removeProperty('--contact-x');
        mail.style.removeProperty('--contact-y');
      });
    }
  }
  /* ---------- 9. texto que se enciende palabra a palabra al hacer scroll ---------- */
  var revela=[].slice.call(document.querySelectorAll('[data-revela]'));
  if(!reduce&&revela.length){
    revela.forEach(function(el){
      var t=el.textContent.trim().split(/\s+/);
      el.setAttribute('aria-label',el.textContent.trim());
      el.innerHTML=t.map(function(w){return '<span class="pal" aria-hidden="true">'+w+'</span>'}).join(' ');
    });
    var pinta=function(){
      revela.forEach(function(el){
        if(!el.offsetParent)return;
        var r=el.getBoundingClientRect(), vh=innerHeight;
        var p=Math.min(1,Math.max(0,(vh*.88-r.top)/(r.height+vh*.45)));
        var w=el.children, n=Math.round(p*w.length*1.15);
        for(var i=0;i<w.length;i++)w[i].classList.toggle('on',i<n);
      });
    };
    window.addEventListener('scroll',function(){requestAnimationFrame(pinta)},{passive:true});
    window.addEventListener('hashchange',function(){setTimeout(pinta,50)});
    pinta();
  }

  /* ---------- 10. imágenes que se descubren al entrar en pantalla ---------- */
  if(!reduce&&'IntersectionObserver' in window){
    var asoman=document.querySelectorAll('.proj figure, .exp-phone .phone');
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('dentro');io.unobserve(x.target)}})},{rootMargin:'0px 0px -12% 0px'});
    asoman.forEach(function(f){f.classList.add('asoma');io.observe(f)});
  }

  /* ---------- 10b. sobre mí: escalera, etiqueta que se pega y currículum que se despliega ---------- */
  if(!reduce&&'IntersectionObserver' in window){
    var yo=document.querySelectorAll('.yo-dos, .logo-pie');
    if(yo.length){
      document.documentElement.classList.add('js-yo');
      [].forEach.call(document.querySelectorAll('.pliegos>li'),function(li,i){li.style.setProperty('--n',i)});
      var ioYo=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('dentro');ioYo.unobserve(x.target)}})},{rootMargin:'0px 0px -15% 0px'});
      [].forEach.call(yo,function(el){ioYo.observe(el)});
    }
  }

  /* ---------- 10g. Bubble Shooter de Stüssy Aero con 4 niveles dentro de un PC de los 2000 ---------- */
  [].forEach.call(document.querySelectorAll('[data-bubble-game]'),function(host){
    var imgs=[].slice.call(host.querySelectorAll('.aero-sources img'));
    if(!imgs.length)return;
    var ITEMS=[
      {color:'#DD00A9',label:EN?'Jacket':'Chaqueta'},
      {color:'#0B66E4',label:EN?'T-shirt':'Camiseta'},
      {color:'#38CF50',label:EN?'Cap':'Gorra'},
      {color:'#E71414',label:EN?'Hoodie':'Sudadera'}
    ];
    var LEVELS=[
      {
        name:EN?'Turquoise Sky':'Cielo Turquesa',miss:7,
        rows:[
          [0,0,1,1,2,2,3,3,0],
          [0,1,1,2,2,3,3,0],
          [1,1,2,2,3,3,0,0,1],
          [2,2,3,3,0,0,1,1]
        ]
      },
      {
        name:EN?'Aero Arch':'Arco Aero',miss:6,
        rows:[
          [0,0,1,1,2,2,3,3,0],
          [0,1,1,2,3,3,0,0],
          [0,0,1,-1,-1,-1,2,3,3],
          [1,1,-1,-1,-1,-1,2,2],
          [3,-1,-1,-1,-1,-1,-1,-1,1]
        ]
      },
      {
        name:EN?'Glass Pyramid':'Pirámide',miss:5,
        rows:[
          [0,0,-1,1,1,-1,2,2,3],
          [0,1,1,2,2,3,3,0],
          [-1,1,2,2,3,3,0,-1,-1],
          [-1,2,2,3,3,0,-1,-1],
          [-1,-1,3,3,0,0,-1,-1,-1],
          [-1,-1,-1,1,1,-1,-1,-1]
        ]
      },
      {
        name:EN?'2007 Finale':'Final 2007',miss:4,
        rows:[
          [0,0,1,1,2,2,3,3,0],
          [1,1,2,2,3,3,0,0],
          [2,2,3,3,0,0,1,1,2],
          [3,3,0,0,1,1,2,2],
          [0,0,-1,2,2,-1,3,3,1],
          [-1,1,1,-1,-1,3,3,-1]
        ]
      }
    ];
    var G=EN?{
      title:'Stüssy Bubble Shooter',score:'Score',popped:'Popped',level:'Level',next:'Next',swap:'Swap',reset:'New',
      hint:'Aim and click · Clear all 4 levels',
      wonLvl:'Level cleared!',wonLvlSub:'Ready for the next stage.',nextLvl:'Next level →',
      wonAll:'All 4 levels cleared!',wonAllSub:'You beat the 2007 Stüssy Aero arcade.',
      lostTitle:'Overflow!',lostSub:'The bubbles reached the bottom line.',
      again:'Play again',retry:'Retry level',aria:'Interactive Stüssy Aero Bubble Shooter game inside a 2000s PC',
      pc:'My PC',web:'stussy.com',exe:'Burbujas.exe',start:'Start'
    }:{
      title:'Stüssy Bubble Shooter',score:'Puntos',popped:'Burbujas',level:'Nivel',next:'Siguiente',swap:'Cambiar',reset:'Reiniciar',
      hint:'Apunta y dispara · Supera los 4 niveles',
      wonLvl:'¡Nivel superado!',wonLvlSub:'Prepárate para el siguiente reto.',nextLvl:'Siguiente nivel →',
      wonAll:'¡Los 4 niveles superados!',wonAllSub:'Has completado el arcade Stüssy Aero 2007.',
      lostTitle:'¡Se llenó!',lostSub:'Las burbujas han llegado a la línea límite.',
      again:'Jugar desde el 1',retry:'Reintentar nivel',aria:'Minijuego Bubble Shooter de Stüssy Aero dentro de un ordenador de los años 2000',
      pc:'Mi PC',web:'stussy.com',exe:'Burbujas.exe',start:'Inicio'
    };

    var pc=document.createElement('div');pc.className='pc-2000';
    pc.innerHTML=
      '<div class="pc-monitor">'+
        '<div class="pc-bezel">'+
          '<div class="pc-screen">'+
            '<div class="pc-desktop">'+
              '<div class="pc-icons" aria-hidden="true">'+
                '<div class="pc-icon"><i>PC</i><span>'+G.pc+'</span></div>'+
                '<div class="pc-icon"><i>www</i><span>'+G.web+'</span></div>'+
                '<div class="pc-icon active"><i>●</i><span>'+G.exe+'</span></div>'+
              '</div>'+
              '<div class="aero-window">'+
                '<div class="aero-bar"><span class="aero-title"><span class="aero-lights" aria-hidden="true"><i></i><i></i><i></i></span>'+G.title+'</span><span class="aero-win-btns" aria-hidden="true"><span>_</span><span>□</span><span>×</span></span></div>'+
                '<div class="aero-hud">'+
                  '<div class="aero-stats"><span>'+G.level+': <b class="g-lvl">1/4</b></span><span>'+G.score+': <b class="g-score">0</b></span><span>'+G.popped+': <b class="g-pop">0</b></span></div>'+
                  '<div class="aero-levels" role="group" aria-label="'+G.level+'">'+LEVELS.map(function(_,idx){return '<button type="button" class="aero-lvl" data-lvl="'+idx+'" aria-pressed="'+(idx===0?'true':'false')+'">'+(idx+1)+'</button>'}).join('')+'</div>'+
                  '<div class="aero-actions">'+
                    '<button type="button" class="aero-btn swap">'+G.swap+'</button>'+
                    '<button type="button" class="aero-btn reset">'+G.reset+'</button>'+
                  '</div>'+
                '</div>'+
                '<div class="aero-stage">'+
                  '<canvas class="aero-canvas" width="520" height="576" tabindex="0" role="application" aria-label="'+G.aria+'"></canvas>'+
                  '<div class="aero-overlay" hidden><div class="aero-card"><h3 class="g-over-title"></h3><p class="g-over-sub"></p><button type="button" class="aero-btn g-again"></button></div></div>'+
                '</div>'+
                '<div class="aero-foot">'+
                  '<div class="aero-legend">'+ITEMS.map(function(it){return '<span><i style="background:'+it.color+'"></i>'+it.label+'</span>'}).join('')+'</div>'+
                  '<p class="aero-hint">'+G.hint+'</p>'+
                '</div>'+
              '</div>'+
            '</div>'+
            '<div class="pc-taskbar" aria-hidden="true"><div class="pc-task-left"><span class="pc-start">'+G.start+'</span><span class="pc-task-app">'+G.title+'</span></div><span class="pc-tray">14:07 · 2007</span></div>'+
          '</div>'+
        '</div>'+
        '<div class="pc-chin" aria-hidden="true"><span class="pc-speakers"></span><span>STÜSSY · AERO 2007</span><span class="pc-chin-r"><span class="pc-speakers"></span><span class="pc-led"></span></span></div>'+
      '</div>'+
      '<div class="pc-neck" aria-hidden="true"></div>'+
      '<div class="pc-base" aria-hidden="true"></div>';
    host.appendChild(pc);

    var canvas=pc.querySelector('.aero-canvas'), ctx=canvas.getContext('2d');
    var elScore=pc.querySelector('.g-score'), elPop=pc.querySelector('.g-pop'), elLvl=pc.querySelector('.g-lvl');
    var lvlBtns=[].slice.call(pc.querySelectorAll('.aero-lvl'));
    var overlay=pc.querySelector('.aero-overlay'), overTitle=pc.querySelector('.g-over-title'), overSub=pc.querySelector('.g-over-sub');
    var btnSwap=pc.querySelector('.swap'), btnReset=pc.querySelector('.reset'), btnAgain=pc.querySelector('.g-again');

    var W=520, H=576, R=27, ROW_H=R*1.732, MARGIN_X=(W-9*R*2)/2, TOP_Y=12+R, SHOOTER_X=W/2, SHOOTER_Y=H-44, DANGER_Y=H-106;
    var dpr=Math.min(window.devicePixelRatio||1,2);
    canvas.width=W*dpr; canvas.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);

    var sprites=imgs.map(function(im,i){
      var sp=new Image();
      sp.onload=function(){needDraw=true};
      sp.src=im.currentSrc||im.getAttribute('src');
      return {img:sp,color:ITEMS[i%ITEMS.length].color};
    });

    var grid=[], topParity=0, bullet=null, particles=[], floaters=[], falling=[];
    var shooterAngle=-Math.PI/2, curType=0, nextType=1, score=0, popped=0, missCount=0, levelIdx=0, missLimit=7, state='play', needDraw=true, rafId=0;

    function rowCols(r){return ((r+topParity)&1)?8:9}
    function cellXY(r,c){var odd=(r+topParity)&1;return{x:MARGIN_X+R+(odd?R:0)+c*R*2,y:TOP_Y+r*ROW_H}}
    function neighbors(r,c){
      var odd=(r+topParity)&1, list=[[r,c-1],[r,c+1]];
      if(odd){list.push([r-1,c],[r-1,c+1],[r+1,c],[r+1,c+1])}
      else{list.push([r-1,c-1],[r-1,c],[r+1,c-1],[r+1,c])}
      return list.filter(function(p){return p[0]>=0&&p[0]<grid.length&&p[1]>=0&&p[1]<rowCols(p[0])});
    }
    function activeTypes(){
      var seen={}, out=[];
      for(var r=0;r<grid.length;r++)for(var c=0;c<grid[r].length;c++){var cell=grid[r][c];if(cell&&!seen[cell.type]){seen[cell.type]=1;out.push(cell.type)}}
      return out.length?out:[0,1,2,3];
    }
    function pickType(){var t=activeTypes();return t[Math.floor(Math.random()*t.length)]}
    function syncHud(){
      elScore.textContent=score; elPop.textContent=popped;
      elLvl.textContent=(levelIdx+1)+'/'+LEVELS.length;
      lvlBtns.forEach(function(b,k){b.setAttribute('aria-pressed',k===levelIdx?'true':'false')});
    }
    function endGame(won){
      if(won&&levelIdx<LEVELS.length-1){
        state='level';
        overTitle.textContent=G.wonLvl;
        overSub.textContent=LEVELS[levelIdx].name+' · '+G.wonLvlSub;
        btnAgain.textContent=G.nextLvl;
      }else if(won){
        state='won';
        overTitle.textContent=G.wonAll;
        overSub.textContent=G.wonAllSub+' ('+score+' '+G.score.toLowerCase()+')';
        btnAgain.textContent=G.again;
      }else{
        state='lost';
        overTitle.textContent=G.lostTitle;
        overSub.textContent=G.lostSub+' ('+score+' '+G.score.toLowerCase()+')';
        btnAgain.textContent=G.retry;
      }
      overlay.hidden=false;
    }

    function loadLevel(idx,keepScore){
      levelIdx=idx;
      var lv=LEVELS[levelIdx]; missLimit=lv.miss;
      if(!keepScore){score=0;popped=0}
      grid=[]; topParity=0; bullet=null; particles=[]; falling=[]; floaters=[];
      missCount=0; state='play'; overlay.hidden=true;
      var perm=[0,1,2,3];
      for(var k=perm.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),tmp=perm[k];perm[k]=perm[j];perm[j]=tmp}
      for(var r=0;r<lv.rows.length;r++){
        var cols=rowCols(r); grid[r]=new Array(cols).fill(null);
        for(var c=0;c<cols;c++){
          var v=lv.rows[r][c];
          if(v!=null&&v>=0)grid[r][c]={type:perm[v%4],scale:1};
        }
      }
      curType=pickType(); nextType=pickType();
      syncHud(); needDraw=true; startLoop();
    }

    function addTopRow(){
      topParity^=1;
      var cols=rowCols(0), row=[];
      for(var c=0;c<cols;c++){
        var same=c>0&&Math.random()<.35;
        row.push({type:same?row[c-1].type:pickType(),scale:1});
      }
      grid.unshift(row);
      while(grid.length&&grid[grid.length-1].every(function(x){return !x}))grid.pop();
    }

    function checkDanger(){
      for(var r=0;r<grid.length;r++){
        for(var c=0;c<grid[r].length;c++){
          if(grid[r][c]&&cellXY(r,c).y+R>=DANGER_Y)return true;
        }
      }
      return false;
    }

    function countActive(){
      var n=0;for(var r=0;r<grid.length;r++)for(var c=0;c<grid[r].length;c++)if(grid[r][c])n++;return n;
    }

    function spawnPop(x,y,color,pts){
      if(!reduce){
        particles.push({ring:1,x:x,y:y,r:R*.62,maxR:R*1.5,alpha:.9,color:color});
        particles.push({ring:1,x:x,y:y,r:R*.2,maxR:R*1.08,alpha:.6,color:color});
        for(var k=0;k<10;k++){
          var a=Math.PI*2*k/10+Math.random()*.5, sp=1.4+Math.random()*3;
          particles.push({x:x+Math.cos(a)*R*.6,y:y+Math.sin(a)*R*.6,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-1.1,r:1.8+Math.random()*3.2,alpha:1,color:color,drop:1});
        }
        for(var m=0;m<4;m++)particles.push({x:x+(Math.random()-.5)*R*1.1,y:y+(Math.random()-.5)*R*1.1,vx:(Math.random()-.5)*.7,vy:-.4-Math.random()*.6,r:2+Math.random()*2.6,alpha:.85,color:color,micro:1});
      }
      floaters.push({x:x,y:y,text:'+'+pts,alpha:1,vy:-1.1});
    }

    function placeBullet(bx,by,type){
      var maxR=grid.length+1, best=null, bestD=Infinity;
      for(var r=0;r<=maxR;r++){
        var cols=rowCols(r);
        for(var c=0;c<cols;c++){
          if(grid[r]&&grid[r][c])continue;
          var ok=(r===0);
          if(!ok){
            var odd=(r+topParity)&1, nb=[[r,c-1],[r,c+1]];
            if(odd)nb.push([r-1,c],[r-1,c+1],[r+1,c],[r+1,c+1]);
            else nb.push([r-1,c-1],[r-1,c],[r+1,c-1],[r+1,c]);
            for(var i=0;i<nb.length;i++){
              var nr=nb[i][0], nc=nb[i][1];
              if(grid[nr]&&grid[nr][nc]){ok=true;break}
            }
          }
          if(!ok)continue;
          var xy=cellXY(r,c), d=Math.hypot(bx-xy.x,by-xy.y);
          if(d<bestD){bestD=d;best=[r,c]}
        }
      }
      if(!best){endGame(false);return}
      var sr=best[0], sc=best[1];
      while(grid.length<=sr)grid.push(new Array(rowCols(grid.length)).fill(null));
      grid[sr][sc]={type:type,scale:0.72};

      var q=[[sr,sc]], seen={}, match=[];
      seen[sr+','+sc]=1;
      while(q.length){
        var cur=q.shift(); match.push(cur);
        neighbors(cur[0],cur[1]).forEach(function(n){
          var k=n[0]+','+n[1];
          if(!seen[k]&&grid[n[0]][n[1]]&&grid[n[0]][n[1]].type===type){seen[k]=1;q.push(n)}
        });
      }

      if(match.length>=3){
        missCount=0;
        var pts=100+(match.length-3)*40;
        match.forEach(function(p){
          var xy=cellXY(p[0],p[1]);
          grid[p[0]][p[1]]=null;
          popped++; score+=pts;
          spawnPop(xy.x,xy.y,sprites[type].color,pts);
        });
        var conn={}, cq=[];
        if(grid[0])for(var c0=0;c0<grid[0].length;c0++)if(grid[0][c0]){conn['0,'+c0]=1;cq.push([0,c0])}
        while(cq.length){
          var cc=cq.shift();
          neighbors(cc[0],cc[1]).forEach(function(n){
            var k=n[0]+','+n[1];
            if(!conn[k]&&grid[n[0]][n[1]]){conn[k]=1;cq.push(n)}
          });
        }
        for(var r2=0;r2<grid.length;r2++){
          for(var c2=0;c2<grid[r2].length;c2++){
            var cell=grid[r2][c2];
            if(cell&&!conn[r2+','+c2]){
              var xy2=cellXY(r2,c2);
              falling.push({x:xy2.x,y:xy2.y,vx:(Math.random()-.5)*2.4,vy:-1.5,type:cell.type});
              grid[r2][c2]=null;
              popped++; score+=150;
              floaters.push({x:xy2.x,y:xy2.y,text:'+150',alpha:1,vy:-1.2});
            }
          }
        }
        while(grid.length&&grid[grid.length-1].every(function(x){return !x}))grid.pop();
        var avail=activeTypes();
        if(avail.indexOf(curType)===-1)curType=pickType();
        if(avail.indexOf(nextType)===-1)nextType=pickType();
        syncHud();
        if(countActive()===0){endGame(true);return}
      }else{
        missCount++;
        if(missCount>=missLimit){missCount=0;addTopRow()}
      }
      if(checkDanger())endGame(false);
    }

    function shoot(){
      if(state!=='play'||bullet)return;
      var spd=12.5;
      bullet={x:SHOOTER_X,y:SHOOTER_Y,vx:Math.cos(shooterAngle)*spd,vy:Math.sin(shooterAngle)*spd,type:curType};
      curType=nextType; nextType=pickType();
      startLoop();
    }

    function aimFromEvent(e){
      var rect=canvas.getBoundingClientRect();
      var mx=(e.clientX-rect.left)*(W/rect.width), my=(e.clientY-rect.top)*(H/rect.height);
      var a=Math.atan2(my-SHOOTER_Y,mx-SHOOTER_X);
      if(my>SHOOTER_Y-16)a=(mx>=SHOOTER_X)?-0.18:-Math.PI+0.18;
      shooterAngle=Math.min(-0.18,Math.max(-Math.PI+0.18,a));
      needDraw=true; startLoop();
    }

    canvas.addEventListener('pointermove',aimFromEvent);
    canvas.addEventListener('pointerdown',function(e){if(e.button!==0&&e.pointerType==='mouse')return;aimFromEvent(e);if(e.pointerType!=='touch')shoot()});
    canvas.addEventListener('pointerup',function(e){if(e.pointerType==='touch'){aimFromEvent(e);shoot()}});
    canvas.addEventListener('keydown',function(e){
      if(e.key==='ArrowLeft'){e.preventDefault();shooterAngle=Math.max(-Math.PI+0.18,shooterAngle-0.08);needDraw=true;startLoop()}
      else if(e.key==='ArrowRight'){e.preventDefault();shooterAngle=Math.min(-0.18,shooterAngle+0.08);needDraw=true;startLoop()}
      else if(e.key===' '||e.key==='Enter'){e.preventDefault();shoot()}
      else if(e.key==='c'||e.key==='C'||e.key==='s'||e.key==='S'){e.preventDefault();swapBubbles()}
    });
    function swapBubbles(){if(state!=='play'||bullet)return;var t=curType;curType=nextType;nextType=t;needDraw=true;startLoop()}
    btnSwap.addEventListener('click',swapBubbles);
    btnReset.addEventListener('click',function(){loadLevel(0,false)});
    lvlBtns.forEach(function(b,idx){b.addEventListener('click',function(){loadLevel(idx,false)})});
    btnAgain.addEventListener('click',function(){
      if(state==='level')loadLevel(levelIdx+1,true);
      else if(state==='lost')loadLevel(levelIdx,true);
      else loadLevel(0,false);
    });

    function drawBubble(x,y,r,type,alpha){
      var s=sprites[type], a=alpha==null?1:alpha;
      if(r<=0.5)return;
      ctx.save();
      ctx.globalAlpha=a;
      /* sombra de contacto, suave y azulada, como la de una pompa sobre cristal */
      var sh=ctx.createRadialGradient(x+r*.1,y+r*1.04,r*.05,x+r*.1,y+r*1.04,r*.9);
      sh.addColorStop(0,'rgba(0,64,108,.20)');sh.addColorStop(1,'rgba(0,64,108,0)');
      ctx.fillStyle=sh;ctx.beginPath();ctx.ellipse(x+r*.1,y+r*1.02,r*.86,r*.24,0,0,Math.PI*2);ctx.fill();
      /* la burbuja entera, con su cristal y sus reflejos */
      if(s.img.complete&&s.img.naturalWidth){
        var w=1024*(2*r/756);
        ctx.drawImage(s.img,x-w/2,y-w/2,w,w);
      }else{
        ctx.beginPath();ctx.arc(x,y,r-.6,0,Math.PI*2);ctx.fillStyle='rgba(235,250,255,.8)';ctx.fill();
      }
      /* borde fino con el color del tipo, para distinguir prendas oscuras */
      var rim=ctx.createLinearGradient(x-r,y-r,x+r,y+r);
      rim.addColorStop(0,'rgba(255,255,255,.75)');rim.addColorStop(.5,s.color);rim.addColorStop(1,'rgba(255,255,255,.4)');
      ctx.globalAlpha=a*.62;ctx.lineWidth=Math.max(1,r*.055);ctx.strokeStyle=rim;
      ctx.beginPath();ctx.arc(x,y,r-ctx.lineWidth*.5,0,Math.PI*2);ctx.stroke();
      ctx.globalAlpha=a;
      /* brillo principal y reflejo pequeño abajo a la derecha */
      ctx.save();ctx.translate(x-r*.36,y-r*.46);ctx.rotate(-.62);
      var hl=ctx.createRadialGradient(0,0,0,0,0,r*.34);
      hl.addColorStop(0,'rgba(255,255,255,.88)');hl.addColorStop(.55,'rgba(255,255,255,.28)');hl.addColorStop(1,'rgba(255,255,255,0)');
      ctx.scale(1,.46);ctx.fillStyle=hl;ctx.beginPath();ctx.arc(0,0,r*.34,0,Math.PI*2);ctx.fill();ctx.restore();
      ctx.beginPath();ctx.arc(x+r*.46,y+r*.5,r*.07,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,.55)';ctx.fill();
      ctx.restore();
    }

    function step(){
      var busy=false;
      for(var r=0;r<grid.length;r++)for(var c=0;c<grid[r].length;c++){
        var cell=grid[r][c];
        if(cell&&cell.scale<1){cell.scale=Math.min(1,cell.scale+0.08);busy=true}
      }
      if(bullet){
        busy=true;
        var sub=3, dx=bullet.vx/sub, dy=bullet.vy/sub, hit=false;
        for(var s=0;s<sub;s++){
          bullet.x+=dx; bullet.y+=dy;
          if(bullet.x-R<4){bullet.x=4+R;bullet.vx=Math.abs(bullet.vx);dx=-dx}
          if(bullet.x+R>W-4){bullet.x=W-4-R;bullet.vx=-Math.abs(bullet.vx);dx=-dx}
          if(bullet.y-R<=10){hit=true;break}
          for(var r2=0;r2<grid.length;r2++){
            for(var c2=0;c2<grid[r2].length;c2++){
              if(!grid[r2][c2])continue;
              var xy=cellXY(r2,c2);
              if(Math.hypot(bullet.x-xy.x,bullet.y-xy.y)<=R*1.88){hit=true;break}
            }
            if(hit)break;
          }
          if(hit)break;
        }
        if(hit){var b=bullet;bullet=null;placeBullet(b.x,b.y,b.type)}
      }
      for(var i=particles.length-1;i>=0;i--){
        var p=particles[i]; busy=true;
        if(p.ring){p.r+=(p.maxR-p.r)*.2;p.alpha-=.05}
        else{p.x+=p.vx;p.y+=p.vy;p.vy+=p.micro?-.012:.12;p.alpha-=p.micro?.018:.032}
        if(p.alpha<=0)particles.splice(i,1);
      }
      for(var j=falling.length-1;j>=0;j--){
        var f=falling[j]; busy=true;
        f.x+=f.vx; f.y+=f.vy; f.vy+=0.38;
        if(f.y-R>H+20)falling.splice(j,1);
      }
      for(var k=floaters.length-1;k>=0;k--){
        var fl=floaters[k]; busy=true;
        fl.y+=fl.vy; fl.alpha-=0.025;
        if(fl.alpha<=0)floaters.splice(k,1);
      }
      return busy;
    }

    function render(){
      ctx.clearRect(0,0,W,H);

      ctx.save();
      ctx.setLineDash([6,6]);
      ctx.strokeStyle='rgba(221,0,169,.28)';
      ctx.lineWidth=1.5;
      ctx.beginPath(); ctx.moveTo(14,DANGER_Y); ctx.lineTo(W-14,DANGER_Y); ctx.stroke();
      ctx.restore();

      for(var r=0;r<grid.length;r++){
        for(var c=0;c<grid[r].length;c++){
          var cell=grid[r][c];
          if(!cell)continue;
          var xy=cellXY(r,c);
          drawBubble(xy.x,xy.y,R*(cell.scale<1?1+2.1*Math.pow(cell.scale-1,3)+1.1*Math.pow(cell.scale-1,2):1),cell.type);
        }
      }

      if(state==='play'){
        ctx.save();
        var ax=SHOOTER_X, ay=SHOOTER_Y, vx=Math.cos(shooterAngle), vy=Math.sin(shooterAngle), pts=[[ax,ay]];
        for(var seg=0;seg<2;seg++){
          var tMax=180;
          if(vx<0)tMax=Math.min(tMax,(4+R-ax)/vx);
          else if(vx>0)tMax=Math.min(tMax,(W-4-R-ax)/vx);
          ax+=vx*tMax; ay+=vy*tMax; pts.push([ax,ay]);
          if(ax<=4+R+0.5||ax>=W-4-R-0.5)vx=-vx;
          else break;
        }
        var run=0,total=0;for(var q=1;q<pts.length;q++)total+=Math.hypot(pts[q][0]-pts[q-1][0],pts[q][1]-pts[q-1][1]);
        for(var q2=1;q2<pts.length;q2++){
          var sx=pts[q2-1][0],sy=pts[q2-1][1],ex=pts[q2][0],ey=pts[q2][1],len=Math.hypot(ex-sx,ey-sy);
          for(var d=R*1.3+(q2===1?0:0);d<len;d+=15){
            var u=(run+d)/Math.max(1,total),px=sx+(ex-sx)*d/len,py=sy+(ey-sy)*d/len,rad=4.3-u*2.1;
            var gb=ctx.createRadialGradient(px-rad*.3,py-rad*.35,0,px,py,rad);
            gb.addColorStop(0,'rgba(255,255,255,.95)');gb.addColorStop(.6,'rgba(190,236,255,.5)');gb.addColorStop(1,'rgba(40,150,230,.55)');
            ctx.globalAlpha=Math.max(.34,.98-u*.6);ctx.fillStyle=gb;ctx.beginPath();ctx.arc(px,py,Math.max(1.2,rad),0,Math.PI*2);ctx.fill();
          }
          run+=len;
        }
        ctx.restore();
      }

      falling.forEach(function(f){drawBubble(f.x,f.y,R*.92,f.type,.92)});

      drawBubble(70,H-36,R*.72,nextType,.92);
      ctx.fillStyle='#000'; ctx.font='700 11px Archivo, sans-serif'; ctx.textAlign='center';
      ctx.fillText(G.next.toUpperCase(),70,H-64);

      for(var pip=0;pip<missLimit;pip++){
        ctx.beginPath();
        ctx.arc(W-22-(missLimit-1-pip)*13,H-36,4.2,0,Math.PI*2);
        ctx.fillStyle=(pip<missLimit-missCount)?'rgba(11,102,228,.75)':'rgba(221,0,169,.28)';
        ctx.fill();
      }

      ctx.save();
      var pg=ctx.createRadialGradient(SHOOTER_X-6,SHOOTER_Y-10,2,SHOOTER_X,SHOOTER_Y,R+9);
      pg.addColorStop(0,'rgba(255,255,255,.95)');pg.addColorStop(.6,'rgba(190,232,252,.7)');pg.addColorStop(1,'rgba(60,150,225,.55)');
      ctx.shadowColor='rgba(0,60,110,.28)';ctx.shadowBlur=10;ctx.shadowOffsetY=4;
      ctx.beginPath();ctx.arc(SHOOTER_X,SHOOTER_Y,R+7,0,Math.PI*2);ctx.fillStyle=pg;ctx.fill();
      ctx.shadowColor='transparent';
      ctx.lineWidth=1.6;ctx.strokeStyle='rgba(255,255,255,.9)';ctx.stroke();
      ctx.beginPath();ctx.arc(SHOOTER_X,SHOOTER_Y,R+7,Math.PI*.15,Math.PI*.85);ctx.lineWidth=2;ctx.strokeStyle='rgba(20,110,200,.35)';ctx.stroke();
      ctx.restore();
      if(state==='play')drawBubble(SHOOTER_X,SHOOTER_Y,R,curType);
      if(bullet)drawBubble(bullet.x,bullet.y,R,bullet.type);

      particles.forEach(function(p){
        ctx.save(); ctx.globalAlpha=Math.max(0,p.alpha);
        if(p.ring){
          ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.lineWidth=1.6;ctx.strokeStyle='rgba(255,255,255,.95)';ctx.stroke();
          ctx.beginPath();ctx.arc(p.x,p.y,p.r-2,0,Math.PI*2);ctx.lineWidth=1;ctx.strokeStyle=p.color;ctx.globalAlpha=Math.max(0,p.alpha)*.5;ctx.stroke();
        }else{
          var g=ctx.createRadialGradient(p.x-p.r*.35,p.y-p.r*.4,0,p.x,p.y,p.r);
          g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.55,'rgba(205,243,255,.5)');g.addColorStop(1,p.color);
          ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=g;ctx.globalAlpha=Math.max(0,p.alpha)*(p.micro?.7:.9);ctx.fill();
        }
        ctx.restore();
      });
      floaters.forEach(function(fl){
        ctx.save(); ctx.globalAlpha=Math.max(0,fl.alpha);
        ctx.fillStyle='#000'; ctx.font='800 15px Archivo, sans-serif'; ctx.textAlign='center';
        ctx.fillText(fl.text,fl.x,fl.y);
        ctx.restore();
      });
    }

    function tick(){
      var busy=step();
      if(busy||needDraw){render();needDraw=false}
      if(busy||bullet){rafId=requestAnimationFrame(tick)}
      else{rafId=0}
    }
    function startLoop(){if(!rafId)rafId=requestAnimationFrame(tick)}

    window.addEventListener('hashchange',function(){if(decodeURIComponent(location.hash.slice(1))==='stussy-aero'){needDraw=true;startLoop()}});
    loadLevel(0,false);
  });

  /* ---------- 10b2. detalle interactivo: ventana untitled - Paint de Stüssy Aero (100% Stüssy 2000s) ---------- */
  [].forEach.call(document.querySelectorAll('[data-aero-paint]'),function(host){
    var BASE=EN?'../':'';
    var L=EN?{
      headLabel:'Interactive detail · Stüssy Dress-up & 360°',
      headSub:'Pick a 2000s model & 100% Stüssy pieces · drag to spin 360° and dye with the Paint palette',
      winTitle:'untitled - Paint',
      menus:['File','Edit','View','Image','Colors','Help'],
      cycle:'Next item', auto:'Auto-spin', random:'Randomize', reset:'Reset',
      modelsLabel:'Model',
      models:[
        {id:'eyeball',name:'Model 1'},
        {id:'varsity',name:'Model 2'},
        {id:'hoodie',name:'Model 3'},
        {id:'raglan',name:'Model 4'}
      ],
      garments:'Stüssy wardrobe', paintTarget:'Color zone', original:'Original',
      slots:{head:'Head',top:'Top',bottom:'Pants',shoes:'Shoes',bg:'Canvas'},
      items:[
        {id:'tee-blue',slot:'top',name:'Eyeball Tee',img:'tee-blue.png'},
        {id:'varsity',slot:'top',name:'Varsity',img:'varsity.png'},
        {id:'hoodie-king',slot:'top',name:'King Hoodie',img:'hoodie-king.png'},
        {id:'raglan-red',slot:'top',name:'Star Raglan',img:'raglan-red.png'},
        {id:'tee-green',slot:'top',name:'Arch Tee',img:'tee-green.png'},
        {id:'shirt-yellow',slot:'top',name:'Coach Coat',img:'shirt-yellow.png'},
        {id:'polo',slot:'top',name:'Striped Polo',img:'polo.png'},
        {id:'jeans-stussy',slot:'bottom',name:'STÜSSY Jeans',img:'jeans-stussy.png'},
        {id:'shorts-black',slot:'bottom',name:'Script Shorts',img:'shorts-black.png'},
        {id:'cargo',slot:'bottom',name:'Baggy Cargo',img:'cargo.png'},
        {id:'shoes-black',slot:'shoes',name:'Skate B/W',img:'shoes-black.png'},
        {id:'shoes-grey',slot:'shoes',name:'Skate Grey',img:'shoes-grey.png'},
        {id:'cap-black',slot:'head',name:'Sport Black',img:'cap-black.png'},
        {id:'cap-blue',slot:'head',name:'Sport Blue',img:'cap-blue.png'},
        {id:'shades-pink',slot:'head',name:'Y2K Shades',img:'shades-pink.png'},
        {id:'none',slot:'head',name:'None',img:null}
      ],
      dragTip:'Drag 360°',
      statusDefault:'For Help, click Help Topics on the Help Menu.',
      buy:'Click to buy',
      modalTitle:'Your 100% Stüssy look',
      modalClose:'Keep styling',
      customColor:'Custom color',
      hint:'Interactive detail taken from the untitled - Paint Stüssy Aero lookbook.'
    }:{
      headLabel:'Detalle interactivo · Vestidor Stüssy 360°',
      headSub:'Elige modelo y prendas 100% Stüssy de los 2000 · arrastra para rotar 360° y tiñe con la paleta',
      winTitle:'untitled - Paint',
      menus:['File','Edit','View','Image','Colors','Help'],
      cycle:'Cambiar prenda', auto:'Auto-rotar', random:'Aleatorio', reset:'Reiniciar',
      modelsLabel:'Modelo',
      models:[
        {id:'eyeball',name:'Modelo 1'},
        {id:'varsity',name:'Modelo 2'},
        {id:'hoodie',name:'Modelo 3'},
        {id:'raglan',name:'Modelo 4'}
      ],
      garments:'Prendas Stüssy', paintTarget:'Pintar zona', original:'Original',
      slots:{head:'Cabeza',top:'Arriba',bottom:'Pantalón',shoes:'Zapas',bg:'Fondo'},
      items:[
        {id:'tee-blue',slot:'top',name:'Eyeball Tee',img:'tee-blue.png'},
        {id:'varsity',slot:'top',name:'Varsity',img:'varsity.png'},
        {id:'hoodie-king',slot:'top',name:'King Hoodie',img:'hoodie-king.png'},
        {id:'raglan-red',slot:'top',name:'Star Raglan',img:'raglan-red.png'},
        {id:'tee-green',slot:'top',name:'Arch Tee',img:'tee-green.png'},
        {id:'shirt-yellow',slot:'top',name:'Coach Coat',img:'shirt-yellow.png'},
        {id:'polo',slot:'top',name:'Polo Rayas',img:'polo.png'},
        {id:'jeans-stussy',slot:'bottom',name:'STÜSSY Jeans',img:'jeans-stussy.png'},
        {id:'shorts-black',slot:'bottom',name:'Shorts Script',img:'shorts-black.png'},
        {id:'cargo',slot:'bottom',name:'Baggy Cargo',img:'cargo.png'},
        {id:'shoes-black',slot:'shoes',name:'Skate B/N',img:'shoes-black.png'},
        {id:'shoes-grey',slot:'shoes',name:'Skate Gris',img:'shoes-grey.png'},
        {id:'cap-black',slot:'head',name:'Sport Negra',img:'cap-black.png'},
        {id:'cap-blue',slot:'head',name:'Sport Azul',img:'cap-blue.png'},
        {id:'shades-pink',slot:'head',name:'Gafas Y2K',img:'shades-pink.png'},
        {id:'none',slot:'head',name:'Sin',img:null}
      ],
      dragTip:'Arrastra 360°',
      statusDefault:'For Help, click Help Topics on the Help Menu.',
      buy:'Click to buy',
      modalTitle:'Tu look 100% Stüssy',
      modalClose:'Seguir editando',
      customColor:'Color personalizado',
      hint:'Detalle interactivo sacado de la ventana untitled - Paint de la home Aero.'
    };

    var PALETTE=[
      '#0E0E0E','#55555F','#8C001A','#8B5A2B','#1F6F3D','#0E6B7B','#0B3574','#4B2E83','#6E4E2E','#184A45','#0066CC','#7B2CBF','#B5179E','#0096C7',
      '#FFFFFF','#D9D9D9','#E71414','#FF8800','#FFDE2E','#38CF50','#74F0FA','#0B66E4','#DD00A9','#FF70A6','#8CE99A','#A5D8FF','#FFD6A5','#2B3A67'
    ];

    var defaults={
      model:'eyeball', head:'cap-black', top:'tee-blue', bottom:'shorts-black', shoes:'shoes-grey',
      colors:{head:'original', top:'original', bottom:'original', shoes:'original', bg:'#74F0FA'}
    };
    var cfg={
      model:defaults.model, head:defaults.head, top:defaults.top, bottom:defaults.bottom, shoes:defaults.shoes,
      colors:{head:'original',top:'original',bottom:'original',shoes:'original',bg:defaults.colors.bg}
    };
    var activeSlot='top', yaw=0, vel=0, autoSpin=false, dragging=false, dragMoved=false, lastX=0, downX=0, downY=0;

    function itemThumb(it){
      if(!it.img)return '<svg class="paint-none-ico" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="8" fill="none" stroke="#0E2846" stroke-width="1.6"/><path d="M10.5 21.5 21.5 10.5" stroke="#0E2846" stroke-width="1.6"/></svg>';
      return '<img class="paint-thumb" src="'+BASE+'img/aero-paint/stussy/'+it.img+'" alt="" loading="lazy"/>';
    }

    host.innerHTML=''
      +'<div class="aero-paint-head"><b>'+L.headLabel+'</b><span>'+L.headSub+'</span></div>'
      +'<figure class="aero-paint-win">'
        +'<div class="aero-bar">'
          +'<div class="aero-title"><span class="paint-ico" aria-hidden="true"></span>'+L.winTitle+'</div>'
          +'<div class="aero-win-btns" aria-hidden="true"><span>_</span><span>□</span><span>×</span></div>'
        +'</div>'
        +'<div class="paint-menubar">'
          +'<div class="paint-menus" aria-hidden="true">'+L.menus.map(function(m){return '<button type="button" tabindex="-1">'+m+'</button>'}).join('')+'</div>'
          +'<div class="paint-quick">'
            +'<div class="paint-models" role="group" aria-label="'+L.modelsLabel+'">'+L.models.map(function(m){
              return '<button type="button" class="paint-mbtn" data-p-model="'+m.id+'" aria-pressed="'+(m.id===cfg.model?'true':'false')+'">'+m.name+'</button>';
            }).join('')+'</div>'
            +'<div class="paint-actions">'
            +'<button type="button" class="paint-qbtn" data-p-cycle>'+L.cycle+'</button>'
            +'<button type="button" class="paint-qbtn" data-p-auto aria-pressed="false">'+L.auto+'</button>'
            +'<button type="button" class="paint-qbtn" data-p-rand>'+L.random+'</button>'
            +'<button type="button" class="paint-qbtn" data-p-reset>'+L.reset+'</button>'
            +'</div>'
          +'</div>'
        +'</div>'
        +'<div class="paint-body">'
          +'<aside class="paint-toolbox" aria-label="'+L.garments+'">'
            +'<p class="paint-sec-label">'+L.garments+'</p>'
            +'<div class="paint-items">'+L.items.map(function(it){
              return '<button type="button" class="paint-item" data-item="'+it.id+'" data-slot="'+it.slot+'">'+itemThumb(it)+'<span>'+it.name+'</span></button>';
            }).join('')+'</div>'
            +'<p class="paint-sec-label">'+L.paintTarget+'</p>'
            +'<div class="paint-slots">'+['head','top','bottom','shoes','bg'].map(function(s){
              var col=cfg.colors[s]==='original'?'linear-gradient(135deg,#fff 45%,#94B8D4 45%)':cfg.colors[s];
              return '<button type="button" class="paint-slot-btn" data-slot-btn="'+s+'" aria-pressed="'+(s===activeSlot?'true':'false')+'"><span>'+L.slots[s]+'</span><i style="background:'+col+'"></i></button>';
            }).join('')+'</div>'
          +'</aside>'
          +'<div class="paint-canvas-wrap">'
            +'<canvas class="paint-canvas" width="680" height="540" tabindex="0" aria-label="'+(EN?'Photorealistic 360 degree rotatable 2000s Stussy model inside Paint. Drag left or right to rotate and click garments to dress up.':'Modelo fotorrealista Stüssy de los 2000 rotable 360° dentro de Paint. Arrastra a izquierda o derecha para rotar y elige prendas para vestirlo.')+'"></canvas>'
            +'<div class="paint-rot-bar">'
              +'<div class="paint-rot-pill"><button type="button" data-p-left aria-label="'+(EN?'Rotate left':'Girar a la izquierda')+'">◀</button><span data-p-deg>0°</span><button type="button" data-p-right aria-label="'+(EN?'Rotate right':'Girar a la derecha')+'">▶</button></div>'
              +'<span class="paint-drag-tip">↔ '+L.dragTip+'</span>'
            +'</div>'
            +'<div class="paint-look-modal" data-p-modal hidden>'
              +'<div class="paint-look-card"><h3>'+L.modalTitle+'</h3><ul class="paint-look-list" data-p-list></ul><button type="button" class="aero-btn swap" data-p-close>'+L.modalClose+'</button></div>'
            +'</div>'
          +'</div>'
        +'</div>'
        +'<div class="paint-palette-bar">'
          +'<div class="paint-active-well" title="'+L.paintTarget+'"><span class="paint-well-bg" data-well-bg></span><span class="paint-well-fg" data-well-fg></span></div>'
          +'<button type="button" class="paint-orig-btn" data-p-orig aria-pressed="true">'+L.original+'</button>'
          +'<div class="paint-swatches" role="group" aria-label="Colors">'+PALETTE.map(function(hex){
            return '<button type="button" class="paint-swatch" data-color="'+hex+'" style="background:'+hex+'" aria-label="'+hex+'" aria-pressed="false"></button>';
          }).join('')+'</div>'
          +'<label class="paint-custom-color" title="'+L.customColor+'"><span>+</span><input type="color" data-p-custom value="#0B66E4" aria-label="'+L.customColor+'"></label>'
        +'</div>'
        +'<div class="paint-status">'
          +'<span data-p-status>'+L.statusDefault+'</span>'
          +'<button type="button" class="paint-buy" data-p-buy>'+L.buy+'</button>'
        +'</div>'
      +'</figure>'
      +'<p class="hint">'+L.hint+'</p>';

    var canvas=host.querySelector('.paint-canvas'), ctx=canvas.getContext('2d');
    var degEl=host.querySelector('[data-p-deg]'), statusEl=host.querySelector('[data-p-status]');
    var wellFg=host.querySelector('[data-well-fg]'), wellBg=host.querySelector('[data-well-bg]');
    var customInput=host.querySelector('[data-p-custom]'), origBtn=host.querySelector('[data-p-orig]');
    var autoBtn=host.querySelector('[data-p-auto]'), modal=host.querySelector('[data-p-modal]'), lookList=host.querySelector('[data-p-list]');
    var CW=680, CH=540, CELL_W=320, CELL_H=720;

    function setupHiDPI(){
      var dpr=Math.min(2,window.devicePixelRatio||1);
      canvas.width=CW*dpr; canvas.height=CH*dpr;
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    setupHiDPI();

    function hexRgb(hex){
      var h=(hex||'#74F0FA').replace('#','');
      if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
      var n=parseInt(h,16);if(isNaN(n))return [116,240,250];
      return [(n>>16)&255,(n>>8)&255,n&255];
    }
    function shade(hex,pct){
      var c=hexRgb(hex);
      var f=function(v){return Math.max(0,Math.min(255,Math.round(v+255*pct)))};
      return 'rgb('+f(c[0])+','+f(c[1])+','+f(c[2])+')';
    }

    /* Carga asíncrona de los 7 sprites fotorrealistas 100% Stüssy + accesorios reales de Figma */
    var imgs={}, headBoxes={}, rawReady=false;
    var spriteKeys=['eyeball','varsity','hoodie','raglan','greentee','yellowcoat','polo'];
    var sources={
      eyeball:BASE+'img/aero-paint/stussy-eyeball.webp',
      varsity:BASE+'img/aero-paint/stussy-varsity.webp',
      hoodie:BASE+'img/aero-paint/stussy-hoodie.webp',
      raglan:BASE+'img/aero-paint/stussy-raglan.webp',
      greentee:BASE+'img/aero-paint/stussy-greentee.webp',
      yellowcoat:BASE+'img/aero-paint/stussy-yellowcoat.webp',
      polo:BASE+'img/aero-paint/model-polo.webp',
      sitting:BASE+'img/aero-paint/sitting.webp',
      'cap-black':BASE+'img/aero-paint/stussy/cap-black.png',
      'cap-blue':BASE+'img/aero-paint/stussy/cap-blue.png',
      'shades-pink':BASE+'img/aero-paint/stussy/shades-pink.png'
    };

    var TOP_OWNER={
      'tee-blue':'eyeball',
      'varsity':'varsity',
      'hoodie-king':'hoodie',
      'raglan-red':'raglan',
      'tee-green':'greentee',
      'shirt-yellow':'yellowcoat',
      'polo':'polo'
    };
    var BOT_OWNER={
      'jeans-stussy':'varsity',
      'shorts-black':'eyeball',
      'cargo':'raglan'
    };
    var SHOE_OWNER={
      'shoes-black':'varsity',
      'shoes-grey':'eyeball'
    };

    var dressedCanvas=document.createElement('canvas');
    dressedCanvas.width=CELL_W*4; dressedCanvas.height=CELL_H;
    var dressedCtx=dressedCanvas.getContext('2d',{willReadFrequently:true});

    var scratchCanvas=document.createElement('canvas');
    scratchCanvas.width=CELL_W; scratchCanvas.height=CELL_H;
    var scratchCtx=scratchCanvas.getContext('2d',{willReadFrequently:true});

    var srcHolders={};
    function analyzeModel(key,img){
      var c=document.createElement('canvas');c.width=CELL_W*4;c.height=CELL_H;
      var g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);
      srcHolders[key]=c;
      var boxes=[];
      for(var f=0;f<4;f++){
        var d=g.getImageData(f*CELL_W,0,CELL_W,150).data;
        var minY=150,minX=CELL_W,maxX=0;
        for(var y=0;y<140;y++){
          var rowMin=CELL_W,rowMax=0,cnt=0;
          for(var x=0;x<CELL_W;x++){
            if(d[(y*CELL_W+x)*4+3]>40){if(x<rowMin)rowMin=x;if(x>rowMax)rowMax=x;cnt++}
          }
          if(cnt>18){
            if(y<minY)minY=y;
            if(y>=minY+12&&y<=minY+68){
              if(rowMin<minX)minX=rowMin;
              if(rowMax>maxX)maxX=rowMax;
            }
          }
        }
        if(maxX<=minX){minX=122;maxX=198}
        boxes.push({top:minY,cx:Math.round((minX+maxX)/2),w:Math.max(58,Math.min(82,maxX-minX))});
      }
      headBoxes[key]=boxes;
    }

    function isSkinPixel(r,g,b){
      var mx=Math.max(r,g,b),mn=Math.min(r,g,b);
      if(mx-mn<14)return false;
      return r>68&&r>g+6&&r>b+14&&g>=b-4&&(r-b)>18;
    }

    function dyeImageData(data,yMin,yMax,hex,opts){
      opts=opts||{};
      var rgb=hexRgb(hex);
      var tr=rgb[0]/255, tg=rgb[1]/255, tb=rgb[2]/255;
      var targetLum=0.299*tr+0.587*tg+0.114*tb;
      var isShoes=!!opts.shoes;
      for(var y=yMin;y<yMax;y++){
        for(var x=0;x<CELL_W;x++){
          var i=(y*CELL_W+x)*4, a=data[i+3];
          if(a<20)continue;
          var r=data[i],g=data[i+1],b=data[i+2];
          if(opts.protectSkin&&isSkinPixel(r,g,b))continue;
          var L=(0.299*r+0.587*g+0.114*b)/255;
          var chr=(Math.max(r,g,b)-Math.min(r,g,b))/255;
          /* Respetar suelas claras en zapatillas y conservar estampados oscuros/claros nítidos */
          if(isShoes&&y>CELL_H-34&&L>0.72&&chr<0.14)continue;
          var mod;
          if(L<0.24&&targetLum>0.22){
            mod=0.22+L*2.2;
          }else if(L>0.82&&targetLum<0.55){
            mod=0.52+L*0.48;
          }else{
            mod=0.22+L*0.92;
          }
          var nr=Math.min(255,Math.round(tr*mod*255));
          var ng=Math.min(255,Math.round(tg*mod*255));
          var nb=Math.min(255,Math.round(tb*mod*255));
          data[i]=Math.round(r*0.14+nr*0.86);
          data[i+1]=Math.round(g*0.14+ng*0.86);
          data[i+2]=Math.round(b*0.14+nb*0.86);
        }
      }
    }

    /* capas recortadas por segmentación: cada prenda es una pieza limpia y se apila sin parches por filas */
    var capaImg={}, capaTint={};
    function capaUrl(kind,id,m){return BASE+'img/aero-paint/capas/'+kind+'-'+(id?id+'-':'')+m+'.webp'}
    function pideCapa(url){
      if(capaImg[url])return capaImg[url].ok;
      var im=new Image();capaImg[url]=im;
      im.onload=function(){im.ok=true;if(rawReady){rebuildSheet();drawCharacter();poke()}};
      im.src=url;return false;
    }
    function tinte(url,hex,shoes){
      var key=url+'|'+hex,im=capaImg[url];
      if(capaTint[key])return capaTint[key];
      var c=document.createElement('canvas');c.width=im.width;c.height=im.height;
      var g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);
      var d=g.getImageData(0,0,c.width,c.height),p=d.data,n=p.length/4,i,hist=new Uint32Array(256),tot=0;
      for(i=0;i<n;i++){if(p[i*4+3]>200){hist[Math.round(.299*p[i*4]+.587*p[i*4+1]+.114*p[i*4+2])]++;tot++}}
      var acc=0,med=128;for(i=0;i<256;i++){acc+=hist[i];if(acc>=tot/2){med=i;break}}
      med/=255;var t=hexRgb(hex),gain=med<.28?2.4:med<.45?1.5:1.15;
      for(i=0;i<n;i++){
        var k=i*4;if(p[k+3]<8)continue;
        var r=p[k],gg=p[k+1],b=p[k+2],L=(.299*r+.587*gg+.114*b)/255,dl=L-med;
        var nr=t[0]+dl*gain*255,ng=t[1]+dl*gain*255,nb=t[2]+dl*gain*255;
        var keep=Math.max(0,Math.min(1,(Math.abs(dl)-.3)*3))*.75;
        if(shoes&&L>.8&&Math.max(r,gg,b)-Math.min(r,gg,b)<28)keep=.92;
        p[k]=Math.max(0,Math.min(255,nr+(r-nr)*keep));
        p[k+1]=Math.max(0,Math.min(255,ng+(gg-ng)*keep));
        p[k+2]=Math.max(0,Math.min(255,nb+(b-nb)*keep));
      }
      g.putImageData(d,0,0);return capaTint[key]=c;
    }
    function layerSheets(){
      var m=cfg.model,need=[
        {u:capaUrl('piernas',cfg.bottom,m)},
        {u:capaUrl('zapas',cfg.shoes,m),c:cfg.colors.shoes,s:1},
        {u:capaUrl('abajo',cfg.bottom,m),c:cfg.colors.bottom},
        {u:capaUrl('brazos',cfg.top,m)},
        {u:capaUrl('arriba',cfg.top,m),c:cfg.colors.top},
        {u:capaUrl('cabeza',null,m)}
      ],ok=true;
      need.forEach(function(x){if(!pideCapa(x.u))ok=false});
      if(!ok)return null;
      return need.map(function(x){return x.c&&x.c!=='original'?tinte(x.u,x.c,x.s):capaImg[x.u]});
    }
    function rebuildSheet(){
      if(!rawReady)return;
      dressedCtx.clearRect(0,0,dressedCanvas.width,dressedCanvas.height);

      var mKey=cfg.model;

      var sheets=layerSheets();
      if(!sheets)return;
      for(var f=0;f<4;f++){
        var sx=f*CELL_W;
        scratchCtx.clearRect(0,0,CELL_W,CELL_H);
        sheets.forEach(function(sh){scratchCtx.drawImage(sh,sx,0,CELL_W,CELL_H,0,0,CELL_W,CELL_H)});

        /* 6. Gorras Stüssy Sport y Gafas Y2K reales de Figma sobre la cabeza */
        if(cfg.head!=='none'&&headBoxes[mKey]){
          var hb=headBoxes[mKey][f];
          var accImg=imgs[cfg.head];
          if(accImg){
            var accC=document.createElement('canvas');
            accC.width=accImg.width;accC.height=accImg.height;
            var ag=accC.getContext('2d',{willReadFrequently:true});ag.drawImage(accImg,0,0);
            if(cfg.colors.head!=='original'){
              var ad=ag.getImageData(0,0,accC.width,accC.height);
              var hc=hexRgb(cfg.colors.head);
              for(var p=0;p<ad.data.length;p+=4){
                if(ad.data[p+3]<25)continue;
                var rr=ad.data[p],gg=ad.data[p+1],bb=ad.data[p+2];
                var l=(0.299*rr+0.587*gg+0.114*bb)/255;
                /* Respetar bordado blanco "stüssy Sport" en gorra negra/azul */
                if((cfg.head==='cap-black'||cfg.head==='cap-blue')&&l>0.82&&Math.max(rr,gg,bb)-Math.min(rr,gg,bb)<22)continue;
                var m=(l<0.24)?0.22+l*2.2:0.25+l*0.85;
                ad.data[p]=Math.min(255,Math.round(hc[0]*m));
                ad.data[p+1]=Math.min(255,Math.round(hc[1]*m));
                ad.data[p+2]=Math.min(255,Math.round(hc[2]*m));
              }
              ag.putImageData(ad,0,0);
            }
            scratchCtx.save();
            if(cfg.head==='cap-black'||cfg.head==='cap-blue'){
              var cw=hb.w*(cfg.head==='cap-blue'?1.18:1.12), ch=cw*(accImg.height/accImg.width);
              var dx=hb.cx, dy=hb.top+ch*(cfg.head==='cap-blue'?0.28:0.32);
              scratchCtx.translate(dx,dy);
              if(f===1)scratchCtx.scale(-0.92,1);
              else if(f===3)scratchCtx.scale(0.92,1);
              else if(f===2){scratchCtx.scale(0.98,0.88);scratchCtx.filter='brightness(0.84)'}
              scratchCtx.drawImage(accC,-cw/2,-ch/2,cw,ch);
            }else if(cfg.head==='shades-pink'&&f!==2){
              var sw=hb.w*0.82*(f===0?1:0.74), sh=sw*(accImg.height/accImg.width);
              var ox=f===1?hb.w*0.18:f===3?-hb.w*0.18:0;
              scratchCtx.translate(hb.cx+ox,hb.top+hb.w*0.50);
              scratchCtx.drawImage(accC,-sw/2,-sh/2,sw,sh);
            }
            scratchCtx.restore();
          }
        }

        dressedCtx.drawImage(scratchCanvas,sx,0);
      }
    }

    /* quita los restos claros que deja un recorte en el borde: miran a un píxel transparente y son casi blancos */
    function limpiaBordes(c2,w,h,pasos){
      var d;try{d=c2.getImageData(0,0,w,h)}catch(e){return}
      var p=d.data,i,k,x,y,n,a;
      for(k=0;k<pasos;k++){
        var kill=[];
        for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){
          i=(y*w+x)*4;a=p[i+3];if(a===0)continue;
          if(p[i]*.3+p[i+1]*.59+p[i+2]*.11<200)continue;
          n=i-4;if(p[n+3]<45){kill.push(i);continue}
          n=i+4;if(p[n+3]<45){kill.push(i);continue}
          n=i-w*4;if(p[n+3]<45){kill.push(i);continue}
          n=i+w*4;if(p[n+3]<45)kill.push(i);
        }
        for(n=0;n<kill.length;n++)p[kill[n]+3]=0;
      }
      c2.putImageData(d,0,0);
    }
    var sentadoC=null;
    function sentado(){
      if(!imgs.sitting)return null;
      if(sentadoC)return sentadoC;
      var c=document.createElement('canvas');c.width=imgs.sitting.width;c.height=imgs.sitting.height;
      var cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(imgs.sitting,0,0);
      limpiaBordes(cx,c.width,c.height,2);
      cx.globalCompositeOperation='source-atop';cx.fillStyle='rgba(120,226,255,.16)';cx.fillRect(0,0,c.width,c.height);
      return sentadoC=c;
    }

    var loadedCount=0, totalToLoad=Object.keys(sources).length;
    Object.keys(sources).forEach(function(key){
      var im=new Image();
      im.onload=function(){
        imgs[key]=im;
        if(spriteKeys.indexOf(key)!==-1)analyzeModel(key,im);
        loadedCount++;
        if(loadedCount===totalToLoad){
          rawReady=true;
          rebuildSheet();
          drawCharacter();
        }
      };
      im.src=sources[key];
    });

    function syncUI(){
      host.querySelectorAll('.paint-mbtn').forEach(function(b){
        b.setAttribute('aria-pressed',b.getAttribute('data-p-model')===cfg.model?'true':'false');
      });
      host.querySelectorAll('.paint-item').forEach(function(b){
        var sl=b.getAttribute('data-slot'), id=b.getAttribute('data-item');
        b.classList.toggle('on',cfg[sl]===id);
      });
      host.querySelectorAll('.paint-slot-btn').forEach(function(b){
        var s=b.getAttribute('data-slot-btn'), c=cfg.colors[s];
        b.setAttribute('aria-pressed',s===activeSlot?'true':'false');
        b.querySelector('i').style.background=(c==='original')?'linear-gradient(135deg,#fff 45%,#94B8D4 45%)':c;
      });
      var curCol=cfg.colors[activeSlot];
      wellFg.style.background=(curCol==='original')?'linear-gradient(135deg,#fff 45%,#94B8D4 45%)':curCol;
      wellBg.style.background=cfg.colors.bg;
      origBtn.setAttribute('aria-pressed',curCol==='original'?'true':'false');
      origBtn.disabled=(activeSlot==='bg');
      customInput.value=/^#[0-9a-fA-F]{6}$/.test(curCol)?curCol:'#0B66E4';
      host.querySelectorAll('.paint-swatch').forEach(function(sw){
        sw.setAttribute('aria-pressed',curCol!=='original'&&sw.getAttribute('data-color').toLowerCase()===curCol.toLowerCase()?'true':'false');
      });
      var d=Math.round(((yaw*180/Math.PI)%360+360)%360);
      degEl.textContent=d+'°';
    }

    function sombraSuelo(x,y,rx,ry,op){
      ctx.save();ctx.translate(x,y);ctx.scale(1,ry/rx);
      var g=ctx.createRadialGradient(0,0,0,0,0,rx);
      g.addColorStop(0,'rgba(0,40,80,'+op+')');g.addColorStop(.55,'rgba(0,50,95,'+(op*.5)+')');g.addColorStop(1,'rgba(0,60,110,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,rx,0,Math.PI*2);ctx.fill();
      ctx.restore();
    }

    function drawCharacter(){
      var bgGrad=ctx.createRadialGradient(CW*0.40,CH*0.36,24,CW*0.48,CH*0.50,CW*0.76);
      bgGrad.addColorStop(0,shade(cfg.colors.bg,0.44));
      bgGrad.addColorStop(0.55,cfg.colors.bg);
      bgGrad.addColorStop(1,shade(cfg.colors.bg,-0.22));
      ctx.fillStyle=bgGrad;
      ctx.fillRect(0,0,CW,CH);

      ctx.save();
      var sheen=ctx.createLinearGradient(0,0,0,CH*0.42);
      sheen.addColorStop(0,'rgba(255,255,255,.45)');
      sheen.addColorStop(1,'rgba(255,255,255,0)');
      ctx.fillStyle=sheen; ctx.fillRect(0,0,CW,CH*0.42);
      ctx.restore();

      var sit=sentado();
      if(sit){
        var sw=390, sh=sw*(sit.height/sit.width), sy=CH-sh-34;
        sombraSuelo(24+sw*.5,sy+sh-6,sw*.46,13,.26);
        ctx.save();
        ctx.globalAlpha=0.94;
        if('filter' in ctx)ctx.filter='blur(.7px)';
        ctx.drawImage(sit,24,sy,sw,sh);
        ctx.restore();
      }

      var standX=478, standH=492, standW=standH*(CELL_W/CELL_H), standY=28;
      sombraSuelo(standX,standY+standH-8,84,15,.34);

      if(!rawReady)return;

      var norm=((yaw%(Math.PI*2))+Math.PI*2)%(Math.PI*2);
      var pos=(norm/(Math.PI*2))*4;
      var f0=Math.floor(pos)%4;
      var f1=(f0+1)%4;
      var t=pos-Math.floor(pos);
      var easeT=Math.min(1,Math.max(0,(t-.38)/.24)); easeT=easeT*easeT*(3-2*easeT);
      var squash=1-0.2*Math.sin(t*Math.PI);

      ctx.save();
      ctx.translate(standX,standY+standH/2);
      ctx.scale(squash,1);
      if(easeT<0.995){
        ctx.globalAlpha=1-easeT;
        ctx.drawImage(dressedCanvas,f0*CELL_W,0,CELL_W,CELL_H,-standW/2,-standH/2,standW,standH);
      }
      if(easeT>0.005){
        ctx.globalAlpha=easeT;
        ctx.drawImage(dressedCanvas,f1*CELL_W,0,CELL_W,CELL_H,-standW/2,-standH/2,standW,standH);
      }
      ctx.restore();
    }

    var raf=0;
    function frame(){
      if(autoSpin&&!dragging)yaw+=0.014;
      else if(!dragging&&Math.abs(vel)>0.0005){yaw+=vel;vel*=0.91}
      else vel=0;
      drawCharacter();
      var d=Math.round(((yaw*180/Math.PI)%360+360)%360);
      degEl.textContent=d+'°';
      if(autoSpin||dragging||Math.abs(vel)>0.0005)raf=requestAnimationFrame(frame);
      else raf=0;
    }
    function poke(){if(!raf)raf=requestAnimationFrame(frame)}
    function setStatus(msg){statusEl.textContent=msg}

    host.querySelectorAll('[data-p-model]').forEach(function(btn){
      btn.addEventListener('click',function(){
        cfg.model=btn.getAttribute('data-p-model');
        setStatus(L.modelsLabel+': '+btn.textContent);
        rebuildSheet(); syncUI(); poke();
      });
    });

    host.querySelector('[data-p-cycle]').addEventListener('click',function(){
      var sl=(activeSlot==='bg')?'top':activeSlot;
      var list=L.items.filter(function(it){return it.slot===sl});
      if(!list.length)return;
      var idx=list.findIndex(function(it){return it.id===cfg[sl]});
      var next=list[(idx+1)%list.length];
      cfg[sl]=next.id;
      setStatus(L.slots[sl]+': '+next.name);
      rebuildSheet(); syncUI(); poke();
    });

    host.querySelectorAll('.paint-item').forEach(function(btn){
      btn.addEventListener('click',function(){
        var sl=btn.getAttribute('data-slot'), id=btn.getAttribute('data-item');
        cfg[sl]=id;
        activeSlot=sl;
        setStatus(L.slots[sl]+': '+btn.textContent);
        rebuildSheet(); syncUI(); poke();
      });
    });

    host.querySelectorAll('.paint-slot-btn').forEach(function(btn){
      btn.addEventListener('click',function(){
        activeSlot=btn.getAttribute('data-slot-btn');
        setStatus(L.paintTarget+': '+L.slots[activeSlot]);
        syncUI();
      });
    });

    function applyColor(hex){
      cfg.colors[activeSlot]=hex;
      setStatus(L.slots[activeSlot]+' → '+(hex==='original'?L.original:hex));
      rebuildSheet(); syncUI(); poke();
    }

    origBtn.addEventListener('click',function(){if(activeSlot!=='bg')applyColor('original')});
    host.querySelectorAll('.paint-swatch').forEach(function(sw){
      sw.addEventListener('click',function(){applyColor(sw.getAttribute('data-color'))});
    });
    customInput.addEventListener('input',function(){applyColor(customInput.value)});

    canvas.addEventListener('pointerdown',function(e){
      if(e.button!==0&&e.pointerType==='mouse')return;
      dragging=true; dragMoved=false; lastX=e.clientX; downX=e.clientX; downY=e.clientY; vel=0;
      if(canvas.setPointerCapture)try{canvas.setPointerCapture(e.pointerId)}catch(_e){}
      poke();
    });
    canvas.addEventListener('pointermove',function(e){
      if(!dragging)return;
      var dx=e.clientX-lastX;
      if(Math.hypot(e.clientX-downX,e.clientY-downY)>5)dragMoved=true;
      yaw+=dx*0.012;
      vel=dx*0.010;
      lastX=e.clientX;
      poke();
    });
    function endDrag(e){
      if(!dragging)return;
      dragging=false;
      if(!dragMoved&&e&&typeof e.clientY==='number'){
        var rect=canvas.getBoundingClientRect();
        var cy=(e.clientY-rect.top)*(CH/rect.height), cx=(e.clientX-rect.left)*(CW/rect.width);
        if(cx<330)activeSlot='bg';
        else if(cy<125)activeSlot='head';
        else if(cy<300)activeSlot='top';
        else if(cy<460)activeSlot='bottom';
        else activeSlot='shoes';
        setStatus(L.paintTarget+': '+L.slots[activeSlot]);
        syncUI();
      }
      poke();
    }
    canvas.addEventListener('pointerup',endDrag);
    canvas.addEventListener('pointercancel',function(){dragging=false});
    canvas.addEventListener('keydown',function(e){
      if(e.key==='ArrowLeft'){e.preventDefault();yaw-=Math.PI/4;poke()}
      else if(e.key==='ArrowRight'){e.preventDefault();yaw+=Math.PI/4;poke()}
    });

    host.querySelector('[data-p-left]').addEventListener('click',function(){yaw-=Math.PI/4;poke()});
    host.querySelector('[data-p-right]').addEventListener('click',function(){yaw+=Math.PI/4;poke()});
    autoBtn.addEventListener('click',function(){
      if(reduce)return;
      autoSpin=!autoSpin;
      autoBtn.setAttribute('aria-pressed',autoSpin?'true':'false');
      poke();
    });
    host.querySelector('[data-p-rand]').addEventListener('click',function(){
      var pick=function(arr){return arr[Math.floor(Math.random()*arr.length)]};
      cfg.model=pick(['eyeball','varsity','hoodie','raglan']);
      cfg.head=pick(['cap-black','cap-blue','shades-pink','none']);
      cfg.top=pick(['tee-blue','varsity','hoodie-king','raglan-red','tee-green','shirt-yellow','polo']);
      cfg.bottom=pick(['jeans-stussy','shorts-black','cargo']);
      cfg.shoes=pick(['shoes-black','shoes-grey']);
      cfg.colors.head=pick(['original',pick(PALETTE)]);
      cfg.colors.top='original';
      cfg.colors.bottom='original';
      cfg.colors.shoes=pick(['original',pick(PALETTE)]);
      cfg.colors.bg=pick(['#74F0FA','#A5D8FF','#8CE99A','#FFD6A5','#FFFFFF']);
      setStatus(L.random+' ✓');
      rebuildSheet(); syncUI(); poke();
    });
    host.querySelector('[data-p-reset]').addEventListener('click',function(){
      cfg.model=defaults.model; cfg.head=defaults.head; cfg.top=defaults.top; cfg.bottom=defaults.bottom; cfg.shoes=defaults.shoes;
      Object.keys(defaults.colors).forEach(function(k){cfg.colors[k]=defaults.colors[k]});
      yaw=0; vel=0; autoSpin=false; autoBtn.setAttribute('aria-pressed','false');
      activeSlot='top'; setStatus(L.statusDefault);
      rebuildSheet(); syncUI(); poke();
    });

    host.querySelector('[data-p-buy]').addEventListener('click',function(){
      var itemName=function(id){var found=L.items.filter(function(x){return x.id===id})[0];return found?found.name:id};
      var modelName=(L.models.filter(function(m){return m.id===cfg.model})[0]||L.models[0]).name;
      var chip=function(c){return c==='original'?'linear-gradient(135deg,#fff 45%,#94B8D4 45%)':c};
      var lbl=function(c){return c==='original'?L.original:c};
      lookList.innerHTML=''
        +'<li><span>'+L.modelsLabel+'</span><span>'+modelName+'</span></li>'
        +'<li><span>'+L.slots.head+' · '+itemName(cfg.head)+'</span><span><i style="background:'+chip(cfg.colors.head)+'"></i>'+lbl(cfg.colors.head)+'</span></li>'
        +'<li><span>'+L.slots.top+' · '+itemName(cfg.top)+'</span><span><i style="background:'+chip(cfg.colors.top)+'"></i>'+lbl(cfg.colors.top)+'</span></li>'
        +'<li><span>'+L.slots.bottom+' · '+itemName(cfg.bottom)+'</span><span><i style="background:'+chip(cfg.colors.bottom)+'"></i>'+lbl(cfg.colors.bottom)+'</span></li>'
        +'<li><span>'+L.slots.shoes+' · '+itemName(cfg.shoes)+'</span><span><i style="background:'+chip(cfg.colors.shoes)+'"></i>'+lbl(cfg.colors.shoes)+'</span></li>'
        +'<li><span>'+L.slots.bg+'</span><span><i style="background:'+cfg.colors.bg+'"></i>'+cfg.colors.bg+'</span></li>';
      modal.hidden=false;
    });
    host.querySelector('[data-p-close]').addEventListener('click',function(){modal.hidden=true});

    syncUI(); drawCharacter();
  });

  [].forEach.call(document.querySelectorAll('.tira'),function(t,i){t.style.setProperty('--i',i)});

  /* ---------- 10h. las burbujas caen dentro del juego al bajar ---------- */
  [].forEach.call(document.querySelectorAll('[data-bubble-game]'),function(host){
    var src=host.querySelector('.aero-sources');if(!src||reduce)return;
    var bs=[].slice.call(src.querySelectorAll('img'));
    function paso(){
      if(!host.offsetParent)return;
      var screen=host.querySelector('.aero-canvas')||host.querySelector('.pc-screen');if(!screen)return;
      var vh=innerHeight,hr=host.getBoundingClientRect(),sr=screen.getBoundingClientRect();
      var p=Math.min(1,Math.max(0,(vh*0.92-hr.top)/(vh*0.85)));
      bs.forEach(function(im,i){
        var q=Math.min(1,Math.max(0,p*1.35-i*0.09));
        var e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;
        var r=im.getBoundingClientRect(),cx=r.left+r.width/2-parseFloat(im.dataset.tx||0),cy=r.top+r.height/2-parseFloat(im.dataset.ty||0);
        var tx=(sr.left+sr.width*(.25+.17*i))-cx,ty=(sr.top+sr.height*.28)-cy;
        var x=tx*e,y=ty*e;im.dataset.tx=x;im.dataset.ty=y;
        im.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) scale('+(1-.62*e).toFixed(3)+') rotate('+(Math.sin(q*6+i)*8*(1-e)).toFixed(1)+'deg)';
        im.style.opacity=(q>.85?1-(q-.85)/.15:1).toFixed(2);
      });
    }
    var tick=false;
    window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;paso()})}},{passive:true});
    window.addEventListener('resize',paso);window.addEventListener('hashchange',function(){setTimeout(paso,80)});
    paso();
  });

  /* ---------- 10f. revista hojeable ---------- */
  [].forEach.call(document.querySelectorAll('[data-flip]'),function(f){
    var leaves=[].slice.call(f.querySelectorAll('.leaf')),n=leaves.length,pos=1,names=f.getAttribute('data-names').split('|');
    var wrap=f.closest('.flipwrap'),prev=wrap.querySelector('.flip-prev'),next=wrap.querySelector('.flip-next'),where=wrap.querySelector('.flip-where');
    function pinta(){
      leaves.forEach(function(l,k){var v=k<pos;l.classList.toggle('vuelta',v);l.style.zIndex=v?k+1:n-k});
      f.classList.toggle('cerrada',pos===0);f.classList.toggle('final',pos===n);
      prev.disabled=pos===0;next.disabled=pos===n;
      where.textContent=pos===0?names[0]:pos===n?names[names.length-1]:names[2*pos-1]+' · '+(2*pos)+'–'+(2*pos+1);
    }
    function ir(d){var p=Math.max(0,Math.min(n,pos+d));if(p===pos)return;var l=leaves[d>0?pos:p];l.style.zIndex=n+2;pos=p;setTimeout(pinta,0)}
    prev.addEventListener('click',function(){ir(-1)});next.addEventListener('click',function(){ir(1)});
    leaves.forEach(function(l,k){l.addEventListener('click',function(){ir(k<pos?-1:1)})});
    f.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();ir(1)}else if(e.key==='ArrowLeft'){e.preventDefault();ir(-1)}});
    pinta();
  });

  /* ---------- 10e. test de pictogramas: datos reales del primer test (19 personas, umbral ISO 9186 66,7 %) ---------- */
  [].forEach.call(document.querySelectorAll('[data-quiz]'),function(q){
    var base=q.getAttribute('data-base');
    var D=[['P01_cabeza','Dolor de cabeza','Headache',74,1],['P02_pecho','Dolor de pecho','Chest pain',26,1],['P03_abdomen','Dolor de abdomen','Abdominal pain',58,1],['P04_fiebre','Fiebre','Fever',89,0],
      ['P05_dificultad-para-respirar','Dificultad para respirar','Shortness of breath',42,1],['P06_mareo','Mareo','Dizziness',79,0],['P07_nauseas-y-vomitos','Náuseas y vómitos','Nausea and vomiting',100,0],['P08_embarazo','Embarazo','Pregnancy',95,0],
      ['P09_medicacion-habitual','Medicación habitual','Regular medication',89,0],['P10_fractura','Fractura','Fracture',100,0],['P11_urgente','Urgente','Urgent',89,0],['P12_necesito-interprete','Necesito intérprete','I need an interpreter',21,1],
      ['P13_espere-aqui','Espere aquí','Please wait here',79,0],['P14_voy-a-examinarle','Voy a examinarle','I am going to examine you',26,1],['P15_analisis-de-sangre','Análisis de sangre','Blood test',47,1],['P16_no-comer-ni-beber','No comer ni beber','No food or drink',89,0]];
    var L=EN?{n:'Pictogram',of:'of',ok:'Right.',ko:'Not quite. It means',p:'In the first test',got:'of people got it',old:'(with the earlier version, which I redesigned after the test)',end:'You got',vs:'The 19 people in the test averaged 69 %.',again:'Try again',next:'Next'}
            :{n:'Pictograma',of:'de',ok:'Correcto.',ko:'No exactamente. Significa',p:'En el primer test lo acertó el',got:'de las personas',old:'(con la versión anterior, que rediseñé después del test)',end:'Has acertado',vs:'Las 19 personas del test acertaron de media el 69 %.',again:'Volver a jugar',next:'Siguiente'};
    var img=q.querySelector('.quiz-pic img'),num=q.querySelector('.quiz-n'),ops=q.querySelector('.quiz-ops'),res=q.querySelector('.quiz-res'),nx=q.querySelector('.quiz-next');
    var orden,i,aciertos;
    function mezcla(a){a=a.slice();for(var k=a.length-1;k>0;k--){var r=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[r];a[r]=t}return a}
    function nombre(d){return EN?d[2]:d[1]}
    function empezar(){orden=mezcla(D);i=0;aciertos=0;ronda()}
    function ronda(){
      var d=orden[i];img.src=base+d[0]+'.svg';img.alt=L.n+' '+(i+1);
      num.textContent=L.n+' '+(i+1)+' '+L.of+' '+orden.length;
      var opciones=mezcla([d].concat(mezcla(D.filter(function(x){return x!==d})).slice(0,3)));
      ops.innerHTML='';res.innerHTML='';nx.hidden=true;
      opciones.forEach(function(o){var b=document.createElement('button');b.type='button';b.textContent=nombre(o);
        b.addEventListener('click',function(){responder(b,o===d,d)});ops.appendChild(b)});
    }
    function responder(b,bien,d){
      [].forEach.call(ops.children,function(x){x.disabled=true;if(x.textContent===nombre(d))x.classList.add('bien')});
      if(bien)aciertos++;else b.classList.add('mal');
      res.innerHTML=(bien?'<b>'+L.ok+'</b> ':'<b>'+L.ko+' '+nombre(d)+'.</b> ')+L.p+' '+d[3]+' % '+L.got+(d[4]?' '+L.old:'')+'.<span class="quiz-bar" aria-hidden="true"><i style="width:'+d[3]+'%"></i></span>';
      nx.hidden=false;nx.firstChild.textContent=(i===orden.length-1?(EN?'See score':'Ver resultado'):L.next)+' ';nx.focus();
    }
    var fin=false;
    nx.addEventListener('click',function(){
      if(fin){fin=false;empezar();return}
      if(i<orden.length-1){i++;ronda();return}
      fin=true;
      var pct=Math.round(aciertos/orden.length*100);
      img.src=base+'P11_urgente.svg';img.alt='';num.textContent='';ops.innerHTML='';
      res.innerHTML='<b>'+L.end+' '+aciertos+' '+L.of+' '+orden.length+' ('+pct+' %).</b> '+L.vs;
      nx.firstChild.textContent=L.again+' ';
    });
    empezar();
  });

  /* ---------- 10d. lengüetas del cartel: validación, copia de email y aviso temporal ---------- */
  var emailCheckInput=document.createElement('input');
  emailCheckInput.type='email';
  emailCheckInput.required=true;
  function validarEmail(valor){
    if(typeof valor!=='string')return false;
    var limpio=valor.trim();
    if(!limpio||limpio.length>254)return false;
    emailCheckInput.value=limpio;
    return emailCheckInput.checkValidity()&&/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(limpio);
  }
  var cartelFadeTimer=0, cartelClearTimer=0;
  function mostrarEstadoCartel(cartel,mensaje,esError){
    var ok=cartel&&cartel.querySelector('.cartel-ok');
    if(!ok)return;
    clearTimeout(cartelFadeTimer);
    clearTimeout(cartelClearTimer);
    ok.textContent=mensaje;
    ok.classList.remove('is-error','is-ok','is-visible');
    ok.classList.add(esError?'is-error':'is-ok');
    void ok.offsetWidth;
    ok.classList.add('is-visible');
    cartelFadeTimer=setTimeout(function(){
      ok.classList.remove('is-visible');
      cartelClearTimer=setTimeout(function(){
        if(!ok.classList.contains('is-visible')){
          ok.textContent='';
          ok.classList.remove('is-error','is-ok');
        }
      },380);
    },3000);
  }
  /* primero la copia clásica (funciona en casi todos los navegadores dentro del clic) y, si no se puede, el portapapeles moderno */
  function copiarTexto(texto,foco,bien,mal){
    var hecho=false;
    try{
      var aux=document.createElement('textarea');
      aux.value=texto;aux.setAttribute('readonly','');
      aux.style.cssText='position:fixed;top:0;left:0;opacity:0;pointer-events:none';
      document.body.appendChild(aux);aux.focus({preventScroll:true});aux.select();aux.setSelectionRange(0,texto.length);
      hecho=document.execCommand('copy');
      document.body.removeChild(aux);foco.focus({preventScroll:true});
    }catch(_e){hecho=false}
    if(hecho){bien();return}
    if(navigator.clipboard&&typeof navigator.clipboard.writeText==='function')navigator.clipboard.writeText(texto).then(bien,mal);
    else mal();
  }
  /* lengüeta que se arranca: el trozo cae con su giro y deja el hueco con el borde roto */
  function arrancar(b){
    if(b.classList.contains('arrancada'))return;
    var r=b.getBoundingClientRect();
    if(!reduce&&r.width){
      var c=b.cloneNode(true);c.className='tira tira-cae';c.removeAttribute('style');c.setAttribute('aria-hidden','true');c.tabIndex=-1;
      c.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;margin:0;z-index:70;pointer-events:none';
      document.body.appendChild(c);
      var dx=(Math.random()*2-1)*60, rot=(Math.random()<.5?-1:1)*(25+Math.random()*35);
      var anim=c.animate([
        {transform:'translate(0,0) rotate(0deg)',opacity:1},
        {transform:'translate('+(dx*.3)+'px,-14px) rotate('+(rot*.15)+'deg)',opacity:1,offset:.12},
        {transform:'translate('+dx+'px,'+(innerHeight*.55)+'px) rotate('+rot+'deg)',opacity:1,offset:.85},
        {transform:'translate('+(dx*1.1)+'px,'+(innerHeight*.7)+'px) rotate('+(rot*1.1)+'deg)',opacity:0}
      ],{duration:1300,easing:'cubic-bezier(.35,0,.6,1)'});
      anim.onfinish=function(){c.remove()};
    }
    b.classList.add('arrancada');b.tabIndex=-1;b.setAttribute('aria-hidden','true');
    var todas=b.parentNode.querySelectorAll('.tira'),quedan=b.parentNode.querySelectorAll('.tira:not(.arrancada)').length;
    if(!quedan){setTimeout(function(){[].forEach.call(todas,function(t){t.classList.remove('arrancada');t.classList.add('repone');t.removeAttribute('tabindex');t.removeAttribute('aria-hidden');setTimeout(function(){t.classList.remove('repone')},600)})},2600)}
  }
  [].forEach.call(document.querySelectorAll('.tira'),function(b){
    var errTimer=0;
    b.addEventListener('click',function(){
      var cartel=b.closest('.cartel');
      var mail=(b.getAttribute('data-email')||b.textContent||'').trim();
      function marcarError(msg){
        clearTimeout(errTimer);
        b.classList.remove('tira-error');
        void b.offsetWidth;
        b.classList.add('tira-error');
        b.setAttribute('aria-invalid','true');
        mostrarEstadoCartel(cartel,msg,true);
        errTimer=setTimeout(function(){
          b.classList.remove('tira-error');
          b.removeAttribute('aria-invalid');
        },1400);
      }
      if(!validarEmail(mail)){
        marcarError(b.getAttribute('data-invalid')||(EN?'Could not copy: invalid email address':'No se pudo copiar: email no válido'));
        return;
      }
      function aviso(){
        b.classList.remove('tira-error');
        b.removeAttribute('aria-invalid');
        arrancar(b);
        mostrarEstadoCartel(cartel,(b.getAttribute('data-ok')||(EN?'Email copied':'Email copiado'))+': '+mail,false);
      }
      function fallo(){
        marcarError(b.getAttribute('data-fail')||(EN?'Could not copy email to clipboard':'No se pudo copiar el email al portapapeles'));
      }
      /* si el navegador no deja copiar, la lengüeta se arranca igual y el aviso enseña el email */
      function sinCopia(){
        arrancar(b);
        mostrarEstadoCartel(cartel,(EN?'Write to me: ':'Escríbeme a: ')+mail,false);
      }
      copiarTexto(mail,b,aviso,sinCopia);
    });
  });

  /* ---------- 10e. email de contacto: un clic lo copia y sale el aviso ---------- */
  (function(){
    var m=document.querySelector('.contact .mail'),pista=document.querySelector('.contact .mail-pista');
    if(!m||!pista)return;
    var av=pista.querySelector('.mail-aviso'),txt=m.textContent.trim(),reloj=0;
    pista.hidden=false;
    m.setAttribute('role','button');
    m.setAttribute('aria-label',(EN?'Copy my email: ':'Copiar mi email: ')+txt);
    m.addEventListener('click',function(e){
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      copiarTexto(txt,m,function(){
        clearTimeout(reloj);
        av.textContent='';void av.offsetWidth;av.textContent=EN?'Email copied':'Email copiado';
        pista.classList.add('copiado');
        reloj=setTimeout(function(){pista.classList.remove('copiado');av.textContent=''},2600);
      },function(){location.href=m.href});
    });
    m.addEventListener('keydown',function(e){if(e.key===' '){e.preventDefault();m.click()}});
  })();

  /* ---------- 10c. home de Stüssy en un navegador que se recorre sola ---------- */
  [].forEach.call(document.querySelectorAll('.browser .view'),function(v){
    if(reduce)return;
    var pausa=0,dir=1,activo=false,pos=0;
    function quieto(){pausa=performance.now()+4000}
    ['pointerenter','wheel','touchstart','focus','keydown'].forEach(function(ev){v.addEventListener(ev,quieto,{passive:true})});
    v.addEventListener('pointerleave',function(){pausa=performance.now()+1200});
    if('IntersectionObserver' in window)new IntersectionObserver(function(en){activo=en[0].isIntersecting}).observe(v);
    (function paso(t){
      if(activo&&t>pausa&&v.offsetParent){
        var max=v.scrollHeight-v.clientHeight;
        if(max>0){if(Math.abs(pos-v.scrollTop)>2)pos=v.scrollTop;pos=Math.max(0,Math.min(max,pos+dir*1.2));v.scrollTop=pos;if(pos>=max){dir=-1;pausa=t+1800}else if(pos<=0&&dir<0){dir=1;pausa=t+1800}}
      }
      requestAnimationFrame(paso);
    })(0);
  });

  /* ---------- 11. cursor con "Ver" encima de los proyectos (solo ratón) ---------- */
  if(!reduce&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
    var cur=document.createElement('div');cur.className='cursor';cur.setAttribute('aria-hidden','true');cur.innerHTML='<span>'+(EN?'View':'Ver')+'</span>';
    document.body.appendChild(cur);document.documentElement.classList.add('con-cursor');
    var cx=-100,cy=-100,tx=-100,ty=-100;
    document.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;
      var t=e.target.closest&&e.target.closest('.ph-grid button, .case .plates img, .proj figure');
      cur.classList.toggle('grande',!!t);cur.classList.toggle('sobre-azul',!!(e.target.closest&&e.target.closest('.saludo,.contact,.next')));
    },{passive:true});
    document.addEventListener('mouseleave',function(){tx=ty=-100});
    (function loop(){cx+=(tx-cx)*.22;cy+=(ty-cy)*.22;cur.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(loop)})();
  }
})();

/* ---------- 12. home: formulario, estrella y raya del menú ---------- */
(function(){
  var EN=document.documentElement.lang==='en';
  var home=document.getElementById('home');if(!home)return;

  /* formulario: llega al correo con FormSubmit; si falla, deja el email a mano con el texto ya escrito */
  var form=home.querySelector('.hab-form');
  if(form)form.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(form),av=form.querySelector('.hab-aviso'),bt=form.querySelector('button'),q=d.getAll('q').join(', '),es=d.get('estudio').trim();
    if(d.get('_honey'))return;
    var asunto=form.dataset.asunto+(es?', '+es:'');
    function di(t,mal){av.textContent=t;av.classList.toggle('mal',!!mal)}
    di(av.dataset.yendo);bt.disabled=true;
    var corte=new AbortController(),reloj=setTimeout(function(){corte.abort()},15000);
    fetch('https://formsubmit.co/ajax/'+form.dataset.mail,{method:'POST',signal:corte.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({_subject:asunto,_template:'table',name:d.get('nombre').trim(),email:d.get('email').trim(),estudio:es,busca:q,message:d.get('mensaje').trim()})})
    .then(function(r){return r.json()}).then(function(r){
      if(String(r.success)!=='true')throw {act:/activ/i.test(r.message||'')};
      di(av.dataset.ok);form.reset();
    }).catch(function(er){
      di(er&&er.act?av.dataset.act:av.dataset.mal,true);
      var l=document.createElement('a');l.textContent=form.dataset.mail;
      l.href='mailto:'+form.dataset.mail+'?subject='+encodeURIComponent(asunto)+'&body='+encodeURIComponent(d.get('mensaje').trim()+'\n\n'+(q?(EN?'Looking for: ':'Busco: ')+q+'\n':'')+d.get('nombre').trim()+(es?', '+es:''));
      av.appendChild(l);
    }).then(function(){clearTimeout(reloj);bt.disabled=false});
  });

  /* garabatos de Sobre mí: se dibujan al entrar */
  [].forEach.call(home.querySelectorAll('.garabatos path'),function(p){p.setAttribute('pathLength','1')});

  /* la raya del menú sigue a la sección que se está viendo */
  var enl=[].slice.call(document.querySelectorAll('.site-head nav a[data-sec]')),pr=false;
  function raya(){
    pr=false;if(home.hidden)return;
    var act='';
    enl.forEach(function(a){var s=document.getElementById(a.dataset.sec);if(s&&s.getBoundingClientRect().top<innerHeight*.45)act=a.dataset.sec});
    enl.forEach(function(a){if(a.dataset.sec===act)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  }
  addEventListener('scroll',function(){if(!pr){pr=true;requestAnimationFrame(raya)}},{passive:true});
  addEventListener('hashchange',function(){setTimeout(raya,80)});raya();
})();

/* ---------- 13. piezas que se tocan: rótulo de Señalética y app de Pictogramas ---------- */
(function(){
  var EN=document.documentElement.lang==='en';

  /* rótulo: el pictograma elegido aparece montado en la fachada */
  [].forEach.call(document.querySelectorAll('[data-rotulo]'),function(r){
    var cara=r.querySelector('.rot-cara'),nom=r.querySelector('.rot-nombre'),bs=[].slice.call(r.querySelectorAll('.rot-pictos button')),base=cara.getAttribute('src').replace(/\d\d\.webp$/,''),turno=0;
    function pre(b){var i=new Image();i.src=base+b.dataset.n+'.webp';return i}
    bs.forEach(function(b){
      b.addEventListener('pointerenter',function(){pre(b)});
      b.addEventListener('click',function(){
        var t=++turno,i=pre(b);bs.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});nom.textContent=b.title;
        function pon(){if(t===turno)cara.src=i.src}
        if(i.decode)i.decode().then(pon,pon);else i.onload=pon;
      });
    });
  });

  /* app de urgencias: el paciente señala, el profesional lee y contesta */
  [].forEach.call(document.querySelectorAll('[data-urgencias]'),function(q){
    var base=q.dataset.base,P=EN?['','Head','Chest','Abdomen','Fever','Trouble breathing','Dizziness','Nausea and vomiting','Pregnancy','Regular medication','Fracture','Urgent','I need an interpreter','Wait here','I am going to examine you','Blood test','Do not eat or drink']
      :['','Cabeza','Pecho','Abdomen','Fiebre','Dificultad para respirar','Mareo','Náuseas y vómitos','Embarazo','Medicación habitual','Fractura','Urgente','Necesito intérprete','Espere aquí','Voy a examinarle','Análisis de sangre','No comer ni beber'];
    var T=EN?{q:['You are the patient','You are the patient','Now you are the doctor','Now you are the doctor','The patient again'],t:['Point to where it hurts, what you feel and how much.','Add anything they should know, or ask for an interpreter.','You see everything the patient marked at a glance.','Answer without talking. Choose what happens next.','They know what comes next, and nobody has said a word.'],s:'Next',a:'Back',r:'Start again',d:'Pain',de:' out of 5',v:'Nothing marked'}
      :{q:['Eres el paciente','Eres el paciente','Ahora eres el médico','Ahora eres el médico','Otra vez el paciente'],t:['Señala dónde te duele, qué sientes y cuánto.','Añade lo que deban saber o pide un intérprete.','Ves de un vistazo todo lo que ha marcado el paciente.','Contesta sin hablar. Elige qué va a pasar.','Ya sabe qué viene ahora, y nadie ha dicho una palabra.'],s:'Siguiente',a:'Atrás',r:'Empezar de nuevo',d:'Dolor',de:' de 5',v:'Nada marcado'};
    var paso=0,sel={},dolor=0,resp=0;
    var caja=document.createElement('div');caja.className='urg-caja';
    caja.innerHTML='<div class="urg-txt" aria-live="polite"><b></b><p></p></div><div class="urg-tab"><div class="urg-pan"></div></div>';
    q.appendChild(caja);var txt=caja.querySelector('.urg-txt'),pan=caja.querySelector('.urg-pan');
    function dos(n){return (n<10?'0':'')+n}
    function fig(n){return '<img class="c" src="'+base+'c'+dos(n)+'.webp" alt="" width="96" height="96"><img class="o" src="'+base+'o'+dos(n)+'.webp" alt="" width="96" height="96">'}
    function cas(n,red){var on=red?resp===n:!!sel[n];return '<button type="button" class="urg-c'+(red?' red':'')+'" data-p="'+n+'" aria-pressed="'+on+'" aria-label="'+P[n]+'" title="'+P[n]+'">'+fig(n)+'</button>'}
    function fila(ns,extra){return '<div class="urg-f">'+ns.map(function(n){return cas(n)}).join('')+(extra||'')+'</div>'}
    function barras(fijo){var h='';for(var i=1;i<=5;i++){var a=' style="--h:'+(i*20)+'%"';h+=fijo?'<i'+(i<=dolor?' class="on"':'')+a+'></i>':'<button type="button" data-d="'+i+'"'+(i<=dolor?' class="on"':'')+a+' aria-pressed="'+(i===dolor)+'" aria-label="'+T.d+' '+i+T.de+'"></button>'}return '<div class="urg-b'+(fijo?' fijo" role="img" aria-label="'+T.d+' '+dolor+T.de:'" role="group" aria-label="'+T.d)+'">'+h+'</div>'}
    function pinta(foco){
      txt.querySelector('b').textContent=T.q[paso];txt.querySelector('p').textContent=T.t[paso];
      var m=Object.keys(sel).filter(function(k){return sel[k]}),listo=paso===0?(m.length||dolor):paso===3?resp:true,c;
      if(paso===0)c=fila([1,2,3])+fila([4,5,6,7],barras());
      else if(paso===1)c=fila([8,9,10])+fila([11,12]);
      else if(paso===2)c='<div class="urg-f cen">'+(m.length?m.map(function(k){return '<span class="urg-c" role="img" aria-label="'+P[k]+'" title="'+P[k]+'">'+fig(+k)+'</span>'}).join(''):'<span class="sr">'+T.v+'</span>')+'</div><div class="urg-f cen">'+barras(true)+'</div>';
      else if(paso===3)c='<div class="urg-f cen">'+[13,14,15,16].map(function(n){return cas(n,true)}).join('')+'</div>';
      else c='<div class="urg-f cen"><span class="urg-c red gra" role="img" aria-label="'+P[resp]+'">'+fig(resp)+'</span></div>';
      pan.innerHTML='<div class="urg-top"><button type="button" class="urg-at" aria-label="'+T.a+'"'+(paso?'':' disabled')+'>‹</button><span aria-hidden="true">'+[0,1,2,3,4].map(function(i){return '<i'+(i===paso?' class="on"':'')+'></i>'}).join('')+'</span></div><div class="urg-cu">'+c+'</div><button type="button" class="urg-ok" aria-label="'+(paso===4?T.r:T.s)+'"'+(listo?'':' disabled')+'>'+(paso===4?'↻':paso===0||paso===1?'✓':'→')+'</button>';
      if(foco){var f=pan.querySelector(foco);if(f)f.focus({preventScroll:true})}
    }
    pan.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      if(b.dataset.p){var n=+b.dataset.p;if(b.classList.contains('red'))resp=resp===n?0:n;else sel[n]=!sel[n];pinta('[data-p="'+n+'"]')}
      else if(b.dataset.d){var d=+b.dataset.d;dolor=dolor===d?0:d;pinta('[data-d="'+d+'"]')}
      else if(b.classList.contains('urg-at')){paso--;pinta('.urg-ok')}
      else{if(paso===4){paso=0;sel={};dolor=0;resp=0}else paso++;pinta(paso===3?'[data-p]':'.urg-ok:not([disabled]),[data-p]')}
    });
    pinta();
  });
})();

/* ---------- 14. grunge: cada pieza del módulo de más vendidos salta al pasar el ratón ---------- */
(function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var P=[
    '3.25% 13.85%,6.88% 11.85%,10.94% 9.85%,15.62% 9.48%,18.75% 10.22%,22.62% 9.63%,25.75% 10.52%,27.5% 12.44%,32.62% 13.56%,30.94% 20.44%,26.5% 20.52%,27.12% 29.63%,27.5% 35.26%,27.81% 38.67%,18.75% 38.37%,8.12% 37.93%,8.62% 29.48%,9.88% 20.44%,5.0% 20.44%',
    '39.38% 38.52%,41.38% 35.41%,42.62% 29.63%,45.0% 19.85%,47.0% 15.19%,49.69% 13.93%,48.62% 11.85%,49.38% 9.63%,51.75% 5.56%,54.12% 4.74%,56.38% 5.78%,59.06% 11.26%,58.75% 13.33%,61.56% 14.07%,61.38% 11.85%,62.75% 8.0%,65.31% 5.04%,67.62% 4.89%,70.12% 6.67%,71.88% 11.85%,71.38% 13.93%,74.25% 15.56%,73.38% 14.81%,74.5% 13.78%,74.25% 10.37%,77.0% 5.93%,79.5% 4.89%,81.88% 5.56%,84.38% 10.37%,84.5% 12.44%,88.0% 14.81%,89.38% 19.63%,91.38% 29.63%,93.0% 35.41%,93.75% 38.74%,87.5% 40.22%,81.25% 39.48%,79.38% 39.56%,74.62% 39.56%,74.38% 40.22%,68.12% 39.41%,61.88% 39.7%,61.75% 40.37%,53.12% 39.78%,46.0% 40.22%,45.0% 39.26%,43.75% 39.85%,39.5% 38.67%',
    '14.75% 66.07%,15.75% 64.96%,20.31% 65.48%,20.88% 66.67%,24.69% 70.52%,26.12% 70.67%,28.25% 73.33%,29.88% 77.04%,31.25% 80.74%,32.25% 85.93%,33.75% 93.48%,33.75% 94.44%,31.13% 96.07%,29.88% 95.04%,27.25% 90.74%,26.5% 92.96%,19.5% 93.48%,16.12% 93.48%,10.12% 92.74%,9.25% 90.89%,6.25% 96.22%,2.75% 94.81%,2.62% 93.48%,3.88% 88.15%,6.25% 78.89%,8.75% 71.48%,10.0% 70.74%,10.75% 71.26%,14.75% 67.56%',
    '41.75% 49.48%,42.75% 46.81%,44.5% 45.7%,47.0% 45.33%,49.38% 45.93%,51.0% 47.41%,51.88% 49.48%,52.12% 66.67%,52.12% 85.19%,51.75% 92.22%,50.5% 94.81%,48.25% 96.15%,45.5% 96.3%,43.25% 95.19%,41.75% 92.59%,41.12% 87.41%,41.38% 66.67%',
    '73.0% 49.26%,73.75% 48.3%,78.44% 49.04%,84.88% 47.78%,85.75% 49.78%,88.75% 52.74%,90.38% 58.52%,92.25% 68.89%,92.88% 77.63%,87.5% 79.41%,84.06% 80.15%,81.25% 80.74%,78.12% 83.33%,78.5% 86.3%,79.5% 91.11%,80.62% 95.04%,83.75% 99.26%,81.25% 99.63%,68.75% 99.63%,66.25% 88.15%,63.75% 77.41%,63.62% 72.96%,64.69% 65.19%,66.38% 60.37%,70.0% 53.19%',
    '78.12% 83.11%,97.06% 76.89%,99.06% 77.04%,100.0% 80.0%,100.0% 90.37%,81.06% 95.04%,80.0% 94.81%',
    '23.75% 11.85%,25.75% 9.48%,24.25% 5.93%,27.5% 6.52%,30.81% 2.22%,31.56% 5.78%,33.75% 4.59%,33.44% 7.56%,35.94% 7.04%,34.25% 9.85%,36.38% 10.59%,34.75% 11.7%,36.88% 14.81%,32.5% 13.48%,29.88% 15.19%,29.38% 13.19%,26.25% 14.22%,27.5% 11.85%',
    '86.12% 5.93%,89.25% 6.67%,89.38% 4.07%,91.0% 5.93%,92.12% 2.59%,93.12% 5.19%,93.88% 4.74%,94.06% 7.04%,96.25% 6.81%,95.12% 8.89%,96.75% 10.0%,95.0% 10.74%,97.06% 13.48%,93.75% 12.59%,91.38% 11.85%,89.38% 13.78%,89.5% 11.7%,86.12% 11.26%,87.81% 9.48%',
    '28.0% 51.85%,31.56% 51.85%,31.56% 49.78%,33.44% 51.11%,35.0% 46.81%,35.94% 50.96%,37.38% 49.78%,37.5% 52.44%,40.75% 51.85%,38.75% 54.44%,40.94% 55.41%,38.88% 56.3%,41.12% 59.85%,36.88% 58.52%,34.69% 59.11%,33.75% 58.52%,31.56% 61.11%,31.56% 57.78%,27.81% 57.78%,30.0% 55.41%',
    '57.19% 48.0%,61.88% 49.04%,61.88% 46.3%,63.25% 48.15%,64.88% 42.96%,65.31% 47.78%,67.5% 46.37%,66.88% 49.48%,70.31% 48.89%,68.75% 51.26%,70.62% 52.22%,68.62% 53.19%,70.75% 56.67%,66.25% 54.96%,64.69% 56.3%,63.88% 54.67%,61.38% 57.26%,60.94% 53.93%,57.0% 54.96%,59.69% 51.85%',
    '2.19% 63.85%,5.31% 64.15%,5.19% 62.22%,6.75% 63.56%,8.44% 59.41%,8.75% 62.96%,10.31% 62.59%,10.12% 64.81%,12.38% 64.67%,10.75% 66.67%,11.88% 67.78%,10.62% 68.52%,13.12% 71.11%,9.38% 70.0%,7.62% 71.11%,7.0% 69.78%,5.62% 71.85%,5.31% 68.89%,2.06% 69.48%,4.25% 67.04%'
  ];
  [].forEach.call(document.querySelectorAll('#stussy-grunge .plate > img[src*="grunge-best"]'),function(img){
    var box=img.parentNode;box.classList.add('saltos');
    P.forEach(function(p){
      var pts=p.split(',').map(function(c){return c.trim().split(' ').map(parseFloat)});
      var xs=pts.map(function(c){return c[0]}),ys=pts.map(function(c){return c[1]});
      var o=((Math.min.apply(0,xs)+Math.max.apply(0,xs))/2)+'% '+((Math.min.apply(0,ys)+Math.max.apply(0,ys))/2)+'%';
      var i=document.createElement('span'),b=document.createElement('span');
      i.className='salto';i.setAttribute('aria-hidden','true');i.style.transformOrigin=o;
      b.style.clipPath='polygon('+p+')';b.style.backgroundImage='url("'+img.getAttribute('src')+'")';
      b.addEventListener('click',function(){img.click()});
      i.appendChild(b);box.appendChild(i);
    });
  });
})();

/* ---------- 15. pictogramas: la retícula se construye delante de ti ---------- */
(function(){
  var img=document.querySelector('#pictogramas .laminas img[src*="picto-reticula"]');if(!img)return;
  var EN=document.documentElement.lang==='en';
  var T=EN?{h:'Construction grid.',l:img.alt,r:'Replay',n:'Example: Dizziness, built on the Ø40 circle.',d:[
      ['48 × 48 px','40 × 40 live area: 4 px margin on each side.'],['Keylines','Ø40 circle, 36 square, 32 × 40 vertical and 40 × 32 horizontal.'],
      ['4 px stroke','Details from 1 to 3 px. Round caps.'],['5 px head radius, 7 px shoulder','Round shapes overshoot the keyline by 1–2 px.']]}
    :{h:'Retícula de construcción.',l:img.alt,r:'Repetir',n:'Ejemplo: Mareo, construido sobre el círculo Ø40.',d:[
      ['48 × 48 px','Área viva de 40 × 40: 4 px de margen por lado.'],['Keylines','Círculo Ø40, cuadrado 36, vertical 32 × 40 y horizontal 40 × 32.'],
      ['Trazo 4 px','Detalles de 1 a 3 px. Terminación redonda.'],['Cabeza de 5 px de radio, hombro de 7','Las formas redondas rebasan 1–2 px la keyline.']]};
  var ICO=[
    [4,'M24 41C31.1797 41 37 35.1797 37 28C37 20.8203 31.1797 15 24 15C16.8203 15 11 20.8203 11 28C11 35.1797 16.8203 41 24 41Z'],
    [3,'M22.3 26C22.3 26.5538 22.1358 27.0952 21.8281 27.5556C21.5205 28.0161 21.0832 28.3749 20.5715 28.5869C20.0599 28.7988 19.4969 28.8542 18.9538 28.7462C18.4106 28.6382 17.9117 28.3715 17.5201 27.9799C17.1285 27.5883 16.8619 27.0894 16.7538 26.5463C16.6458 26.0031 16.7012 25.4401 16.9132 24.9285C17.1251 24.4169 17.484 23.9796 17.9444 23.6719C18.4049 23.3642 18.9462 23.2 19.5 23.2'],
    [3,'M25.7 26C25.7 25.4462 25.8642 24.9049 26.1719 24.4444C26.4796 23.984 26.9169 23.6251 27.4285 23.4132C27.9401 23.2012 28.5031 23.1458 29.0463 23.2538C29.5894 23.3619 30.0883 23.6285 30.4799 24.0201C30.8715 24.4117 31.1382 24.9106 31.2462 25.4538C31.3542 25.9969 31.2988 26.5599 31.0869 27.0715C30.8749 27.5832 30.5161 28.0205 30.0556 28.3281C29.5952 28.6358 29.0538 28.8 28.5 28.8'],
    [2,'M18.5 34C20.3333 32.3333 22.1667 32.3333 24 34C25.8333 35.6667 27.6667 35.6667 29.5 34'],
    [2,'M7 13.3796C10.3471 8.60049 15.4556 5.34669 21.2016 4.334C26.9477 3.32131 32.8608 4.63267 37.64 7.97961'],
    [2,'M36.94 4.03961L37.64 7.97961L33.7 8.66961']];
  var guias=['M0 0H48V48H0Z','M0 0L48 48','M48 0L0 48','M24 0V48','M0 24H48'];
  var keys=['M4 24a20 20 0 1 0 40 0a20 20 0 1 0-40 0','M6 6H42V42H6Z','M8 4H40V44H8Z','M4 8H44V40H4Z'];
  function ruta(c,d,i,extra){return '<path class="'+c+'" pathLength="1" style="--i:'+i+(extra||'')+'" d="'+d+'"/>'}
  var anc='';
  ICO.forEach(function(p){
    var prev;
    p[1].match(/[MCL][^MCLZ]+/g).forEach(function(s){
      var n=s.slice(1).trim().split(/\s+/).map(Number),end=n.slice(-2);
      if(s[0]==='C'){anc+='<path class="ma" d="M'+prev+'L'+n.slice(0,2)+'M'+end+'L'+n.slice(2,4)+'"/><circle class="pt" cx="'+n[0]+'" cy="'+n[1]+'" r=".3"/><circle class="pt" cx="'+n[2]+'" cy="'+n[3]+'" r=".3"/>'}
      anc+='<rect class="nd" x="'+(end[0]-.5)+'" y="'+(end[1]-.5)+'" width="1" height="1"/>';
      prev=end;
    });
  });
  var fig=document.createElement('figure');fig.className='reticula';fig.setAttribute('aria-label',T.l);
  fig.innerHTML='<div class="ret-in"><h3>'+T.h+'</h3><div class="ret-dib"><svg viewBox="-1 -1 50 50" aria-hidden="true">'
    +guias.map(function(d,i){return ruta('gu',d,i)}).join('')+keys.map(function(d,i){return ruta('ke',d,i)}).join('')
    +ICO.map(function(p,i){return ruta('ic',p[1],i,';--w:'+p[0])}).join('')+'<g class="anc">'+anc+'</g></svg><p>'+T.n+'</p></div>'
    +'<dl>'+T.d.map(function(x,i){return '<div style="--i:'+i+'"><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>'}).join('')+'</dl>'
    +'<button type="button">'+T.r+'</button></div>';
  img.replaceWith(fig);
  if((window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)||!window.IntersectionObserver)return;
  fig.classList.add('espera');
  function arranca(){fig.classList.remove('espera','va');void fig.offsetWidth;fig.classList.add('va')}
  var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();arranca()}},{threshold:.55});
  io.observe(fig);
  fig.querySelector('button').addEventListener('click',arranca);
})();
