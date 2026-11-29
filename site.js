/* Hola BELÉN — comportamiento compartido ES/EN
   1. rutas por ancla  2. saludo que cambia de idioma al hacer scroll  3. cabecera
   4. vista previa del índice  5. móvil con el feed de Losie Tattoo  6. visor de imágenes  7. barra de lectura */
(function(){
  var doc=document.documentElement, lang=doc.lang||'es', EN=lang==='en';
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
  /* selección: lo mejor del perfil, mitad diseño (carruseles, portadas de reels) y mitad fotografía */
  var ELEGIDAS=['01','02','04','07','10','14','15','17','19','21','25','31','32','33','36','38','39','40'];
  var MES=EN?['Jan','Feb','Mar','Apr','May']:['Ene','Feb','Mar','Abr','May'];
  var MESL=EN?['January','February','March','April','May']:['enero','febrero','marzo','abril','mayo'];
  var T=EN?{all:'All',post:'Post',reel:'Reel',back:'Back to profile',posts:'posts',months:'months',picked:'picked',bio:'Tattoo studio · Murcia',follow:'Following',msg:'Message',filter:'Filter by month',title:'Posts'}
          :{all:'Todo',post:'Publicación',reel:'Reel',back:'Volver al perfil',posts:'publicaciones',months:'meses',picked:'elegidas',bio:'Estudio de tatuaje · Murcia',follow:'Siguiendo',msg:'Mensaje',filter:'Filtrar por mes',title:'Publicaciones'};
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
    back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 4 7 12l8 8"/></svg>'
  };
  var SEL=FEED.filter(function(p){return ELEGIDAS.indexOf(p[0])>-1}).reverse();
  document.querySelectorAll('[data-feed]').forEach(function(ph){
    var base=ph.getAttribute('data-feed'), screen=ph.querySelector('.ph-screen');
    var high=function(m){var p=m?SEL.filter(function(x){return +x[1].slice(5,7)===m}).pop():SEL[0];return p?base+p[0]+'.webp':''};
    var h='<div class="ph-status" aria-hidden="true"><span class="ph-time">9:41</span><span class="ph-island"></span><span class="ph-sig">'+I.signal+I.wifi+I.bat+'</span></div>'
      +'<div class="ph-bar" aria-hidden="true"><b>losietattoomurcia</b>'+I.down+'<span class="ph-sp"></span>'+I.plus+I.menu+'</div>'
      +'<div class="ph-scroll" tabindex="-1">'
      +'<div class="ph-prof"><span class="ph-avatar" aria-hidden="true">LT</span><ul class="ph-stats"><li><b>41</b>'+T.posts+'</li><li><b>5</b>'+T.months+'</li><li><b>'+SEL.length+'</b>'+T.picked+'</li></ul></div>'
      +'<p class="ph-bio"><b>Losie Tattoo</b>'+T.bio+'</p>'
      +'<div class="ph-btns" aria-hidden="true"><span>'+T.follow+' '+I.down+'</span><span>'+T.msg+'</span></div>'
      +'<div class="ph-high" role="toolbar" aria-label="'+T.filter+'"></div>'
      +'<div class="ph-tabs" aria-hidden="true"><span class="on">'+I.grid+'</span><span>'+I.reels+'</span><span>'+I.tag+'</span></div>'
      +'<div class="ph-grid"></div></div>'
      +'<div class="ph-nav" aria-hidden="true">'+I.home+I.search+I.plus+I.reels+'<span class="ph-me">LT</span></div>'
      +'<div class="ph-view" hidden><div class="ph-vbar"><button type="button" class="ph-back" aria-label="'+T.back+'">'+I.back+'</button><b>'+T.title+'</b></div>'
      +'<div class="ph-vuser"><span class="ph-avatar">LT</span><b>losietattoomurcia</b></div><div class="ph-vimg"><img alt=""></div>'
      +'<div class="ph-acts" aria-hidden="true">'+I.heart+I.chat+I.send+'<span class="ph-sp"></span>'+I.save+'</div><p class="ph-cap"></p></div>';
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
        view.querySelector('.ph-cap').innerHTML='<b>losietattoomurcia</b> '+(p[2]?T.reel:T.post)+' · '+fecha(p[1]);
        view.hidden=false;view.querySelector('.ph-back').focus();
      });
      grid.appendChild(b);
    });
    view.querySelector('.ph-back').addEventListener('click',function(){view.hidden=true;sc.focus({preventScroll:true})});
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
  document.querySelectorAll('.case .plates img').forEach(function(im){if(im.closest('.phone'))return;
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
  if(mail&&!reduce&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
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
    var yo=document.querySelectorAll('.yo-azul, .holatag, .pliegos');
    if(yo.length){
      document.documentElement.classList.add('js-yo');
      [].forEach.call(document.querySelectorAll('.pliegos>li'),function(li,i){li.style.setProperty('--n',i)});
      var ioYo=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('dentro');ioYo.unobserve(x.target)}})},{rootMargin:'0px 0px -15% 0px'});
      [].forEach.call(yo,function(el){ioYo.observe(el)});
    }
  }

  /* ---------- 11. cursor con "Ver" encima de los proyectos (solo ratón) ---------- */
  if(!reduce&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
    var cur=document.createElement('div');cur.className='cursor';cur.setAttribute('aria-hidden','true');cur.innerHTML='<span>'+(EN?'View':'Ver')+'</span>';
    document.body.appendChild(cur);
    var cx=-100,cy=-100,tx=-100,ty=-100;
    document.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;
      var t=e.target.closest&&e.target.closest('.ph-grid button, .case .plates img');
      cur.classList.toggle('grande',!!t);cur.classList.toggle('sobre-azul',!!(e.target.closest&&e.target.closest('.saludo,.contact,.next,.proj figure')));
    },{passive:true});
    document.addEventListener('mouseleave',function(){tx=ty=-100});
    (function loop(){cx+=(tx-cx)*.22;cy+=(ty-cy)*.22;cur.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(loop)})();
  }
})();
