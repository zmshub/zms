(() => {
  'use strict';
  const one = (selector, parent = document) => parent.querySelector(selector);
  const all = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const cover = one('.opening');
  const pad = n => String(n).padStart(2, '0');
  if (!cover || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  root.classList.add('experience');
  if (window.self !== window.top) root.classList.add('framed');

  // Run the clock only while its face is on screen.
  let timer;
  const time = one('#tick');
  function tick() {
    const date = new Date(Date.now() + 330 * 60000);
    const h = date.getUTCHours(), m = date.getUTCMinutes(), s = date.getUTCSeconds();
    time.textContent = [h, m, s].map(pad).join(':');
    time.dateTime = time.textContent;
    one('#hr').style.transform = 'rotate(' + (30 * h + m / 2) + 'deg)';
    one('#min').style.transform = 'rotate(' + (6 * m) + 'deg)';
    one('#sec').style.transform = 'rotate(' + (6 * s) + 'deg)';
  }
  function syncClock() {
    clearInterval(timer);
    if (document.hidden || !time.getClientRects().length || cover.getBoundingClientRect().bottom < 0) return;
    tick();
    timer = setInterval(tick, 1000);
  }
  syncClock();
  document.addEventListener('visibilitychange', syncClock);
  if ('IntersectionObserver' in window) new IntersectionObserver(syncClock).observe(cover);
  matchMedia('(max-width:820px)').addEventListener?.('change', syncClock);

  for (const d of all('dialog.cinema')) {
    one('.close',d).addEventListener('click', () => d.close());
    d.addEventListener('click', e => {
      if (e.target.closest('a[href*="#brief"]')) d.close();
    });
  }

  // Light and particles move over the landscapes. Artwork stays still.
  const bloom = one('.bloom'), motes = one('.fireflies');
  let fx, lx, ly;
  function illuminate(e) {
    if (reduce.matches || e.pointerType !== 'mouse') return;
    const box = cover.getBoundingClientRect();
    lx = (e.clientX-box.left)/box.width;
    ly = (e.clientY-box.top)/box.height;
    if (fx) return;
    fx = requestAnimationFrame(() => {
      bloom.style.setProperty('--lx',lx * 100 + '%');
      bloom.style.setProperty('--ly',ly * 100 + '%');
      fx = null;
    });
  }
  cover.addEventListener('pointermove', illuminate);
  cover.addEventListener('pointerleave', () => {
    cancelAnimationFrame(fx); fx = null;
    bloom.style.removeProperty('--lx'); bloom.style.removeProperty('--ly');
  });
  function scatter() {
    motes.replaceChildren();
    if (reduce.matches) return;
    const dots = document.createDocumentFragment();
    for(let n=0;n<32;n++) {
      const dot = document.createElement('i');
      const vars = {'--x': 34+Math.random()*65+'%', '--y': 9+Math.random()*78+'%', '--dot': .6+Math.random()*1.8+'px',
         '--wind': (Math.random()-.5)*50+'px','--speed': 2+Math.random()*2+'s', '--delay': Math.random()*1.4-.45+'s'};
      for(const [name,value] of Object.entries(vars)) dot.style.setProperty(name,value);
      dots.append(dot);
    }
    motes.append(dots);
  }
  scatter();

  // The gallery and the cover share one active scene.
  const gallery = one('#exhibition');
  const scenes = all('.choices button'), layers = all('.scape');
  let index = scenes.findIndex(b=>b.getAttribute('aria-pressed')==='true');
  function change(i) {
    index=(i+scenes.length)%scenes.length;
    const active=scenes[index], name=active.getAttribute('aria-label');
    cover.dataset.world = active.dataset.art;
    scenes.forEach((b,n)=>{
      b.setAttribute('aria-pressed',String(n===index));
      layers[n].classList.toggle('on',n===index);
      layers[n].setAttribute('aria-hidden',String(n!==index));
    });
    one('.sceneName').textContent=name;
    if (gallery.open) {
      const still = one('.canvasArt',gallery);
      still.src=layers[index].src;
      still.alt=layers[index].alt;
      one('#plate').textContent='Landscape  '+pad(index+1)+' / '+pad(scenes.length);
      one('#plateTitle').textContent=name;
    } else scatter();
  }
  function arrows(e) {
    if(e.key!=='ArrowRight' && e.key!=='ArrowLeft') return;
    e.preventDefault();
    change(index+(e.key==='ArrowRight'?1:-1));
    if(!gallery.open) scenes[index].focus({preventScroll:true});
  }
  scenes.forEach((b,i)=>b.addEventListener('click',()=>change(i)));
  one('.choices').addEventListener('keydown',arrows);
  one('.expand').addEventListener('click',()=>{gallery.showModal();change(index)});
  one('.back',gallery).addEventListener('click',()=>change(index-1));
  one('.next',gallery).addEventListener('click',()=>change(index+1));
  gallery.addEventListener('keydown',arrows);
  function swipeArea(el,act) {
    let start;
    el.addEventListener('touchstart',e=>{
      start=e.touches.length===1?e.touches[0]:null;
    },{passive:true});
    el.addEventListener('touchend',e=>{
      if(!start)return;
      const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
      if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.8)act(dx<0?1:-1);
      start=null;
    },{passive:true});
    el.addEventListener('touchcancel',()=>{start=null},{passive:true});
  }
  swipeArea(cover,dir=>change(index+dir));
  swipeArea(gallery,dir=>change(index+dir));
  const viewer=one('#viewer');
  swipeArea(one('.viewGrid img'),dir=>one(dir===1?'.switcher button:last-child':'.switcher button:first-child',viewer)?.click());

  // Responsive web samples use the same live HTML at each viewport width.
  const showroom=one('#showroom'), frame=one('iframe',showroom), panel=one('.surface',showroom);
  const chooser=one('#example'), actual=one('#actual'), sizes=all('.sizes button');
  let size;
  function fit() {
    if(!showroom.open||!size)return;
    const w=+size.dataset.width,h=+size.dataset.height;
    const scale=Math.min(1,panel.clientWidth/w,panel.clientHeight/h);
    frame.width=w;frame.height=h;
    frame.dataset.size=w;
    frame.style.setProperty('--scale',scale);
    one('.meter small').textContent=w+' × '+h+' px';
    sizes.forEach(s=>s.setAttribute('aria-pressed',String(s===size)));
  }
  function choose() {
    // Only allow the studio's three published demos.
    if(!['/','/zms/aurora/','/zms/launch/sample/'].includes(chooser.value))return;
    actual.href=chooser.value;
    frame.title=chooser.selectedOptions[0].textContent+' website preview';
    frame.contentWindow.location.replace(chooser.value);
  }
  one('.viewSites').addEventListener('click',()=>{
    if(window.self!==window.top)return;
    size=innerWidth<700?sizes[2]:sizes[0];
    showroom.showModal();
    fit();choose();
  });
  chooser.addEventListener('change',choose);
  sizes.forEach(btn=>btn.addEventListener('click',()=>{size=btn;fit()}));
  window.addEventListener('resize',fit);
  if('ResizeObserver' in window)new ResizeObserver(fit).observe(panel);
  showroom.addEventListener('close',()=>{
    frame.contentWindow.location.replace('about:blank');
  });

  // A silent, seekable typographic showreel. Playback begins only on request.
  const film=one('#film');
  if(!film)return;
  const shots=all('.shot',film), seek=one('#seek'), perform=one('#perform');
  const chapters=['Zero Minute Studios','Ember & Bean  /  Visual identity','Aurora Bakery  /  Web design','After Hours  /  Art direction','Off Ground  /  Product styling','Zero Minute Studios'];
  let t=0, running=false, since=0, raf=0, last=-1, tenth=-1, whole=-1;
  function draw(seconds) {
    t=Math.max(0,Math.min(18,seconds));
    const n=Math.min(5,Math.floor(t/3));
    if(last!==n) {
      shots.forEach((s,i)=>s.classList.toggle('active',i===n));
      one('#chapter').textContent=chapters[n];
      last=n;
    }
    const pos=t-3*n;
    const offset = -Math.max(.12, n===0 ? pos : Math.min(.72,pos))+'s';
    if(shots[n].style.getPropertyValue('--elapsed')!==offset)
      shots[n].style.setProperty('--elapsed',offset);
    if (tenth!==Math.floor(t*10)) {
      tenth=Math.floor(t*10);
      seek.value=tenth/10;
    }
    if (whole!==Math.floor(t)) {
      whole=Math.floor(t);
      one('#elapsed').textContent='00:'+pad(whole);
      one('#filmEnd').hidden=t<18;
      seek.setAttribute('aria-valuetext',whole+' seconds of 18 · '+chapters[n]);
    }
  }
  function update(now) {
    if(!running)return;
    draw((now-since)/1000);
    if(t>=18){pause();return}
    raf=requestAnimationFrame(update);
  }
  function mode(on) {
    running=on;
    perform.setAttribute('aria-label',on?'Pause showreel':t>=18?'Replay showreel':'Play showreel');
    perform.replaceChildren(one(on?'#pauseIcon':'#playIcon').content.cloneNode(true));
  }
  function pause() {cancelAnimationFrame(raf);mode(false)}
  function play() {
    if(t>=18)draw(0);
    mode(true);since=performance.now()-t*1000;
    cancelAnimationFrame(raf);raf=requestAnimationFrame(update);
  }
  function swap(){running?pause():play()}
  function move(pos) {
    draw(pos);since=performance.now()-t*1000;
    if(!running||t>=18)pause();
  }
  one('.playReel').addEventListener('click',()=>{
    all('[data-still]',film).forEach(img=>{img.src=img.dataset.still;delete img.dataset.still});
    film.showModal();last=-1;draw(0);play();perform.focus({preventScroll:true});
  });
  one('#filmEnd button').addEventListener('click',()=>{play();perform.focus()});
  perform.addEventListener('click',swap);
  seek.addEventListener('input',()=>move(+seek.value));
  film.addEventListener('keydown',e=>{
    if(e.target===seek)return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();move(t+(e.key==='ArrowRight'?3:-3));
    } else if(e.key===' '&&!e.target.closest('a,button')){
      e.preventDefault();swap();
    }
  });
  film.addEventListener('close',pause);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)pause()});
})();
