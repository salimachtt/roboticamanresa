{
// Dades de contacte. El formulari s'envia a CORREO.
const TELEFONO='34623955828', CORREO='salimachtibateso@gmail.com';
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const brick=(x,y,n,c,d)=>`<g transform="translate(${x} ${y})">${Array.from({length:n},(_,i)=>`<rect x="${i*24+5}" y="-6" width="14" height="7" rx="2" fill="${c}"/>`).join('')}<rect width="${n*24}" height="28" rx="2" fill="${c}"/><rect y="21" width="${n*24}" height="7" rx="2" fill="${d}"/></g>`;
// pista de ball
$('far').innerHTML=[[-330,4],[-170,6],[0,5],[150,7],[650,7],[800,5],[960,6],[1120,4]].map(([x,h],i)=>`<g class="eq" style="--d:${i*-.23}s">${Array.from({length:h},(_,k)=>brick(x,264-k*28,4,'#f2b400','#e0a200')).join('')}</g>`).join('');
const COL=['#eea78c','#ffd426','#74b3ca','#fff','#96d1aa','#ffd426'];
$('tiles').innerHTML=Array.from({length:60},(_,i)=>`<rect x="${-740+i*40}" y="292" width="38" height="13" rx="4" fill="${COL[i%6]}"/>`).join('');
const tiles=[...$('tiles').children];
const pal=(x,n,c,d,h)=>`<g data-x="${x}"><g transform="translate(${x} ${292-h})"><g transform="scale(1.25)">${Array.from({length:n},(_,i)=>`<rect x="${i*24+5}" y="-6" width="14" height="8" rx="2" fill="${c}"/>`).join('')}<rect width="${n*24}" height="${h/1.25}" rx="5" fill="${c}"/><rect y="${h/1.25-7}" width="${n*24}" height="7" rx="3" fill="${d}"/><g transform="translate(${n*12} ${h/2.5-4})"><circle cx="-10" r="6" fill="#fff"/><circle cx="10" r="6" fill="#fff"/><circle cx="-9" cy="1" r="3" fill="#453f4f"/><circle cx="11" cy="1" r="3" fill="#453f4f"/><path d="M-6 10q6 7 12 0" fill="none" stroke="#453f4f" stroke-width="2.5" stroke-linecap="round"/></g></g></g></g>`;
$('pals').innerHTML=pal(200,2,'#eea78c','#d98a6c',44)+pal(290,3,'#96d1aa','#72b58a',58)+pal(560,2,'#74b3ca','#5b9cb4',64)+pal(646,3,'#eea78c','#d98a6c',46)+pal(60,3,'#fff','#e2dccf',52)+pal(800,2,'#eea78c','#d98a6c',56)+pal(-80,2,'#74b3ca','#5b9cb4',46)+pal(920,3,'#96d1aa','#72b58a',48);
const pals=[...$('pals').children];
$('notes').innerHTML=[[250,150],[330,90],[590,80],[680,140],[120,120],[830,110]].map(([x,y],i)=>`<g class="nota" style="--d:${i*-.7}s"><path d="M${x} ${y}v-28l20-5v26" fill="none" stroke="${['#eea78c','#74b3ca','#fff'][i%3]}" stroke-width="4.5"/><ellipse cx="${x-5}" cy="${y}" rx="7" ry="5.5" fill="${['#eea78c','#74b3ca','#fff'][i%3]}"/><ellipse cx="${x+15}" cy="${y-6}" rx="7" ry="5.5" fill="${['#eea78c','#74b3ca','#fff'][i%3]}"/></g>`).join('');
const ulls={feliz:['.....','.#.#.','.....','#...#','.###.'],guiño:['.....','.#.##','.....','#...#','.###.'],oh:['.#.#.','.....','.###.','.#.#.','.###.'],riu:['.#.#.','#.#.#','.....','#####','.###.'],estrella:['#...#','.#.#.','.....','#####','.###.']};
const mira=f=>$('mx').innerHTML=ulls[f].map((r,y)=>[...r].map((c,x)=>`<rect x="${425+x*14.4}" y="${88+y*10}" width="12" height="8" rx="2" fill="${c=='#'?'#ffd426':'#6d7a94'}"/>`).join('')).join('');
const S=Math.sin,A=Math.abs,ballar={ // t: segons des de l'inici del pas
 res:t=>({la:28+16*S(t*5),le:35+22*S(t*5),ra:-28+16*S(t*5),re:-35+22*S(t*5),tors:4*S(t*5),cap:-7*S(t*5),y:-7*A(S(t*5)),lt:5*S(t*5),rt:5*S(t*5),ls:0,rs:0,gir:0,sx:1}),
 brac:t=>({la:150+28*S(t*9),le:25*S(t*9),ra:-150+28*S(t*9),re:25*S(t*9),tors:9*S(t*9),cap:12*S(t*9),y:-9*A(S(t*9)),lt:12,rt:-12,ls:-12,rs:12,gir:0,sx:1}),
 gira:t=>({la:95,le:20,ra:-95,re:-20,tors:0,cap:0,y:-6,lt:0,rt:0,ls:0,rs:0,gir:0,sx:Math.cos(t*Math.PI*2/.85)}),
 salta:t=>{const u=A(S(t*4.4));return{la:60+95*u,le:10,ra:-60-95*u,re:-10,tors:0,cap:6*S(t*9),y:-46*u,lt:42*u,rt:-42*u,ls:-70*u,rs:70*u,gir:0,sx:1}},
 robot:t=>{const q=Math.floor(t*3.2)%2;return{la:90,le:q?90:-90,ra:-90,re:q?90:-90,tors:q?6:-6,cap:q?-16:16,y:0,lt:q?14:0,rt:q?0:-14,ls:q?-14:0,rs:q?0:14,gir:0,sx:1}},
 cap:t=>({la:125,le:-60,ra:-125,re:60,tors:0,cap:0,y:0,lt:48*S(t*8),rt:-48*S(t*8),ls:-30,rs:30,gir:180,sx:Math.cos(Math.max(0,t-.5)*5.5)})};
const cares={brac:'riu',gira:'oh',salta:'estrella',robot:'guiño',cap:'oh'};
let pas='res',ini=0,ara=ballar.res(0),festa=false,visible=true,ultim=0,torn=0;
const posa=(i,a,x,y)=>$(i).setAttribute('transform',`rotate(${a.toFixed(1)} ${x} ${y})`);
const pinta=o=>{$('ball').setAttribute('transform',`translate(460 ${184+o.y}) rotate(${o.gir}) scale(${A(o.sx)<.08?.08:o.sx} 1) translate(-460 -184)`);
 posa('tors',o.tors,460,226);posa('cap',o.cap,460,150);posa('la',o.la,414,168);posa('le',o.le,414,198);posa('ra',o.ra,506,168);posa('re',o.re,506,198);posa('lt',o.lt,438,222);posa('ls',o.ls,438,258);posa('rt',o.rt,482,222);posa('rs',o.rs,482,258);
 $('ombra').setAttribute('rx',70+o.y*.7)};
const quadre=t=>{if(!visible)return;requestAnimationFrame(quadre);const dt=Math.min(.05,(t-ultim)/1000);ultim=t;const m=ballar[pas]((t-ini)/1000),k=1-Math.exp(-dt*(pas=='robot'?26:15));
 for(const x in m)ara[x]=x=='sx'&&pas!='res'?m[x]:ara[x]+(m[x]-ara[x])*k;pinta(ara);
 pals.forEach((g,i)=>g.setAttribute('transform',`translate(0 ${(-A(S(t/1000*(pas=='res'?2.6:4.6)+i*.8))*(pas=='res'?7:24)).toFixed(1)})`));
 const n=Math.floor(t/(pas=='res'?700:220));if(n!=torn){torn=n;tiles.forEach((r,i)=>r.setAttribute('fill',COL[(i*(pas=='res'?1:5)+n)%6]))}};
const bots=[...$('prog').children],marca=m=>bots.forEach(b=>b.classList.toggle('on',b.dataset.m==m));
mira('feliz');pinta(ara);
if(!still)new IntersectionObserver(([e])=>{const v=e.isIntersecting;if(v&&!visible||v&&!ultim){visible=true;ultim=performance.now();requestAnimationFrame(quadre)}else if(!v)visible=false}).observe($('scene'));
let espera;const fes=(m,ms)=>new Promise(ok=>{clearTimeout(espera);pas=m;ini=performance.now();marca(m);mira(cares[m]||'feliz');if(still)pinta(m=='gira'?ballar.brac(.1):ballar[m](.2));espera=setTimeout(ok,ms)});
const para=()=>{pas='res';ini=performance.now();marca('');mira('feliz');if(still)pinta(ballar.res(0))};
const confeti=()=>{if(still)return;const h=document.querySelector('.hero'),y=$('scene').getBoundingClientRect().top-h.getBoundingClientRect().top;for(let i=0;i<34;i++){const e=document.createElement('i');e.className='pz';e.style.cssText=`left:${Math.random()*100}%;top:${y}px;background:${['#eea78c','#74b3ca','#74b3ca','#fff','#eea78c','#a7d4e4'][i%6]}`;h.append(e);e.animate([{transform:'translateY(0) rotate(0)',opacity:0},{opacity:1,offset:.1},{transform:`translate(${Math.random()*120-60}px,${$('scene').clientHeight*.8}px) rotate(${500+Math.random()*500}deg)`,opacity:.2}],{duration:1500+Math.random()*1500,delay:Math.random()*900,fill:'backwards'}).onfinish=()=>e.remove()}};
$('prog').addEventListener('click',async e=>{const m=e.target.dataset.m;if(!m||festa)return;await fes(m,2600);para()});
$('run').onclick=async()=>{if(festa)return;festa=true;$('run').disabled=true;confeti();for(const b of bots)await fes(b.dataset.m,b.dataset.m=='cap'?2700:1900);confeti();para();festa=false;$('run').disabled=false;$('run').textContent='Una altra vegada!'};
// cotxe
const C=['#ffd426','#eea78c','#fff','#ffd426','#eea78c','#fff'];
const PANT={be:['.....','.#.#.','.....','#...#','.###.'],rapid:['##.##','##.##','.....','.###.','.###.'],reves:['#...#','.#.#.','#...#','.....','#####'],llums:['.#.#.','#####','.#.#.','.....','.###.'],hola:['.#.#.','#.#.#','.....','#####','.###.']};
const pant=k=>`<g class="ex c-${k}">${PANT[k].map((f,y)=>[...f].map((c,x)=>`<rect x="${-24+x*10}" y="${-19+y*7.6}" width="8" height="6" rx="1.500" fill="${c=='#'?(k=='llums'?'#eea78c':'#ffd426'):'#6d7a94'}"/>`).join('')).join('')}</g>`;
$('cotxe').innerHTML=`<rect x="-134" y="108" width="290" height="24" rx="8" fill="#b9c3d6"/><path class="via" d="M-126 120H148" stroke="#fff" stroke-width="5" stroke-dasharray="26 24"/>
<g class="ratlla" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M-138-30h34M-140 0h22M-134-62h40"/></g>
<path class="llum" d="M114 40 164 14V96L114 62z" fill="#ffe98a"/>
<g class="bot"><g transform="translate(-14 -66) scale(1.25)"><g class="nen"><path d="M0-14v-6" stroke="#fff" stroke-width="3"/><circle cy="-22" r="4" fill="#eea78c"/><rect x="-18" y="-15" width="36" height="36" rx="6" fill="#fff"/><rect x="-13" y="-10" width="26" height="19" rx="3" fill="#56627a"/><path d="M-9-6h5v5h-5zM4-6h5v5H4zM-6 2H6v3H-6z" fill="#ffd426"/></g></g>
<path d="M-104 34V2M-116-4h36" fill="none" stroke="#74b3ca" stroke-width="13" stroke-linecap="round"/>
<rect x="-72" y="-46" width="116" height="84" rx="14" fill="#fff"/><rect x="-46" y="-34" width="64" height="47" rx="6" fill="#56627a"/><g transform="translate(-14 -8)">${['be','rapid','reves','llums','hola'].map(pant).join('')}</g><path d="M-72 20H44V38H-72z" fill="#eea78c"/>
<rect x="-116" y="30" width="232" height="46" rx="12" fill="#ffd426"/><path d="M-116 64h232q0 12-12 12h-208q-12 0-12-12z" fill="#e0a200"/><g fill="#e0a200"><circle cx="-22" cy="48" r="6"/><circle cy="48" r="6"/><circle cx="22" cy="48" r="6"/></g><path d="M60 22h14v8H60zM82 22h14v8H82z" fill="#ffd426"/>
<rect x="104" y="40" width="16" height="22" rx="6" fill="#fff"/><rect x="-122" y="40" width="12" height="20" rx="5" fill="#d98a6c"/></g>
<g transform="translate(-66 78)"><circle r="32" fill="#56627a"/><g class="rod"><circle r="20" fill="#a7d4e4"/><path d="M-20 0H20M0-20V20" stroke="#fff" stroke-width="7"/><circle r="8" fill="#ffd426"/></g></g><g transform="translate(66 78)"><circle r="32" fill="#56627a"/><g class="rod"><circle r="20" fill="#a7d4e4"/><path d="M-20 0H20M0-20V20" stroke="#fff" stroke-width="7"/><circle r="8" fill="#ffd426"/></g></g>`;
// robot que obedece
const caras={hola:['.....','.#.#.','.....','#...#','.###.'],baila:['.....','##.##','.....','.###.','.###.'],saluda:['.#.#.','.#.#.','.....','#####','.###.'],salta:['.#.#.','.....','..#..','.#.#.','..#..'],quiere:['.#.#.','#####','#####','.###.','..#..']};
const frases={baila:'Mira com ballo!',saluda:'Hola! Juguem?',salta:'Iupiii!',quiere:"Muac! T'estimo"};
const cara=k=>$('cara').innerHTML=caras[k].map((f,y)=>[...f].map((c,x)=>`<rect x="${74+x*15}" y="${61+y*10.8}" width="12" height="9" rx="2" fill="${c=='#'?(k=='quiere'?'#eea78c':'#ffd426'):'#6d7a94'}"/>`).join('')).join('');
cara('hola');let fin;
$('blocks').addEventListener('click',e=>{const a=e.target.dataset.a;if(!a)return;clearTimeout(fin);$('amigo').setAttribute('class','');void $('amigo').getBoundingClientRect();$('amigo').setAttribute('class',a);cara(a);$('dice').textContent=frases[a];fin=setTimeout(()=>{$('amigo').setAttribute('class','');cara('hola')},2600)});
// robots dibuixats
const st=(x,y,n,c)=>Array.from({length:n},(_,i)=>`<rect x="${x+i*16+3}" y="${y-5}" width="10" height="6" rx="2" fill="${c}"/>`).join(''),
bk=(x,y,n,h,c)=>st(x,y,n,c)+`<rect x="${x}" y="${y}" width="${n*16}" height="${h}" rx="3" fill="${c}"/><rect x="${x}" y="${y+h-6}" width="${n*16}" height="6" rx="3" fill="#000" opacity=".18"/>`,
mini=(x,y,c)=>`<rect x="${x-9}" y="${y+9}" width="18" height="18" rx="3" fill="${c}"/><rect x="${x-4}" y="${y-13}" width="8" height="5" rx="2" fill="#e8b400"/><rect x="${x-9}" y="${y-9}" width="18" height="18" rx="6" fill="#ffd426"/><circle cx="${x-3.5}" cy="${y-1}" r="1.7"/><circle cx="${x+3.5}" cy="${y-1}" r="1.7"/><path d="M${x-4} ${y+3}q4 4 8 0" fill="none" stroke="#453f4f" stroke-width="1.5"/>`,
hub=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#fff"/><path d="M${x} ${y+h-12}h${w}v5a7 7 0 0 1-7 7h-${w-14}a7 7 0 0 1-7-7z" fill="#eea78c"/>`,
rueda=(x,y,q)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="#453f4f"/><circle cx="${x}" cy="${y}" r="${q*.6}" fill="#a7d4e4"/><circle cx="${x}" cy="${y}" r="${q*.2}" fill="#fff"/>`;

const L='https://education.lego.com/es-es/',DIB=[
['Cotxe','SPIKE Essential','Un motor fa girar les rodes i au, a córrer!','#dff0f5','-172 -120 368 276',$('cotxe').innerHTML,L+'lessons/spikeessential-great-adventures/spikeessential-cave-car/'],
['Pinces','SPIKE Prime','Agafen el que vulguis i ho deixen anar on tu els dius','#dcf0e2','0 0 240 190',`${bk(16,150,4,28,'#74b3ca')}${hub(20,92,58,54)}<path d="M76 118h48" stroke="#453f4f" stroke-width="16"/><g class="pa"><path d="M124 106 156 66 208 82" fill="none" stroke="#eea78c" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/></g><g class="pb"><path d="M124 130 156 170 208 154" fill="none" stroke="#eea78c" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/></g><circle cx="126" cy="118" r="20" fill="#a7d4e4"/><circle cx="126" cy="118" r="7" fill="#fff"/>${bk(178,104,2,28,'#ffd426')}`,L+'product-resources/spike-prime/downloads/building-instructions/'],
['Robot ballarí','SPIKE Prime','Tu tries el ritme i ell mou els braços i les cames','#fff3b8','0 0 240 190',`<g class="baile"><path d="M104 122 78 152 58 146M136 122 164 150 160 172" fill="none" stroke="#74b3ca" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/><path d="M92 82 56 66 44 34M148 82 184 92 204 70" fill="none" stroke="#eea78c" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><g fill="#fff"><circle cx="56" cy="66" r="5"/><circle cx="184" cy="92" r="5"/><circle cx="78" cy="150" r="5"/><circle cx="162" cy="150" r="5"/></g>${hub(88,64,64,64)}<rect x="100" y="70" width="40" height="38" rx="5" fill="#56627a"/><path d="M108 80h6M126 80h6M108 94q12 12 24 0" stroke="#ffd426" stroke-width="5" fill="none"/>${bk(96,40,3,22,'#ffd426')}</g><rect x="28" y="176" width="184" height="6" rx="3" fill="#74b3ca"/>`,L+'lessons/prime-life-hacks/break-dance/']];
$('gal').insertAdjacentHTML('afterbegin',DIB.map(([n,k,t,c,v,d,u])=>`<figure><svg viewBox="${v}" style="background:${c}" role="img" aria-label="Dibuix: ${n}">${d}</svg><figcaption><h3>${n}</h3><b>${k}</b><p>${t}</p><a href="${u}">Veure el model real a LEGO</a></figcaption></figure>`).join(''));
// cotxe interactiu
{const anims=()=>[...$('cotxe').querySelectorAll('.rod,.via')].flatMap(e=>e.getAnimations());
const ritme=v=>anims().forEach(a=>{if(a.currentTime<13e6)a.currentTime=+a.currentTime+26e6;a.playbackRate=v});
const F={rapid:[4,'Brrrum! Que corre!'],reves:[-1.5,'Piip, piip, marxa enrere!'],llums:[1,'Ara hi veig de nit!'],hola:[1,'Mec, mec! Hola!']};let tf;
$('fblocks').addEventListener('click',e=>{const k=e.target.closest('button')?.dataset.f;if(!k)return;clearTimeout(tf);const f=$('fira');f.classList.remove('salten');void f.offsetWidth;f.classList.toggle('nit',k=='llums');f.classList.toggle('salten',k=='hola');f.dataset.cara=k;ritme(F[k][0]);$('diuen').textContent=F[k][1];
 tf=setTimeout(()=>{f.classList.remove('nit','salten');delete f.dataset.cara;ritme(1);$('diuen').textContent='Prem un altre dibuix!'},k=='llums'?4500:3200)});}
// momentos de la clase
$('fun').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||still)return;b.classList.remove('up');void b.offsetWidth;b.classList.add('up');
 ['#ffd426','#eea78c','#a7d4e4','#fff','#eea78c','#eea78c'].concat(['#ffd426','#74b3ca','#eea78c','#fff','#eea78c','#a7d4e4']).forEach((c,i)=>{const p=document.createElement('i'),a=i*Math.PI/6;p.className='pz';p.style.background=c;b.append(p);p.animate([{transform:'none'},{transform:`translate(${Math.cos(a)*130}px,${Math.sin(a)*110-40}px) rotate(300deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*150}px,${Math.sin(a)*110+70}px) rotate(520deg)`,opacity:0}],{duration:900,easing:'ease-out'}).onfinish=()=>p.remove()})});
// formulario
$('contact').innerHTML=TELEFONO?`Telèfon i WhatsApp:<br><a href="tel:+${TELEFONO}">${TELEFONO.slice(2).replace(/(\d{3})(\d{2})(\d{2})(\d{2})/,'$1 $2 $3 $4')}</a>`:'';
const POBLES={"Manresa":0,"Sant Joan de Vilatorrada":3.1,"El Pont de Vilomara i Rocafort":4.4,"Sant Fruitós de Bages":4.9,"Castellgalí":5.4,"Santpedor":6.8,"Sant Salvador de Guardiola":7,"Navarcles":7.1,"Sant Vicenç de Castellet":7.1,"Callús":7.4,"Marganell":9.6,"Rajadell":10,"Castellbell i el Vilar":10.8};
const PREUS={'SPIKE Essential':[20,30],'SPIKE Prime':[30,50]},SERVEI=['Manresa','Sant Joan de Vilatorrada','El Pont de Vilomara i Rocafort','Sant Fruitós de Bages','Santpedor','Callús'],num=k=>String(k).replace('.',',');
const transport=n=>SERVEI.includes(n)?6:null;
$('municipi').innerHTML='<option value="">Tria el poble</option>'+[...SERVEI].sort((a,b)=>a.localeCompare(b,'ca')).map(n=>`<option value="${n}">${n}${n=='Manresa'?'':' ('+num(POBLES[n])+' km)'}</option>`).join('')+'<option value="altre">Un altre poble</option>';
// Descompte de la primera classe: s'aplica a la classe, no al transport
const num2=n=>String(n).replace('.',',');
const CODI='ROBOT20',DESC=.2;
function preu(){
 const cd=$('codi').value.trim().toUpperCase(),val=cd==CODI;
 $('cmsg').hidden=!cd;$('cmsg').textContent=val?'Genial, ja tens el 20 % de descompte a la primera classe!':'Ui, aquest codi no el conec, mira si l\'has escrit bé';
 const dos=$('alumnos').value=='2',casa=$('lugar').value=='teva',n=$('municipi').value,ple=PREUS[$('grupo').value][+dos],base=val?Math.round(ple*(1-DESC)*100)/100:ple;
 $('zl').hidden=!casa;$('municipi').required=casa;
 const t=casa&&n?transport(n):0,lluny=casa&&n&&t===null;
 $('enviar').disabled=lluny;$('total').className='w'+(lluny?' no':'');$('res').hidden=true;
 $('total').innerHTML=lluny?'Ui, fins allà encara no hi arribo, però us espero amb moltes ganes a casa meva!':`${val?'Preu de la primera classe':'Preu per classe'}: <b>${num2(base+t)} €</b>${dos?' en total pels dos':''}${casa?n?` (${t} € de transport inclosos)`:', i ara tria el poble per sumar-hi el transport':''}`;
 return lluny?null:{total:num2(base+t),t,codi:val?CODI+' (20 % a la primera classe)':cd?cd+' (no vàlid)':'-',val};
}
['grupo','alumnos','lugar','municipi'].forEach(i=>$(i).addEventListener('change',preu));$('codi').addEventListener('input',preu);preu();
// finestra del descompte: surt sola un cop per navegador
{const d=$('promo'),vist=()=>{try{return localStorage.getItem('promo20')}catch{return null}},obre=()=>{if(!d.open)d.showModal();try{localStorage.setItem('promo20','1')}catch{}};
$('pobre').onclick=obre;$('ptanca').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target==d){const q=d.getBoundingClientRect();if(e.clientX<q.left||e.clientX>q.right||e.clientY<q.top||e.clientY>q.bottom)d.close()}});
$('pusa').onclick=()=>{d.close();$('codi').value=CODI;preu();$('plaza').scrollIntoView({behavior:still?'auto':'smooth'});$('nombre').focus({preventScroll:true})};
if(!vist())setTimeout(()=>{if(!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))obre()},5000)}
$('edades').addEventListener('change',e=>{const m=e.target.value.match(/\d+/);if(m)$('grupo').value=+m[0]>=10?'SPIKE Prime':'SPIKE Essential';preu()});
document.querySelectorAll('[data-g]').forEach(a=>a.addEventListener('click',()=>{$('grupo').value=a.dataset.g;preu()}));
// mapa
let poble='Manresa';
$('mapa').addEventListener('click',e=>{const n=e.target.dataset.t;if(!n)return;poble=n;const k=POBLES[n],t=transport(n);
 document.querySelectorAll('#mapa .sel').forEach(x=>x.classList.remove('sel'));e.target.classList.add('sel');e.target.parentNode.insertBefore(e.target,$('mapa').querySelector('g'));
 $('poble').innerHTML=`<h3>${n}${k?', a '+num(k)+' km':''}</h3><p>${t===null?'Encara no hi arribo, però us espero amb moltes ganes a casa meva!':`Sí que hi vinc! El transport són ${t} € per visita`}</p>`});
$('triar').addEventListener('click',()=>{const lluny=transport(poble)===null;$('lugar').value=lluny?'meva':'teva';if(!lluny)$('municipi').value=poble;preu()});
// Opinions publicades. Només opinions reals, amb permís. Exemple de format:
// {nom:'Nom',estrelles:5,text:'...'}
const OPINIONS=[];
const estrelles=n=>`<div class="est" role="img" aria-label="${n} de 5 estrelles">${[1,2,3,4,5].map(i=>`<svg viewBox="0 0 24 24" class="${i<=Math.round(n)?'ple':''}">${document.querySelector('.tria svg').innerHTML}</svg>`).join('')}</div>`;
if(OPINIONS.length){const m=OPINIONS.reduce((a,o)=>a+o.estrelles,0)/OPINIONS.length;$('mitjana').textContent=`${m.toFixed(1).replace('.',',')} de 5, amb ${OPINIONS.length} ${OPINIONS.length==1?'opinió':'opinions'}.`;
 OPINIONS.forEach(o=>{const a=document.createElement('article'),p=document.createElement('p'),b=document.createElement('b');a.innerHTML=estrelles(o.estrelles);p.textContent=o.text;b.textContent=o.nom;a.append(p,b);$('ops').append(a)})}
else $('ops').innerHTML=`<article>${estrelles(0)}<p><b>Aquí hi aniran les vostres opinions!</b></p><p>Si ja has fet classe, t'animes a deixar la primera?</p></article>`;
// enviament
const envia=async(dades,assumpte)=>{try{const c=new AbortController(),t=setTimeout(()=>c.abort(),15000),
  q=await fetch('https://formsubmit.co/ajax/'+CORREO,{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...dades,_subject:assumpte,_template:'table'})});
  clearTimeout(t);return q.ok&&String((await q.json()).success)=='true'}catch{return false}};
$('fo').addEventListener('submit',async e=>{
 e.preventDefault();if($('omiel').value)return;
 const d={'Estrelles':document.querySelector('[name=estrelles]:checked').value+' de 5','Nom':$('onom').value.trim(),'Opinió':$('otext').value.trim(),'Permís per publicar':'Sí'},b=$('oenvia');
 b.disabled=true;b.textContent='Enviant…';const ok=await envia(d,'opinió classe lego');b.disabled=false;b.textContent='Enviar opinió';
 if(ok){$('fo').reset();$('oout').textContent='Moltes gràcies! M\'ha arribat la teva opinió i la publicaré ben aviat'}
 else{$('oout').textContent="Ui, no s'ha pogut enviar! Torna-ho a provar o envia-me-la per WhatsApp";$('owa').href='https://wa.me/'+TELEFONO+'?text='+encodeURIComponent('Hola! Et deixo la meva opinió de les classes.\n'+Object.entries(d).map(x=>x.join(': ')).join('\n'))}
 $('owa').hidden=ok;$('oout').hidden=false});
$('f').addEventListener('submit',async e=>{
 e.preventDefault();const v=i=>$(i).value.trim(),p=preu();if(!p||$('miel').value)return;
 const casa=v('lugar')=='teva',dades={'Nom':v('nombre'),'Telèfon':v('tel'),'Edat':v('edades'),'Alumnes':v('alumnos'),'Caixa':v('grupo'),'Lloc':casa?'A domicili: '+v('municipi'):'Venen a Manresa','Transport':p.t+' €',[p.val?'Preu primera classe':'Preu per classe']:p.total+' €','Codi de descompte':p.codi,'Dies i hores':v('dias')||'-','Comentaris':v('nota')||'-'};
 const b=$('enviar');b.disabled=true;b.textContent='Enviant…';const ok=await envia({...dades,...(v('correu')?{email:v('correu')}:{})},'clase lego registrada');
 b.disabled=false;b.textContent='Enviar';
 if(ok){$('f').reset();preu();$('out').textContent="Que bé, ja m'ha arribat! T'escriuré ben aviat per començar l'aventura";$('wa').hidden=true}
 else{$('out').textContent="Ui, no s'ha pogut enviar! Torna-ho a provar o envia'm les mateixes dades per WhatsApp";$('wa').href='https://wa.me/'+TELEFONO+'?text='+encodeURIComponent('Hola! Vull demanar una classe de robòtica.\n'+Object.entries(dades).map(x=>x.join(': ')).join('\n'));$('wa').hidden=false}
 $('res').hidden=false});
}