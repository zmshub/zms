(() => {
 'use strict';
 const $ = s => document.querySelector(s);
 const menu = $('.hamb'), links = $('#links');
 function toggle(on) {
   menu.setAttribute('aria-expanded',String(on));
   links.classList.toggle('show',on);
 }
 menu.addEventListener('click',()=>toggle(!links.classList.contains('show')));
 document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape' && links.classList.contains('show')){toggle(false);menu.focus()}});
 if ($('.compare')) $('.compare input').addEventListener('input',e=>$('.compare').style.setProperty('--x',e.target.value+'%'));
 const bar=$('.top');
 if(bar){
   const motion=matchMedia('(prefers-reduced-motion: no-preference)');
   const navLinks=[...links.querySelectorAll('a')];
   const current=navLinks.find(a=>a.pathname===location.pathname&&location.pathname!=='/');
   if(current)current.setAttribute('aria-current','page');
   let scheduled=false;
   function progress(){
     scheduled=false;
     bar.classList.toggle('scrolled',scrollY>20);
     bar.style.setProperty('--read',Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))));
   }
   function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(progress)}}
   addEventListener('scroll',queue,{passive:true});
   addEventListener('resize',queue);
   addEventListener('load',queue);
   progress();
   menu.addEventListener('click',()=>{if(links.classList.contains('show'))navLinks[0].focus()});
   bar.addEventListener('focusout',e=>{if(e.relatedTarget&&!bar.contains(e.relatedTarget))toggle(false)});
   if('IntersectionObserver' in window){
     const appear=new IntersectionObserver(entries=>entries.forEach(entry=>{
       if(!entry.isIntersecting)return;
       appear.unobserve(entry.target);
       if(motion.matches&&entry.boundingClientRect.top>innerHeight*.6)entry.target.classList.add('enter');
     }),{threshold:0.02});
     document.querySelectorAll('.case,.tool,.feature,.brandrow,.heading').forEach(node=>appear.observe(node));
   }
   document.querySelectorAll('.hero,.poster').forEach(area=>{
     const art=area.querySelector('.monument')||area;
     area.addEventListener('pointermove',e=>{
       if(!motion.matches||e.pointerType!=='mouse')return;
       const rect=area.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
       art.style.setProperty('--light',x*100+'% '+y*100+'%');
       if(art!==area){
         art.style.setProperty('--rx',(0.5-y)*9+'deg');
         art.style.setProperty('--ry',(x-0.5)*12+'deg');
       }
     });
     area.addEventListener('pointerleave',()=>['--rx','--ry','--light'].forEach(k=>art.style.removeProperty(k)));
   });
 }
 const dialog=$('#viewer');
 if(dialog && dialog.showModal) {
   document.body.classList.add('enhanced');
   const projects=[...document.querySelectorAll('[data-case]')];
   let position=0;
   const switcher=document.createElement('div');
   switcher.className='switcher';
   switcher.innerHTML='<button type="button" aria-label="Previous project">←</button><span aria-live="polite"></span><button type="button" aria-label="Next project">→</button>';
   const step=amount=>show(projects[(position+amount+projects.length)%projects.length]);
   switcher.firstElementChild.onclick=()=>step(-1);
   switcher.lastElementChild.onclick=()=>step(1);
   dialog.addEventListener('keydown',e=>{
     if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
   });
   const show = link => {
     const note=$('#note'), card=link.closest('.case'), heading=card.querySelector('h3').cloneNode(true);
     const photo=link.querySelector('img');
     $('.viewGrid img').src=photo.src;
     $('.viewGrid img').alt=photo.alt;
     heading.id='work-title';
     dialog.setAttribute('aria-labelledby',heading.id);
     const tag=document.createElement('p');
     tag.className='label';
     tag.textContent=card.querySelector('.caseText p').textContent+' / Concept';
     const active=document.activeElement;
     note.replaceChildren(tag,heading,card.querySelector('details p').cloneNode(true),card.querySelector('details a').cloneNode(true));
     position=projects.indexOf(link);
     note.append(switcher);
     switcher.querySelector('span').textContent=(position+1)+' / '+projects.length+' · '+heading.textContent;
     if(!dialog.open)dialog.showModal();
     else if(switcher.contains(active))active.focus({preventScroll:true});
   };
   document.querySelectorAll('[data-case]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();show(link)}));
   $('.exit').addEventListener('click',()=>dialog.close());
   dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
   if(/^#case-[0-3]$/.test(location.hash))show(document.getElementById(location.hash.slice(1)).parentElement.querySelector('.poster'));
 }
 if($('#share'))$('#share').addEventListener('click',async()=>{
   const url=$('link[rel=canonical]').href;
   if(navigator.share){
     try{await navigator.share({title:document.title,url});return}
     catch(e){if(e.name==='AbortError')return}
   }
   try{await navigator.clipboard.writeText(url);$('#shared').textContent='Link copied.'}
   catch{$('#shared').textContent=url}
 });
 const incoming=new URLSearchParams(location.search);
 const tags=['utm_source','utm_campaign'].filter(k=>/^[a-zA-Z0-9_-]{1,48}$/.test(incoming.get(k)||''));
 if(tags.length)document.querySelectorAll('a[href]').forEach(link=>{
   const url=new URL(link.href);
   if(url.origin!==location.origin || url.pathname!=='/zms/studios/' || url.hash!=='#brief')return;
   tags.forEach(k=>url.searchParams.set(k,incoming.get(k)));
   link.href=url.href;
 });
 const form=$('#contact');
 if(!form)return;
 const params=new URLSearchParams(location.search);
 const offered=params.get('project'), select=$('#kind');
 if([...select.options].some(o=>o.value===offered))select.value=offered;
 const campaign=params.get('utm_campaign');
 const channel=params.get('utm_source');
 const valid = v => v && /^[a-zA-Z0-9_-]{1,48}$/.test(v);
 const source=[channel,campaign].filter(valid).join(' / ');
 const edit=()=>{form.hidden=false;$('#draft').hidden=true;$('#status').textContent='';select.focus()};
 form.addEventListener('submit',e=>{
   e.preventDefault();
   const data=new FormData(form), field=n=>String(data.get(n)||'').trim();
   if(!field('brand')||field('goal').length<10){
     const input=form.elements[!field('brand')?'brand':'goal'];
     input.setCustomValidity('Please add more detail.');input.reportValidity();
     input.addEventListener('input',()=>input.setCustomValidity(''),{once:true});return;
   }
   const subject='Project enquiry — '+field('project')+' / '+field('brand');
   const body=['Hello Zero Minute Studios,','','I would like a quote for '+field('project')+'.','Brand or project — '+field('brand'),'','Brief',field('goal'),'','Timing — '+(field('when')||'Flexible'),'Budget — '+(field('budget')||'Please advise'),'','Please confirm the scope, fee, delivery date and revision rounds.'+(source?'\n\nSource — '+source:'')].join('\r\n');
   $('#body').value=body;
   $('#mail').href='mailto:zerominutestudios@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
   form.hidden=true;$('#draft').hidden=false;$('#body').focus();
 });
 $('#edit').addEventListener('click',edit);
 $('#copy').addEventListener('click',async()=>{
   try{await navigator.clipboard.writeText($('#body').value);$('#status').textContent='Brief copied. Paste it into your email to send.'}
   catch{$('#body').select();$('#status').textContent='Select Copy from your device menu.'}
 });
})();
