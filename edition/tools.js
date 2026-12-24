(() => {
 'use strict';
 const get=id=>document.getElementById(id);
 function download(file,type,data){
   const url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');
   a.href=url;a.download=file;document.body.appendChild(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(url),60000);
 }
 if(get('palette')){
   const color=get('color'),hex=get('hex'), svg=get('svg'), css=get('css');
   let code='';
   const rgb=h=>h.slice(1).match(/../g).map(s=>parseInt(s,16)/255);
   const lum=h=>rgb(h).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
   const ink=h=>lum(h)>.17912878475?'#000000':'#FFFFFF';
   const hue=([r,g,b])=>{
     const hi=Math.max(r,g,b),d=hi-Math.min(r,g,b);
     if(!d)return 250;
     return 60*((hi===r?(g-b)/d:hi===g?2+(b-r)/d:4+(r-g)/d)+6)%360;
   };
   function hsl(h,s,l) {
     const part=n=>{const k=(n+h/30)%12;return Math.round(255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};
     return ('#'+part(0)+part(8)+part(4)).toUpperCase();
   }
   function draw(){
     const key=hex.value.trim().toUpperCase();
     const invalid=!/^#[0-9A-F]{6}$/.test(key);
     svg.disabled=css.disabled=invalid;
     hex.setAttribute('aria-invalid',String(invalid));
     get('warning').textContent=invalid?'Enter a six-digit hex code, such as #345EFF.':'';
     if(invalid)return;
     color.value=key;
     const h=hue(rgb(key)),h2=(h+Number(get('style').value))%360;
     const stops=[hsl(h,.28,.11),hsl(h,.32,.32),key,hsl(h2,.74,.72),hsl(h2,.39,.96)];
     const word=(get('word').value.trim()||'Your brand').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
     const size=Math.min(96,Math.floor(860/Math.max(1,Array.from(get('word').value.trim()||'Your brand').length)));
     const view='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 580" width="1000" height="580" role="img" aria-label="Brand palette" font-family="Arial,sans-serif"><rect width="1000" height="380" fill="'+key+'"/><text x="54" y="69" font-size="22" letter-spacing="5" fill="'+ink(key)+'">COLOUR SYSTEM</text><text x="50" y="249" font-size="'+size+'" font-weight="bold" fill="'+ink(key)+'">'+word+'</text>'+stops.map((s,i)=>'<rect x="'+i*200+'" y="380" width="200" height="200" fill="'+s+'"/><text x="'+(24+i*200)+'" y="550" fill="'+ink(s)+'" font-family="monospace" font-size="26">'+s+'</text>').join('')+'</svg>';
     get('palette').innerHTML=view;
     get('swatches').replaceChildren(...stops.map(s=>{const b=document.createElement('span');b.textContent=s;return b}));
     get('contrast').textContent='Wordmark contrast '+((Math.max(lum(ink(key)),lum(key))+.05)/(Math.min(lum(ink(key)),lum(key))+.05)).toFixed(2)+':1 with '+(ink(key)==='#000000'?'black':'white')+' text.';
     const names=['ink','shade','brand','accent','paper'];
     code=':root {\n'+stops.map((s,i)=>'  --'+names[i]+': '+s+';\n  --on-'+names[i]+': '+ink(s)+';').join('\n')+'\n}\n';
   }
   color.oninput=()=>{hex.value=color.value.toUpperCase();draw()};
   hex.oninput=get('style').onchange=get('word').oninput=draw;
   svg.onclick=()=>download('brand-palette.svg','image/svg+xml',get('palette').innerHTML);
   css.onclick=()=>download('brand-tokens.css','text/css',code);
   draw();
 }
 if(get('date')){
   const day=86400000, date=get('date'), mode=get('mode'), tasks=get('tasks');
   const now=new Date(),today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
   const iso=ms=>new Date(ms).toISOString().slice(0,10);
   const compact=ms=>iso(ms).replaceAll('-','');
   date.value=iso(today+10*day);
   const types={
     product:['Confirm available stock and dispatch times.','Shoot the product in use and a detail close-up.','Check shipping costs and the returns link.','Verify inventory and publish the product page.','Check fulfilment and reply to delivery questions.'],
     digital:['Confirm formats, file sizes and licence terms.','Show a real page or a short walkthrough.','Open the delivered file on a second device.','Publish the download page and share a working sample.','Check access issues and send missing download instructions.'],
     service:['Decide on capacity, inclusions and revision limits.','Prepare a sample deliverable and a short process note.','Send a test enquiry and verify where it arrives.','Open enquiries and share the sample with your audience.','Review briefs and confirm next steps with each lead.']
   };
   let list=[];
   function plan(){
     const selected=date.valueAsNumber,invalid=!date.checkValidity()||!Number.isFinite(selected);
     get('csv').disabled=get('ics').disabled=invalid;
     get('warning').textContent=invalid?'Choose a valid launch date.':'';
     if(invalid){tasks.replaceChildren();return}
     const t=types[mode.value];
     list=['Write one line describing who this is for and why.',t[0],'Choose the price and a single next step.',t[1],'Draft the page headline, benefits and proof.','Write answers to three common objections.',t[2],'Check the page and contact details on a phone.','Prepare the announcement and one reminder.','Review links and schedule the launch post.',t[3],t[4],'Collect questions and update the FAQ.','Record visits, enquiries and orders. Pick one improvement.'].map((task,i)=>({when:selected+(i-10)*day,task}));
     tasks.replaceChildren(...list.map(({when,task},i)=>{
       const row=document.createElement('li'), time=document.createElement('time'),body=document.createElement('span');
       time.dateTime=iso(when);
       time.textContent=new Date(when).toLocaleDateString('en-GB',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
       body.textContent=(i===10?'Launch day · ':'')+task; row.append(time,body);return row;
     }));
   }
   date.oninput=mode.onchange=plan;plan();
   get('csv').onclick=()=>download('launch-plan.csv','text/csv;charset=utf-8','Date,Day,Task,Status\r\n'+list.map(({when,task},i)=>iso(when)+','+(i-10)+',"'+task+'",To do').join('\r\n'));
   get('ics').onclick=()=>{
     const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
     const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ZMS//Launch Calendar//EN','CALSCALE:GREGORIAN'];
     list.forEach(({when,task},i)=>lines.push('BEGIN:VEVENT','UID:'+mode.value+'-'+date.value+'-'+i+'@zmshub.github.io','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+compact(when),'DTEND;VALUE=DATE:'+compact(when+day),'SUMMARY:'+(i===10?'Launch day - ':'')+task.replaceAll(',', '\\,'),'END:VEVENT'));
     lines.push('END:VCALENDAR');
     download('launch-plan.ics','text/calendar;charset=utf-8',lines.map(s=>s.replace(/(.{72})(?=.)/g,'$1\r\n ')).join('\r\n')+'\r\n');
   };
 }
 if(get('calc')){
   const calc=get('calc'), out=get('estimate');
   function update(){
     if(!calc.checkValidity()){out.textContent='Check the amounts. Hours use quarter-hour steps and contingency is between 0 and 100%.';return}
     const num=id=>get(id).valueAsNumber;
     const labour=Math.round(Math.round(num('rate')*100)*num('hours'));
     const reserve=Math.round(labour*Math.round(num('buffer')*10)/1000);
     const expenses=Math.round(num('expense')*100);
     const fmt=new Intl.NumberFormat('en-IN',{style:'currency',currency:get('currency').value});
     out.innerHTML='<span class="estimateLabel">Project estimate</span><h2></h2>';
     out.querySelector('h2').textContent=get('project').value.trim()||'Untitled project';
     for(const [label,value] of [['Labour · '+num('hours')+' h',labour],['Contingency · '+num('buffer')+'%',reserve],['Expenses',expenses],['Total',labour+reserve+expenses]]){
       const row=document.createElement('p'),b=document.createElement('b');
       b.textContent=fmt.format(value/100);
       if(label==='Total')row.className='total';
       row.append(label,b);out.appendChild(row);
     }
     const fine=document.createElement('p');fine.textContent=get('currency').value+' · Estimate only. Taxes excluded.';out.appendChild(fine);
   }
   calc.oninput=calc.onchange=update;
   calc.onsubmit=e=>{e.preventDefault();update();window.print()};update();
 }
})();
