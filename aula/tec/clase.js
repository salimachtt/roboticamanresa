/* Pantalla del aula: motor. Los ejercicios están en ejer*.js, hoja.js y bloques.js; las pantallas, en s4, s5 y s6.js. */
'use strict';
const W={},S={};
const h=(t,a,...k)=>{const e=document.createElement(t);
 for(const x in a||{}){const v=a[x];if(v==null||v===false)continue;
  if(x==='class')e.className=v;else if(x==='html')e.innerHTML=v;else if(x==='style')e.style.cssText=v;
  else if(x[0]==='o'&&x[1]==='n')e.addEventListener(x.slice(2),v);
  else if(x==='value'||x==='checked'||x==='disabled'||x==='open')e[x]=v;else e.setAttribute(x,v===true?'':v)}
 for(const c of k.flat(9))if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(c));return e};
/* Como append y replaceChildren, pero saltando los huecos vacíos */
const util=k=>k.flat(9).filter(c=>c!=null&&c!==false&&c!==''&&c!==0);
Element.prototype.mas=function(...k){this.append(...util(k))};Element.prototype.solo=function(...k){this.replaceChildren(...util(k))};
const svg=(vb,inner,a)=>h('span',{class:'dib '+(a&&a.class||''),style:a&&a.style,html:`<svg viewBox="${vb}" preserveAspectRatio="${a&&a.par||"xMidYMid meet"}" ${a&&a.alt?`role="img" aria-label="${a.alt}"`:'aria-hidden="true"'}>${inner}</svg>`});
const IC={
cubo:'<path d="M12 3 4 7.500v9L12 21l8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>',
home:'<path d="M4 11 12 4l8 7M6 10v9h12v-9M10 19v-5h4v5"/>',next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',time:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',
qr:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',ok:'<path d="m5 13 4.5 4.5L19 7"/>',no:'<path d="m7 7 10 10M17 7 7 17"/>',
play:'<path d="M8 5v14l11-7z" fill="currentColor"/>',stop:'<path d="M7 7h10v10H7z" fill="currentColor"/>',again:'<path d="M5 12a7 7 0 1 0 2.2-5.1M5 4v4h4"/>',down:'<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',up:'<path d="m6 14 6-6 6 6"/>',dn:'<path d="m6 10 6 6 6-6"/>',
del:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',copy:'<path d="M8 8h11v11H8zM5 15V5h10"/>',plus:'<path d="M12 5v14M5 12h14"/>',less:'<path d="M5 12h14"/>',bulb:'<path d="M9 18h6M10 21h4M8 14.5a6 6 0 1 1 8 0c-.7.6-1 1.300-1 2v1H9v-1c0-.7-.3-1.400-1-2z"/>',talk:'<path d="M4 5h16v11H10l-4 4v-4H4z"/>',search:'<circle cx="10.500" cy="10.500" r="6"/><path d="m15 15 5 5"/>',list:'<path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01"/>',dice:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.500 8.500h.01M15.500 15.500h.01M12 12h.01"/>',rot:'<path d="M19 12a7 7 0 1 1-2.200-5.100M19 4v4h-4"/>',sound:'<path d="M4 10v4h4l5 4V6L8 10zM16.500 9a4 4 0 0 1 0 6"/>',team:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.300"/><path d="M3 19c0-3.500 2.700-5.500 6-5.500s6 2 6 5.500M16 14c3 0 5 1.700 5 4.500"/>'};
const ic=n=>svg('0 0 24 24',IC[n]||'',{class:'ic'});
/* Botón estándar: texto, acción, icono, clase */
const btn=(t,f,i,c)=>h('button',{type:'button',class:'b '+(c||''),onclick:f},i&&ic(i),t&&h('span',{},t));
const $=(s,e)=>(e||document).querySelector(s);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* Mezcla que nunca deja la lista ya resuelta */
const mix=a=>{if(a.length<2)return a.slice();let r;do r=shuf(a);while(r.every((x,i)=>x===a[i]));return r};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const nf=(x,d=2)=>String(+(+x).toFixed(d));
const voz=t=>{const v=$('#voz');v.textContent='';setTimeout(()=>v.textContent=t,40)};
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
let ST={};try{ST=JSON.parse(sessionStorage.getItem('tec')||'{}')}catch(e){}
const guarda=()=>{try{sessionStorage.setItem('tec',JSON.stringify(ST))}catch(e){}};
const qs=new URLSearchParams(location.search);
if(/^[ep]$/.test(qs.get('k')||''))ST.kit=qs.get('k');
if(qs.has('l'))ST.luz=(qs.get('l')||'').split(',').filter(x=>/^[456]-[012]-[1-6]$/.test(x));
guarda();
const kit=()=>ST.kit==='e'?'e':'p';
/* Opción que cambia según la caja: {e:…,p:…} */
const K=x=>x&&typeof x==='object'&&!Array.isArray(x)&&('e' in x)&&('p' in x)&&Object.keys(x).length===2?x[kit()]:x;

/* Sonido, siempre tras un toque */
let AC;const nota=(f,d=.16,t=0,v=.12,w='triangle')=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;o.type=w;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(AC.destination);o.start(s);o.stop(s+d+.02)}catch(e){}};
const son={ok:()=>{nota(660,.12);nota(880,.2,.1)},no:()=>nota(196,.22),tap:()=>nota(520,.05,0,.05),fin:()=>[523,659,784,1047].forEach((f,i)=>nota(f,.3,i*.13)),alarma:()=>[0,.35,.7].forEach(t=>{nota(880,.18,t,.2);nota(660,.18,t+.17,.2)})};

/* Sesiones */
const FA=['Start','Learn','Practise','Make','Share'],COL={4:'Smart Library',5:'Smart Classroom',6:'Smart Solutions'};
const ses=id=>{const[g,p,s]=id.split('-').map(Number);return(p?TEC.c[g]?.p[p-1]:TEC.c[g]?.x)?.s[s-1]};
const pro=(g,p)=>+p?TEC.c[g].p[p-1]:TEC.c[g].x;
const ids=()=>[4,5,6].flatMap(g=>[...TEC.c[g].x.s.map((s,j)=>`${g}-0-${j+1}`),...TEC.c[g].p.flatMap((p,i)=>p.s.map((s,j)=>`${g}-${i+1}-${j+1}`))]);
let R={},limpiar=[];
const fuera=f=>limpiar.push(f);
const ruta=()=>{const t=/^#3d(?:\/(\w+))?$/.exec(location.hash);if(t)return{t:'3d',m:t[1]||''};const m=/^#([456]-[012]-[1-6])(?:\/([\w]+))?/.exec(location.hash);return m&&ses(m[1])?{id:m[1],p:m[2]||''}:{}};
const ir=x=>{location.hash=x};
const estado=(id,p)=>{const k=id+'/'+p;return ST[k]=ST[k]||{}};
const hecho=(id,p)=>!!(ST[id+'/'+p]&&ST[id+'/'+p].ok);
const pant=id=>(S[id]||[]);
/* Una ventana se enciende al terminar la salida o cuando lo dice el panel */
const luz=id=>hecho(id,'exit')||(ST.luz||[]).includes(id);

function pinta(){
 limpiar.forEach(f=>{try{f()}catch(e){}});limpiar=[];
 R=ruta();const app=$('#app');app.textContent='';
 if(R.t==='3d'){document.body.className='s3';sala(app,R.m);return}
 if(!R.id){document.title='Smart School';document.body.className='casa';app.mas(casa());return}
 const L=pant(R.id),i=R.p?L.findIndex(x=>x.id===R.p):-1,s=ses(R.id);
 if(R.p&&i<0){ir('#'+R.id);return}
 ST.ult=location.hash;guarda();
 document.title=s.t+(i>=0?', '+K(L[i].h):'');
 document.body.className='f'+(i<0?0:FA.indexOf(L[i].f));
 const main=h('main',{id:'m',tabindex:'-1'});
 app.mas(barra(L,i),main,pie(L,i));
 if(i<0)portada(main,L);else pantalla(main,L[i],i);
 main.scrollTop=0;
}
addEventListener('hashchange',()=>{cierraDlg();pinta();$('#m')?.focus({preventScroll:true})});

function barra(L,i){
 const rob=/Spike/i.test(ses(R.id).k);
 return h('header',{class:'top'},
  h('a',{class:'b ico',href:'#','aria-label':'All sessions'},ic('home')),
  h('div',{class:'pasos',role:'navigation','aria-label':'Screens'},
   [{id:'',h:'Start page',f:'Start'},...L].map((x,j)=>h('a',{href:'#'+R.id+(x.id?'/'+x.id:''),class:'paso p'+FA.indexOf(x.f)+(x.id&&hecho(R.id,x.id)?' si':'')+(j===i+1?' aqui':''),'aria-label':K(x.h)+(x.id&&hecho(R.id,x.id)?', done':''),'aria-current':j===i+1?'step':null,title:K(x.h)},h('i')))),
  rob&&h('button',{class:'b kit',type:'button','aria-label':'Change LEGO set. Now: SPIKE '+(kit()==='e'?'Essential':'Prime'),onclick:()=>{ST.kit=kit()==='e'?'p':'e';guarda();pinta()}},kit()==='e'?'Essential':'Prime'),
  h('button',{class:'b ico reloj',type:'button',id:'rel','aria-label':'Timer',onclick:dlgReloj},ic('time'),h('b',{id:'rt'})),
  h('button',{class:'b ico qr',type:'button','aria-label':'Show the QR code of this screen',onclick:dlgQR},ic('qr')),
  document.fullscreenEnabled&&h('button',{class:'b ico full',type:'button','aria-label':'Full screen',onclick:()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})},ic('full')))}
function pie(L,i){
 const a=i<0?null:i===0?'':L[i-1].id,s=L[i+1];
 return h('nav',{class:'pie','aria-label':'Previous and next'},
  i<0?h('a',{class:'b',href:'#'},ic('home'),h('span',{},'School')):h('a',{class:'b',href:'#'+R.id+(a?'/'+a:'')},ic('prev'),h('span',{},'Back')),
  h('span',{class:'cuenta'},i<0?ses(R.id).t:`${i+1} of ${L.length}`),
  s?h('a',{class:'b fuerte',href:'#'+R.id+'/'+s.id},h('span',{},i<0?'Start':'Next'),ic('next')):h('a',{class:'b fuerte',href:'#'},h('span',{},'Finish'),ic('ok')))}

function portada(m,L){
 const s=ses(R.id),[g,p,n]=R.id.split('-');
 m.mas(h('section',{class:'porta'},
  h('div',{class:'cuadro'},escena(R.id)),
  h('div',{class:'ptx'},
   h('p',{class:'mig'},`Grade ${g} · ${pro(g,p).t} · Session ${n}`),
   h('h1',{},s.t),
   h('ul',{class:'metas'},s.g.map(x=>h('li',{},ic('ok'),x))),
   h('ol',{class:'agenda'},L.map((x,i)=>h('li',{class:'p'+FA.indexOf(x.f)},h('a',{href:'#'+R.id+'/'+x.id,class:hecho(R.id,x.id)?'si':''},h('i',{},hecho(R.id,x.id)?ic('ok'):i+1),h('span',{},K(x.h)),x.m&&h('small',{},x.m+' min'))))))))}

function pantalla(m,x,i){
 const st=estado(R.id,x.id),pid=R.id+'/'+x.id;
 const caja=h('div',{class:'caja'});
 m.mas(h('section',{class:'sc sc-'+x.id},
  h('div',{class:'cab'},h('div',{},h('h1',{},K(x.h)),x.p&&h('p',{class:'lead'},K(x.p))),h('span',{class:'fase'},x.f)),caja));
 const L=(x.ws||[x.w]).map(w=>typeof w==='function'?w():K(w)).filter(Boolean);
 const fin=(j,ok=true)=>{const z=st.w=st.w||{};if(ok===!!z[j])return;z[j]=ok;
  const todo=L.every((_,n)=>z[n]);if(todo&&!st.ok){st.ok=1;son.fin();marca(pid);voz('Screen finished')}
  tabs();guarda()};
 const marca=()=>{const a=document.querySelectorAll('.paso')[i+1];a&&a.classList.add('si');const f=$('.pie .fuerte');f&&f.classList.add('salta')};
 let cual=clamp(st.t||0,0,L.length-1);
 const tb=L.length>1?h('div',{class:'tabs',role:'tablist'}):null,cuerpo=h('div',{class:'cuerpo'});
 const tabs=()=>{if(!tb)return;tb.textContent='';L.forEach((w,j)=>tb.mas(h('button',{type:'button',role:'tab',class:'tab'+(st.w&&st.w[j]?' si':''),'aria-selected':String(j===cual),onclick:()=>{cual=j;st.t=j;guarda();mon()}},h('i',{},st.w&&st.w[j]?ic('ok'):j+1),(w[1]&&w[1].n)||'Activity '+(j+1))))};
 const mon=()=>{limpiar.forEach(f=>{try{f()}catch(e){}});limpiar=[];cuerpo.textContent='';tabs();const[n,o]=L[cual],est=(st.d=st.d||{})[cual]=(st.d[cual]||{});
  if(!W[n]){cuerpo.mas(h('p',{},'Missing: '+n));console.error('sin ejercicio',n);return}
  W[n](cuerpo,o||{},{st:est,save:guarda,done:ok=>fin(cual,ok),again:()=>{st.d[cual]={};if(st.w)st.w[cual]=false;tabs();guarda();mon()}})};
 if(tb)caja.mas(tb);caja.mas(cuerpo);mon();
 if(x.n)caja.mas(h('p',{class:'habla'},ic('talk'),h('span',{},K(x.n))));
}

/* Diálogos */
function dlg(t,...k){cierraDlg();const d=h('dialog',{class:'dlg','aria-label':t},h('div',{class:'dt'},h('h2',{},t),h('button',{type:'button',class:'b ico','aria-label':'Close',onclick:cierraDlg},ic('no'))),...k);d.addEventListener('click',e=>{if(e.target===d)cierraDlg()});d.addEventListener('close',()=>d.remove());document.body.mas(d);d.showModal();return d}
function cierraDlg(){document.querySelectorAll('dialog').forEach(d=>{d.close();d.remove()})}
let libQR;
function carga(src){return new Promise((s,n)=>{const e=document.createElement('script');e.src=src;e.onload=s;e.onerror=()=>{e.remove();n(new Error(src))};document.head.mas(e)})}
async function dlgQR(){
 const u=location.origin.replace(/^null$/,'https://roboticamanresa.cat')+location.pathname+(kit()==='e'?'?k=e':'')+location.hash;
 const d=dlg('Open this screen',h('div',{class:'qrz'},'…'),h('p',{class:'qru'},u.replace(/^https?:\/\//,'')));
 try{libQR=libQR||carga('qr.js');await libQR;const q=qrcode(0,'M');q.addData(u);q.make();const n=q.getModuleCount();let s='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))s+=`M${x} ${y}h1v1h-1z`;$('.qrz',d).solo(svg(`-3 -3 ${n+6} ${n+6}`,`<rect x="-3" y="-3" width="${n+6}" height="${n+6}" fill="#fff"/><path d="${s}" fill="#131a3a"/>`,{alt:'QR code'}))}catch(e){libQR=null;$('.qrz',d).textContent='Type the address on your device.'}}

/* Temporizador: sigue al cambiar de pantalla */
const T={fin:0,q:0,id:0};
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function tic(){const s=T.fin?Math.max(0,(T.fin-Date.now())/1000):T.q;const tx=T.fin||T.q?mmss(Math.ceil(s)):'';const r=$('#rt');if(r&&r.textContent!==tx){r.textContent=tx;$('#rel').classList.toggle('va',!!tx)}const g=$('#rg');if(g)g.textContent=tx||'0:00';
 document.querySelectorAll('[data-rel]').forEach(e=>e.textContent=tx?tx:e.dataset.rel);
 if(T.fin&&s<=0){T.fin=0;T.q=0;son.alarma();voz('Time is up');const b=$('#rel');if(b){b.classList.add('ya');setTimeout(()=>b.classList.remove('ya'),6000)}$('#rt')&&($('#rt').textContent='')}}
setInterval(tic,250);
const cuenta=m=>{T.fin=Date.now()+m*60000;T.q=0;nota(1,.01,0,.001);tic()};
function dlgReloj(){
 const x=pant(R.id).find(x=>x.id===R.p),ms=[...new Set([x&&x.m,2,5,10,15,20].filter(Boolean))].sort((a,b)=>a-b);
 dlg('Timer',h('p',{class:'rgr',id:'rg'},'0:00'),h('div',{class:'fila cen'},ms.map(m=>btn(m+' min',()=>cuenta(m),'',x&&m===x.m?'fuerte':''))),
 h('div',{class:'fila cen'},btn('+1 min',()=>{if(T.fin)T.fin+=60000;else T.q+=60;tic()},'plus'),btn('Pause / go',()=>{if(T.fin){T.q=(T.fin-Date.now())/1000;T.fin=0}else if(T.q){T.fin=Date.now()+T.q*1000;T.q=0}tic()},'play'),btn('Stop',()=>{T.fin=0;T.q=0;tic()},'stop')));tic()}

document.addEventListener('keydown',e=>{if(!R.id||e.altKey||e.ctrlKey||e.metaKey||$('dialog'))return;if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||e.target.closest('[data-teclas]'))return;
 const L=pant(R.id),i=L.findIndex(x=>x.id===R.p);if(e.key==='ArrowRight'||e.key==='PageDown'){if(L[i+1])ir('#'+R.id+'/'+L[i+1].id)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){if(i>=0)ir('#'+R.id+(i?'/'+L[i-1].id:''))}});

/* Mensaje de un ejercicio */
const aviso=()=>{const e=h('p',{class:'av',role:'status'});e.di=(t,c)=>{e.className='av '+(c||'');e.textContent='';if(t){e.mas(c&&c.includes('si')?ic('ok'):c&&c.includes('pista')?ic('bulb'):'',h('span',{},t))}if(c&&c.includes('si'))son.ok();else if(c&&c.includes('no'))son.no()};return e};

/* Dibujo de un programa: línea = (>) nivel + letra de categoría + texto con [parámetros] */
const partes=t=>{const raiz=[];const pila=[raiz];let r='';const echa=()=>{if(r)pila[pila.length-1].push(r);r=''};
 for(let i=0;i<t.length;i++){const c=t[i],op=t[i-1]===' '&&t[i+1]===' ';
  if(c==='['){const j=t.indexOf(']',i);echa();pila[pila.length-1].push(h('b',{},t.slice(i+1,j)));i=j}
  else if((c==='<'&&!op)||c==='('){echa();pila.push([])}
  else if(((c==='>'&&!op)||c===')')&&pila.length>1){echa();const k=pila.pop();pila[pila.length-1].push(h('span',{class:c==='>'?'cx':'rv'},k))}
  else r+=c}echa();while(pila.length>1){const k=pila.pop();pila[pila.length-1].push(...k)}return raiz};
const codigo=L=>h('div',{class:'cod',role:'img','aria-label':'Program'},L.map(l=>{const n=/^>*/.exec(l)[0].length;return h('div',{class:'ln',style:`--n:${n}`},h('span',{class:'bk c-'+l[n]},partes(l.slice(n+2))))}));
const tabla=(T,c)=>h('div',{class:'tw'},h('table',{class:'tt '+(c||'')},h('thead',{},h('tr',{},T[0].map(x=>h('th',{},x)))),h('tbody',{},T.slice(1).map(r=>h('tr',{},r.map(x=>h('td',{},x)))))));
const baja=(n,tx,ty)=>{const a=h('a',{href:URL.createObjectURL(tx instanceof Blob?tx:new Blob([tx],{type:ty})),download:n});document.body.mas(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)};
/* Dibujos sencillos para portadas y tarjetas, 200x150 */
const _r=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`,_c=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`,_p=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`,_l=(d,w=4,c='#131a3a')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const _N='#131a3a',_Y='#ffd23f',_B='#8ccbee',_G='#8fd3a2',_O='#ff9f73',_L='#b9a2ea',_R='#ff8a80',_W='#fff';
const _rob=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${_r(0,14,64,30,_Y,6)}${_r(10,0,40,18,_W,4,`stroke="${_N}" stroke-width="3"`)}${_c(22,9,3,_N)}${_c(38,9,3,_N)}${_c(14,46,10,_N)}${_c(50,46,10,_N)}${_c(14,46,4,_W)}${_c(50,46,4,_W)}</g>`;
const _per=(x,y,c,p='#8a5a3c',t='#f2c9a5')=>`<g transform="translate(${x} ${y})">${_p('M-20 60c0-24 9-34 20-34s20 10 20 34z',c)}${_c(0,12,13,t)}${_p('M-14 11C-14-6 14-6 14 11c-6-7-20-7-28 0z',p)}</g>`;
const _suelo=_r(0,128,200,22,'#131a3a14');
const DB={
libros:_suelo+_r(38,52,22,76,_R,3)+_r(62,40,18,88,_B,3)+_r(82,58,26,70,_G,3)+_r(110,46,20,82,_Y,3)+`<g transform="rotate(14 146 128)">${_r(136,56,22,72,_L,3)}</g>`+_r(42,62,14,5,_W)+_r(66,50,10,5,_W)+_r(86,70,18,5,_W)+_l('M20 128h160'),
lupa:_suelo+_r(34,30,92,100,_W,6,`stroke="${_N}" stroke-width="4"`)+_l('M48 50h62M48 66h44M48 82h56M48 98h30',5,'#b8c4da')+`<g transform="rotate(-42 132 84)">${_r(126,100,12,44,_O,6)}</g>`+_c(128,72,28,'#d9f1ffcc',`stroke="${_N}" stroke-width="7"`),
tabla:_suelo+_r(28,28,144,98,_W,6,`stroke="${_N}" stroke-width="4"`)+_r(30,30,140,20,_Y)+_r(30,74,140,24,'#cfe9fb')+_l('M30 50h140M30 74h140M30 98h140M76 30v94M124 30v94',3)+_c(148,62,6,_R)+_c(148,86,6,_B)+_c(148,110,6,_G),
formas:_suelo+_r(52,60,62,62,_B,6)+_c(118,62,34,_Y)+_p('M128 122 156 74 184 122z',_R)+_l('M46 54h8M46 54v8M120 128h-8',3),
bloques:_suelo+_r(40,26,96,24,'#ffd75e',7)+_r(40,54,120,24,'#ffc77d',7)+_r(40,78,12,44,'#ffc77d')+_r(56,82,92,20,'#d3bdff',6)+_r(40,106,120,18,'#ffc77d',7)+_c(150,38,9,_G),
quiz:_suelo+_r(30,24,140,102,_W,8,`stroke="${_N}" stroke-width="4"`)+_p('M50 40h64a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H74l-12 12V74H50z',_B)+_r(50,96,42,20,_G,6)+_r(106,96,42,20,_R,6)+_l('M64 50h42M64 62h28',4,_W),
lectores:_suelo+_per(62,66,_G)+_per(140,66,_L,'#2c2233','#c98f63')+_r(80,84,42,30,_W,4,`stroke="${_N}" stroke-width="3"`)+_l('m91 99 7 7 14-15',5,'#1f7a45'),
robot:_suelo+_rob(62,72,1.2)+_l('M20 128h160'),
estante:_suelo+_rob(18,88,.8)+_r(108,36,24,92,_R,3)+_r(136,36,24,92,_B,3)+_r(164,36,24,92,_G,3)+_l('M76 122h22',4)+_p('m96 114 12 8-12 8z',_N),
color:_suelo+_rob(24,82,.95)+_r(118,60,44,58,_B,6,`stroke="${_N}" stroke-width="4"`)+_p('M84 104 118 72v40z','#fff6cf')+_r(140,44,38,50,_R,6,'transform="rotate(12 159 69)"'),
cartel:_suelo+_p('M44 96 100 74l58 22-56 24z','#cfd8e8')+_r(66,34,70,52,_Y,6,`stroke="${_N}" stroke-width="4"`)+_c(92,58,13,_W,`stroke="${_N}" stroke-width="4"`)+_l('m102 68 12 11',6),
grafico:_suelo+_l('M36 24v102h132')+_r(52,78,22,48,_B,3)+_r(84,52,22,74,_Y,3)+_r(116,90,22,36,_G,3)+_r(146,36,18,90,_O,3),
feria:_suelo+_p('M30 58h140l-12-26H42z',_R)+_p('M65 58h35V32H71zM135 58h35l-12-26h-29z',_W)+_r(36,58,128,70,_W,0,`stroke="${_N}" stroke-width="4"`)+_rob(68,80,.8)+_l('M20 18l10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10',3,_L),
regla:_suelo+_r(24,92,152,26,_Y,4,`stroke="${_N}" stroke-width="3"`)+_l('M40 92v12M56 92v8M72 92v12M88 92v8M104 92v12M120 92v8M136 92v12M152 92v8',3)+_p('M50 30h56v52H50z',_W,`stroke="${_N}" stroke-width="4"`)+_r(70,46,16,36,_B)+_l('M118 32v48M112 38l6-6 6 6M112 74l6 6 6-6',3),
aula3d:_suelo+_p('M40 104 104 74l60 26-64 32z','#cfe9fb')+_p('M40 104V52l64-28v50z',_W,`stroke="${_N}" stroke-width="3"`)+_p('M104 24l60 26v50l-60-26z','#eef4fb',`stroke="${_N}" stroke-width="3"`)+_p('M58 96V66l14-6v30z',_O),
dinero:_suelo+_r(40,30,84,96,_W,6,`stroke="${_N}" stroke-width="4"`)+_l('M54 50h34M54 66h26M54 82h34M54 104h22',4,'#b8c4da')+_l('M98 50h12M98 66h12M98 82h12',4)+_c(138,102,24,_Y,`stroke="${_N}" stroke-width="4"`)+_l('M146 92c-10-6-18 0-18 10s8 16 18 10M122 98h14M122 106h14',3.5),
lampara:_suelo+_p('M70 56 40 128h120L130 56z','#fff6cfcc')+_l('M100 14v20',4)+_p('M66 58c0-16 15-26 34-26s34 10 34 26z',_O)+_c(100,60,9,_Y),
voz:_suelo+_per(54,66,_B)+_p('M88 28h84a10 10 0 0 1 10 10v36a10 10 0 0 1-10 10h-60l-20 16V38a10 10 0 0 1-4-10z',_W,`stroke="${_N}" stroke-width="4"`)+_l('M104 48h62M104 64h40',5,_L),
sensor:_suelo+_r(26,56,48,52,_W,8,`stroke="${_N}" stroke-width="4"`)+_c(40,82,8,_N)+_c(60,82,8,_N)+_l('M86 70c6 7 6 17 0 24M98 62c11 12 11 28 0 40M110 54c16 17 16 39 0 56',4,_B)+_per(152,64,_G),
puerta:_suelo+_r(56,26,70,102,_N,4)+_r(62,32,58,96,'#ffe9b0')+_p('M62 32 92 44v90l-30-6z',_O)+_c(85,86,3.5,_N)+_per(152,66,_L,'#2c2233','#c98f63')+_r(74,8,34,14,_Y,4,`stroke="${_N}" stroke-width="3"`),
pixel:_suelo+[0,1,2,3,4].map(y=>[0,1,2,3,4].map(x=>_r(56+x*18,24+y*20,16,18,['01010','01010','00000','10001','01110'][y][x]==='1'?_Y:'#dfe5f0',3)).join('')).join(''),
carta:_suelo+_r(40,40,104,72,_W,6,`stroke="${_N}" stroke-width="4"`)+_l('M42 46l50 36 50-36')+_r(112,84,52,34,_Y,5,`stroke="${_N}" stroke-width="3"`)+_l('M122 96h30M122 106h18',4),
engranes:_suelo+_rob(20,84,.8)+_r(92,34,82,92,_W,5,`stroke="${_N}" stroke-width="4"`)+_r(104,86,26,40,_O)+_r(140,48,22,18,_B,3)+_l('m104 50 6 6 11-12',5,'#1f7a45'),
datos:_suelo+_per(50,66,_O)+_r(82,36,72,90,_W,6,`stroke="${_N}" stroke-width="4"`)+_l('m94 58 5 5 9-10m-14 26 5 5 9-10m-14 26 5 5 9-10',4,'#1f7a45')+_l('M118 58h24M118 79h24M118 100h18',4,'#b8c4da'),
calor:_suelo+[0,1,2,3].map(y=>[0,1,2,3].map(x=>_r(44+x*30,26+y*26,27,23,[['#c9ecd3','#ffe9a8','#ff9c91','#c9ecd3'],['#ffe9a8','#ff9c91','#ff9c91','#ffe9a8'],['#c9ecd3','#ffe9a8','#ff9c91','#c9ecd3'],['#c9ecd3','#c9ecd3','#ffe9a8','#c9ecd3']][y][x],4)).join('')).join(''),
mandos:_suelo+_r(30,26,140,100,_W,8,`stroke="${_N}" stroke-width="4"`)+_l('M50 52h100M50 76h100M50 100h100',6,'#dfe5f0')+_c(122,52,9,_Y,`stroke="${_N}" stroke-width="3"`)+_c(76,76,9,_B,`stroke="${_N}" stroke-width="3"`)+_c(104,100,9,_R,`stroke="${_N}" stroke-width="3"`),
balanza:_suelo+_l('M100 26v98M70 126h60M48 48l104-12',5)+_p('M26 84h44c0 14-44 14-44 0z',_B)+_p('M130 72h44c0 14-44 14-44 0z',_Y)+_l('M48 48 28 84M48 48l20 36M152 36l-20 36M152 36l20 36',2.5),
idea:_suelo+_c(100,62,34,_Y,`stroke="${_N}" stroke-width="4"`)+_r(86,96,28,20,'#cfd8e8',4,`stroke="${_N}" stroke-width="3"`)+_l('M90 66l7 8 14-18M100 10v8M50 62h8M142 62h8M64 26l6 6M136 26l-6 6',4),
umbral:_suelo+_l('M30 126V28M30 126h146',4)+_p('M34 122c24-4 36-70 66-70s44 66 72 70z','#cfe9fb')+_l('M100 30v94',4,'#d9483c')+_c(100,52,7,'#d9483c'),
pieza:_suelo+_r(36,62,128,40,_B,20,`stroke="${_N}" stroke-width="4"`)+_c(64,82,10,_W,`stroke="${_N}" stroke-width="4"`)+_c(100,82,10,_W,`stroke="${_N}" stroke-width="4"`)+_c(136,82,10,_W,`stroke="${_N}" stroke-width="4"`)+_l('M64 44h36M64 38v12M100 38v12',3),
prueba:_suelo+_rob(22,84,.8)+_r(96,30,76,96,_W,6,`stroke="${_N}" stroke-width="4"`)+[0,1,2,3,4].map(i=>_c(114,46+i*16,5,i===2?_R:_G)+_l(`M126 ${46+i*16}h32`,4,'#b8c4da')).join('')};
const dib=(n,c)=>svg('0 0 200 150',DB[n]||DB.robot,{class:c||''});
const ESC={'4-0-1':'tabla','4-0-2':'grafico','5-0-1':'tabla','5-0-2':'grafico','6-0-1':'tabla','6-0-2':'grafico','4-1-1':'lupa','4-1-2':'tabla','4-1-3':'formas','4-1-4':'quiz','4-1-5':'lectores','4-2-1':'robot','4-2-2':'estante','4-2-3':'color','4-2-4':'cartel','4-2-5':'prueba','4-2-6':'feria','5-1-1':'regla','5-1-2':'aula3d','5-1-3':'dinero','5-1-4':'lampara','5-1-5':'voz','5-2-1':'sensor','5-2-2':'puerta','5-2-3':'pixel','5-2-4':'carta','5-2-5':'engranes','5-2-6':'feria','6-1-1':'lupa','6-1-2':'datos','6-1-3':'calor','6-1-4':'mandos','6-1-5':'balanza','6-2-1':'idea','6-2-2':'umbral','6-2-3':'pieza','6-2-4':'prueba','6-2-5':'grafico','6-2-6':'feria'};
const escena=id=>dib(ESC[id]);
/* El edificio: cada ventana es una sesión y se enciende al terminarla */
function casa(){
 const T=ids(),on=T.filter(luz).length;
 const pl=g=>h('section',{class:'planta pl'+g,'aria-label':'Grade '+g},h('div',{class:'rot'},h('b',{},'Grade '+g),h('h2',{},COL[g]),h('p',{},{4:'Helps every reader find a book.',5:'Saves energy and sends messages.',6:'Finds real problems and solves them.'}[g])),
  h('div',{class:'alas'},[TEC.c[g].x,...TEC.c[g].p].map((p,i)=>h('div',{class:'ala'+(i?'':' xl')},h('p',{},i?p.t:'Excel Lab'),h('div',{class:'vens'},p.s.map((s,j)=>{const id=`${g}-${i}-${j+1}`,o=luz(id);return h('a',{href:'#'+id,class:'ven'+(o?' on':''),title:s.t,'aria-label':`Session ${j+1}: ${s.t}${o?', done':''}`},h('span',{},j+1))}))))));
 const m=/^#([\d-]+)/.exec(ST.ult||'');
 return h('main',{class:'esc',id:'m',tabindex:'-1'},h('div',{},h('div',{class:'tit'},h('h1',{},'Smart School'),h('p',{},on?`${on} of ${T.length} windows are on. Finish a session to turn on its light.`:'Three floors, six projects. Finish a session to turn on its window.'),h('a',{class:'b sala3',href:'#3d'},ic('cubo'),h('span',{},'3D Room'))),
  svg('0 0 1000 70',`<path d="M8 68 60 14h880l52 54z" fill="#ff9f73" stroke="#131a3a" stroke-width="4" stroke-linejoin="round"/><path d="M430 14v-8h140v8M700 14v-10h26v10" fill="#fff" stroke="#131a3a" stroke-width="4"/><path d="M440 41h120" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`,{class:'tejado',par:'none'}),
  [6,5,4].map(pl),h('div',{class:'suelo'}),
  m&&ses(m[1])&&h('div',{class:'fila acc'},h('a',{class:'b fuerte',href:ST.ult},ic('play'),h('span',{},'Continue: '+ses(m[1]).t)),btn('Start a new visit',()=>{const k=ST.kit,l=ST.luz;ST={};if(k)ST.kit=k;if(l)ST.luz=l;guarda();pinta()},'again'))))}
