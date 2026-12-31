{
// Dades de contacte. El formulari s'envia a CORREO.
const CORREO='salimachtibateso@gmail.com';
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// capcalera: el robot. data-cap tria la versio: a (saluda), b (es munta), c (es programa)
const CAP=document.querySelector('.hero').dataset.cap,esc=$('scene');
const ulls={feliz:['.....','.#.#.','.....','#...#','.###.'],guiño:['.....','.#.##','.....','#...#','.###.'],oh:['.#.#.','.....','.###.','.#.#.','.###.'],riu:['.#.#.','#.#.#','.....','#####','.###.'],estrella:['#...#','.#.#.','.....','#####','.###.'],tancats:['.....','##.##','.....','#...#','.###.'],apagat:['.....','.....','.....','.....','.....']};
const mira=f=>$('mx').innerHTML=ulls[f].map((r,y)=>[...r].map((c,x)=>`<rect x="${425+x*14.4}" y="${88+y*10}" width="12" height="8" rx="2" fill="${c=='#'?'#ffdc73':'#6d7a94'}"/>`).join('')).join('');
const S=Math.sin,A=Math.abs,quiet={la:14,le:10,ra:-14,re:-10,tors:0,cap:0,y:0,lt:0,rt:0,ls:0,rs:0,gir:0,sx:1},ballar={ // t: segons des de l'inici del moviment
 res:t=>({...quiet,la:14+2*S(t*1.6),ra:-14-2*S(t*1.6),cap:gx*7,tors:gx*2}),
 hola:t=>({...quiet,ra:-150,re:28*S(t*9),cap:6,tors:-3}),
 brac:t=>({...quiet,la:150+28*S(t*9),le:25*S(t*9),ra:-150+28*S(t*9),re:25*S(t*9),tors:7*S(t*9),cap:9*S(t*9),y:-6*A(S(t*9)),lt:12,rt:-12,ls:-12,rs:12}),
 gira:t=>({...quiet,la:95,le:20,ra:-95,re:-20,y:-6,sx:Math.cos(t*Math.PI*2/.95)}),
 salta:t=>{const u=A(S(t*3.3));return{...quiet,la:60+95*u,ra:-60-95*u,y:-42*u,lt:42*u,rt:-42*u,ls:-70*u,rs:70*u}},
 robot:t=>{const q=Math.floor(t*3.2)%2;return{...quiet,la:90,le:q?90:-90,ra:-90,re:q?90:-90,tors:q?5:-5,cap:q?-12:12,lt:q?14:0,rt:q?0:-14,ls:q?-14:0,rs:q?0:14}}};
const cares={hola:'riu',brac:'riu',gira:'oh',salta:'estrella',robot:'guiño'},DURA={hola:1900,brac:1800,gira:1900,salta:1900,robot:1900};
let gx=0,gy=0,pas='res',ini=0,ara={...quiet},corre=false,ultim=0,ocupat=false;
const posa=(i,a,x,y)=>$(i).setAttribute('transform',`rotate(${a.toFixed(1)} ${x} ${y})`);
const pinta=o=>{$('ball').setAttribute('transform',`translate(460 ${184+o.y}) scale(${A(o.sx)<.08?.08:o.sx} 1) translate(-460 -184)`);
 posa('tors',o.tors,460,226);posa('cap',o.cap,460,150);posa('la',o.la,414,168);posa('le',o.le,414,198);posa('ra',o.ra,506,168);posa('re',o.re,506,198);posa('lt',o.lt,438,222);posa('ls',o.ls,438,258);posa('rt',o.rt,482,222);posa('rs',o.rs,482,258);
 $('mx').setAttribute('transform',`translate(${(gx*4).toFixed(1)} ${(gy*3).toFixed(1)})`);$('ombra').setAttribute('rx',70+o.y*.7)};
const quadre=t=>{if(!corre)return;requestAnimationFrame(quadre);const dt=Math.min(.05,(t-ultim)/1000),m=ballar[pas](Math.max(0,(t-ini)/1000)),k=1-Math.exp(-dt*(pas=='res'?7:pas=='robot'?26:15));ultim=t;
 for(const x in m)ara[x]=x=='sx'&&pas=='gira'?m[x]:ara[x]+(m[x]-ara[x])*k;pinta(ara)};
const espera=ms=>new Promise(ok=>setTimeout(ok,ms));
const fes=async m=>{pas=m;ini=performance.now();mira(cares[m]);if(still){pinta(ballar[m](.2))}await espera(DURA[m]);pas='res';ini=performance.now();mira('feliz');if(still)pinta(quiet)};
mira('feliz');pinta(ara);
if(!still){new IntersectionObserver(([e])=>{if(e.isIntersecting&&!corre){corre=true;ultim=performance.now();requestAnimationFrame(quadre)}else if(!e.isIntersecting)corre=false}).observe(esc);
 setInterval(()=>{if(corre&&!ocupat&&pas=='res'){mira('tancats');setTimeout(()=>{if(pas=='res'&&!ocupat)mira('feliz')},150)}},4600);
 if(CAP!='c')addEventListener('pointermove',e=>{const r=esc.getBoundingClientRect(),q=(v,m)=>Math.max(-1,Math.min(1,v/m));gx=q(e.clientX-r.left-r.width/2,500);gy=q(e.clientY-r.top-r.height*.3,300)},{passive:true})}
if(CAP=='a'){ // saluda un cop; si el toquen, fa un moviment diferent cada vegada
 const M=['brac','gira','salta','robot','hola'];let n=0;
 const un=async m=>{if(ocupat)return;ocupat=true;await fes(m);ocupat=false};
 $('toca').onclick=()=>un(M[n++%M.length]);if(!still)setTimeout(()=>un('hola'),700)}
if(CAP=='b'){ // les peces surten de terra i es munten un sol cop
 const P=[['pcos',0,72,0],['pcap',-128,150,-14],['plt',136,28,90],['prt',92,6,90],['pla',-8,82,6],['pra',68,40,90]],lloc=([,x,y,r])=>`translate(${x}px,${y}px) rotate(${r}deg)`;
 const munta=async()=>{if(ocupat)return;ocupat=true;$('munta').disabled=true;mira('apagat');P.forEach(p=>$(p[0]).style.transform=lloc(p));$('ombra').style.opacity=0;await espera(900);
  for(const i of ['plt','prt','pcos','pla','pra','pcap']){const e=$(i);e.animate([{transform:e.style.transform},{transform:'translate(0,-26px)',offset:.75},{transform:'none'}],{duration:620,easing:'cubic-bezier(.4,0,.3,1)'});e.style.transform='none';if(i=='pcos')$('ombra').style.opacity='';await espera(430)}
  await espera(400);await fes('hola');ocupat=false;$('munta').disabled=false};
 if(still)$('munta').hidden=true;else{$('munta').onclick=munta;munta()}}
if(CAP=='c'){ // programa de tres blocs que tria qui visita la web
 const M=[['hola','Saluda','#a9d3ee'],['gira','Fes una volta','#ffe28f'],['salta','Salta','#ffb6a1'],['brac','Mou els braços','#fff'],['robot','Camina com un robot','#fff4cc']],pr=[0,2,1],bs=[...document.querySelectorAll('#programa .pas')];
 const pin=()=>bs.forEach((b,i)=>{const m=M[pr[i]];b.style.setProperty('--c',m[2]);b.querySelector('span').textContent=m[1];b.setAttribute('aria-label',`Pas ${i+1}: ${m[1]}. Toqueu per canviar-lo`)});
 bs.forEach((b,i)=>b.onclick=()=>{if(ocupat)return;pr[i]=(pr[i]+1)%M.length;pin()});pin();
 $('engega').onclick=async()=>{if(ocupat)return;ocupat=true;$('engega').disabled=true;for(let i=0;i<3;i++){bs[i].classList.add('on');await fes(M[pr[i]][0]);bs[i].classList.remove('on');await espera(120)}ocupat=false;$('engega').disabled=false}}
// cotxe
const C=['#ffdc73','#a9d3ee','#fff','#ffdc73','#a9d3ee','#fff'];
const PANT={be:['.....','.#.#.','.....','#...#','.###.'],rapid:['##.##','##.##','.....','.###.','.###.'],reves:['#...#','.#.#.','#...#','.....','#####'],llums:['.#.#.','#####','.#.#.','.....','.###.'],hola:['.#.#.','#.#.#','.....','#####','.###.']};
const pant=k=>`<g class="ex c-${k}">${PANT[k].map((f,y)=>[...f].map((c,x)=>`<rect x="${-24+x*10}" y="${-19+y*7.6}" width="8" height="6" rx="1.500" fill="${c=='#'?(k=='llums'?'#a9d3ee':'#ffdc73'):'#6d7a94'}"/>`).join('')).join('')}</g>`;
$('cotxe').innerHTML=`<rect x="-134" y="108" width="290" height="24" rx="8" fill="#b9c3d6"/><path class="via" d="M-126 120H148" stroke="#fff" stroke-width="5" stroke-dasharray="26 24"/>
<g class="ratlla" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M-138-30h34M-140 0h22M-134-62h40"/></g>
<path class="llum" d="M114 40 164 14V96L114 62z" fill="#ffe98a"/>
<g class="bot"><g transform="translate(-14 -66) scale(1.25)"><g class="nen"><path d="M0-14v-6" stroke="#fff" stroke-width="3"/><circle cy="-22" r="4" fill="#a9d3ee"/><rect x="-18" y="-15" width="36" height="36" rx="6" fill="#fff"/><rect x="-13" y="-10" width="26" height="19" rx="3" fill="#56627a"/><path d="M-9-6h5v5h-5zM4-6h5v5H4zM-6 2H6v3H-6z" fill="#ffdc73"/></g></g>
<path d="M-104 34V2M-116-4h36" fill="none" stroke="#5fa9d0" stroke-width="13" stroke-linecap="round"/>
<rect x="-72" y="-46" width="116" height="84" rx="14" fill="#fff"/><rect x="-46" y="-34" width="64" height="47" rx="6" fill="#56627a"/><g transform="translate(-14 -8)">${['be','rapid','reves','llums','hola'].map(pant).join('')}</g><path d="M-72 20H44V38H-72z" fill="#a9d3ee"/>
<rect x="-116" y="30" width="232" height="46" rx="12" fill="#ffdc73"/><path d="M-116 64h232q0 12-12 12h-208q-12 0-12-12z" fill="#dfb33a"/><g fill="#dfb33a"><circle cx="-22" cy="48" r="6"/><circle cy="48" r="6"/><circle cx="22" cy="48" r="6"/></g><path d="M60 22h14v8H60zM82 22h14v8H82z" fill="#ffdc73"/>
<rect x="104" y="40" width="16" height="22" rx="6" fill="#fff"/><rect x="-122" y="40" width="12" height="20" rx="5" fill="#7fb0d0"/></g>
<g transform="translate(-66 78)"><circle r="32" fill="#56627a"/><g class="rod"><circle r="20" fill="#ffe28f"/><path d="M-20 0H20M0-20V20" stroke="#fff" stroke-width="7"/><circle r="8" fill="#ffdc73"/></g></g><g transform="translate(66 78)"><circle r="32" fill="#56627a"/><g class="rod"><circle r="20" fill="#ffe28f"/><path d="M-20 0H20M0-20V20" stroke="#fff" stroke-width="7"/><circle r="8" fill="#ffdc73"/></g></g>`;
// robot que obedece
const caras={hola:['.....','.#.#.','.....','#...#','.###.'],baila:['.....','##.##','.....','.###.','.###.'],saluda:['.#.#.','.#.#.','.....','#####','.###.'],salta:['.#.#.','.....','..#..','.#.#.','..#..'],quiere:['.#.#.','#####','#####','.###.','..#..']};
const frases={baila:'Mira com ballo!',saluda:'Hola! Juguem?',salta:'Iupiii!',quiere:'Ho hem aconseguit!'};
const cara=k=>$('cara').innerHTML=caras[k].map((f,y)=>[...f].map((c,x)=>`<rect x="${74+x*15}" y="${61+y*10.8}" width="12" height="9" rx="2" fill="${c=='#'?(k=='quiere'?'#a9d3ee':'#ffdc73'):'#6d7a94'}"/>`).join('')).join('');
cara('hola');let fin;
$('blocks').addEventListener('click',e=>{const a=e.target.dataset.a;if(!a)return;clearTimeout(fin);$('amigo').setAttribute('class','');void $('amigo').getBoundingClientRect();$('amigo').setAttribute('class',a);cara(a);$('dice').textContent=frases[a];fin=setTimeout(()=>{$('amigo').setAttribute('class','');cara('hola')},2600)});
// robots dibuixats
const st=(x,y,n,c)=>Array.from({length:n},(_,i)=>`<rect x="${x+i*16+3}" y="${y-5}" width="10" height="6" rx="2" fill="${c}"/>`).join(''),
bk=(x,y,n,h,c)=>st(x,y,n,c)+`<rect x="${x}" y="${y}" width="${n*16}" height="${h}" rx="3" fill="${c}"/><rect x="${x}" y="${y+h-6}" width="${n*16}" height="6" rx="3" fill="#000" opacity=".18"/>`,
mini=(x,y,c)=>`<rect x="${x-9}" y="${y+9}" width="18" height="18" rx="3" fill="${c}"/><rect x="${x-4}" y="${y-13}" width="8" height="5" rx="2" fill="#dfb33a"/><rect x="${x-9}" y="${y-9}" width="18" height="18" rx="6" fill="#ffdc73"/><circle cx="${x-3.5}" cy="${y-1}" r="1.7"/><circle cx="${x+3.5}" cy="${y-1}" r="1.7"/><path d="M${x-4} ${y+3}q4 4 8 0" fill="none" stroke="#453f4f" stroke-width="1.5"/>`,
hub=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#fff"/><path d="M${x} ${y+h-12}h${w}v5a7 7 0 0 1-7 7h-${w-14}a7 7 0 0 1-7-7z" fill="#a9d3ee"/>`,
rueda=(x,y,q)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="#453f4f"/><circle cx="${x}" cy="${y}" r="${q*.6}" fill="#ffe28f"/><circle cx="${x}" cy="${y}" r="${q*.2}" fill="#fff"/>`;

const L='https://education.lego.com/es-es/',DIB=[
['Cotxe','SPIKE Essential','Un motor mou les rodes i el programa en decideix la velocitat i el sentit','#e3f2fb','-172 -120 368 276',$('cotxe').innerHTML,L+'lessons/spikeessential-great-adventures/spikeessential-cave-car/'],
['Pinces','SPIKE Prime','El gir d\'un motor es converteix en un moviment que obre i tanca','#ffe8e0','0 0 240 190',`${bk(16,150,4,28,'#5fa9d0')}${hub(20,92,58,54)}<path d="M76 118h48" stroke="#453f4f" stroke-width="16"/><g class="pa"><path d="M124 106 156 66 208 82" fill="none" stroke="#a9d3ee" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/></g><g class="pb"><path d="M124 130 156 170 208 154" fill="none" stroke="#a9d3ee" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/></g><circle cx="126" cy="118" r="20" fill="#ffe28f"/><circle cx="126" cy="118" r="7" fill="#fff"/>${bk(178,104,2,28,'#ffdc73')}`,L+'product-resources/spike-prime/downloads/building-instructions/'],
['Robot ballarí','SPIKE Prime','Per aprendre a coordinar dos motors i encadenar moviments','#fff4cc','0 0 240 190',`<g class="baile"><path d="M104 122 78 152 58 146M136 122 164 150 160 172" fill="none" stroke="#5fa9d0" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/><path d="M92 82 56 66 44 34M148 82 184 92 204 70" fill="none" stroke="#a9d3ee" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><g fill="#fff"><circle cx="56" cy="66" r="5"/><circle cx="184" cy="92" r="5"/><circle cx="78" cy="150" r="5"/><circle cx="162" cy="150" r="5"/></g>${hub(88,64,64,64)}<rect x="100" y="70" width="40" height="38" rx="5" fill="#56627a"/><path d="M108 80h6M126 80h6M108 94q12 12 24 0" stroke="#ffdc73" stroke-width="5" fill="none"/>${bk(96,40,3,22,'#ffdc73')}</g><rect x="28" y="176" width="184" height="6" rx="3" fill="#5fa9d0"/>`,L+'lessons/prime-life-hacks/break-dance/']];
$('gal').insertAdjacentHTML('afterbegin',DIB.map(([n,k,t,c,v,d,u])=>`<figure><svg viewBox="${v}" style="background:${c}" role="img" aria-label="Dibuix: ${n}">${d}</svg><figcaption><h3>${n}</h3><b>${k}</b><p>${t}</p><a href="${u}">Veure el model a LEGO Education</a></figcaption></figure>`).join(''));
// cotxe interactiu
{const anims=()=>[...$('cotxe').querySelectorAll('.rod,.via')].flatMap(e=>e.getAnimations());
const ritme=v=>anims().forEach(a=>{if(a.currentTime<13e6)a.currentTime=+a.currentTime+26e6;a.playbackRate=v});
const F={rapid:[4,'Brrrum! Que corre!'],reves:[-1.5,'Piip, piip, marxa enrere!'],llums:[1,'Ara hi veig de nit!'],hola:[1,'Mec, mec! Hola!']};let tf;
$('fblocks').addEventListener('click',e=>{const k=e.target.closest('button')?.dataset.f;if(!k)return;clearTimeout(tf);const f=$('fira');f.classList.remove('salten');void f.offsetWidth;f.classList.toggle('nit',k=='llums');f.classList.toggle('salten',k=='hola');f.dataset.cara=k;ritme(F[k][0]);$('diuen').textContent=F[k][1];
 tf=setTimeout(()=>{f.classList.remove('nit','salten');delete f.dataset.cara;ritme(1);$('diuen').textContent='Prem un altre dibuix!'},k=='llums'?4500:3200)});}
// momentos de la clase
$('fun').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||still)return;b.classList.remove('up');void b.offsetWidth;b.classList.add('up');
 ['#ffdc73','#a9d3ee','#ffe28f','#fff','#a9d3ee','#a9d3ee'].concat(['#ffdc73','#5fa9d0','#a9d3ee','#fff','#a9d3ee','#ffe28f']).forEach((c,i)=>{const p=document.createElement('i'),a=i*Math.PI/6;p.className='pz';p.style.background=c;b.append(p);p.animate([{transform:'none'},{transform:`translate(${Math.cos(a)*130}px,${Math.sin(a)*110-40}px) rotate(300deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*150}px,${Math.sin(a)*110+70}px) rotate(520deg)`,opacity:0}],{duration:900,easing:'ease-out'}).onfinish=()=>p.remove()})});
// formulario
const POBLES={"Manresa":0,"Sant Joan de Vilatorrada":3.1,"El Pont de Vilomara i Rocafort":4.4,"Sant Fruitós de Bages":4.9,"Castellgalí":5.4,"Santpedor":6.8,"Sant Salvador de Guardiola":7,"Navarcles":7.1,"Sant Vicenç de Castellet":7.1,"Callús":7.4,"Marganell":9.6,"Rajadell":10,"Castellbell i el Vilar":10.8};
const PREUS={'SPIKE Essential':[20,30],'SPIKE Prime':[30,50]},SERVEI=['Manresa','Sant Joan de Vilatorrada','El Pont de Vilomara i Rocafort','Sant Fruitós de Bages','Santpedor','Callús'],num=k=>String(k).replace('.',',');
const transport=n=>SERVEI.includes(n)?6:null;
$('municipi').innerHTML='<option value="">Trieu el poble</option>'+[...SERVEI].sort((a,b)=>a.localeCompare(b,'ca')).map(n=>`<option value="${n}">${n}${n=='Manresa'?'':' ('+num(POBLES[n])+' km)'}</option>`).join('')+'<option value="altre">Un altre poble</option>';
// Descompte de la primera classe: s'aplica a la classe, no al transport
const num2=n=>String(n).replace('.',',');
const CODI='ROBOT20',DESC=.2;
function preu(){
 const cd=$('codi').value.trim().toUpperCase(),val=cd==CODI;
 $('cmsg').hidden=!cd;$('cmsg').textContent=val?'Codi aplicat: 20 % de descompte a la primera classe':'Aquest codi no és vàlid. Comproveu que estigui ben escrit';
 const dos=$('alumnos').value=='2',casa=$('lugar').value=='teva',n=$('municipi').value,ple=PREUS[$('grupo').value][+dos],base=val?Math.round(ple*(1-DESC)*100)/100:ple;
 $('zl').hidden=!casa;$('municipi').required=casa;
 const t=casa&&n?transport(n):0,lluny=casa&&n&&t===null;
 $('enviar').disabled=lluny;$('total').className='w'+(lluny?' no':'');$('res').hidden=true;
 $('total').innerHTML=lluny?'De moment no em desplaço fins a aquest poble, però podeu venir a fer la classe a casa meva, a Manresa':`${val?'Preu de la primera classe':'Preu per classe'}: <b>${num2(base+t)} €</b>${dos?' en total pels dos':''}${casa?n?` (${t} € de transport inclosos)`:', més el suplement de transport. Trieu el poble per veure el total':''}`;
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
 $('poble').innerHTML=`<h3>${n}${k?', a '+num(k)+' km':''}</h3><p>${t===null?'De moment no m\'hi desplaço, però podeu venir a fer la classe a casa meva, a Manresa':`Sí que hi vinc. El suplement és de ${t} € per visita`}</p>`});
$('triar').addEventListener('click',()=>{const lluny=transport(poble)===null;$('lugar').value=lluny?'meva':'teva';if(!lluny)$('municipi').value=poble;preu()});
// Opinions publicades. Només opinions reals, amb permís. Exemple de format:
// {nom:'Nom',estrelles:5,text:'...'}
const OPINIONS=[];
const estrelles=n=>`<div class="est" role="img" aria-label="${n} de 5 estrelles">${[1,2,3,4,5].map(i=>`<svg viewBox="0 0 24 24" class="${i<=Math.round(n)?'ple':''}">${document.querySelector('.tria svg').innerHTML}</svg>`).join('')}</div>`;
if(OPINIONS.length){const m=OPINIONS.reduce((a,o)=>a+o.estrelles,0)/OPINIONS.length;$('mitjana').textContent=`${m.toFixed(1).replace('.',',')} de 5, amb ${OPINIONS.length} ${OPINIONS.length==1?'opinió':'opinions'}.`;
 OPINIONS.forEach(o=>{const a=document.createElement('article'),p=document.createElement('p'),b=document.createElement('b');a.innerHTML=estrelles(o.estrelles);p.textContent=o.text;b.textContent=o.nom;a.append(p,b);$('ops').append(a)})}
else $('ops').innerHTML=`<article>${estrelles(0)}<p><b>Encara no hi ha opinions publicades</b></p><p>Si ja heu fet classe, la vostra pot ser la primera</p></article>`;
// enviament
const envia=async(dades,assumpte)=>{try{const c=new AbortController(),t=setTimeout(()=>c.abort(),15000),
  q=await fetch('https://formsubmit.co/ajax/'+CORREO,{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...dades,_subject:assumpte,_template:'table'})});
  clearTimeout(t);return q.ok&&String((await q.json()).success)=='true'}catch{return false}};
$('fo').addEventListener('submit',async e=>{
 e.preventDefault();if($('omiel').value)return;
 const d={'Estrelles':document.querySelector('[name=estrelles]:checked').value+' de 5','Nom':$('onom').value.trim(),'Opinió':$('otext').value.trim(),'Permís per publicar':'Sí'},b=$('oenvia');
 b.disabled=true;b.textContent='Enviant…';const ok=await envia(d,'opinió classe lego');b.disabled=false;b.textContent='Enviar opinió';
 if(ok){$('fo').reset();$('oout').textContent='Moltes gràcies. He rebut la vostra opinió i la llegiré abans de publicar-la'}
 else{$('oout').textContent="No s'ha pogut enviar. Torneu-ho a provar o envieu-me-la per correu";$('owa').href='mailto:'+CORREO+'?subject='+encodeURIComponent('Opinió de les classes de robòtica')+'&body='+encodeURIComponent('Hola! Et deixo la meva opinió de les classes.\n'+Object.entries(d).map(x=>x.join(': ')).join('\n'))}
 $('owa').hidden=ok;$('oout').hidden=false});
$('f').addEventListener('submit',async e=>{
 e.preventDefault();const v=i=>$(i).value.trim(),p=preu();if(!p||$('miel').value)return;
 const casa=v('lugar')=='teva',dades={'Nom':v('nombre'),'Telèfon':v('tel'),'Edat':v('edades'),'Alumnes':v('alumnos'),'Caixa':v('grupo'),'Lloc':casa?'A domicili: '+v('municipi'):'Venen a Manresa','Transport':p.t+' €',[p.val?'Preu primera classe':'Preu per classe']:p.total+' €','Codi de descompte':p.codi,'Dies i hores':v('dias')||'-','Comentaris':v('nota')||'-'};
 const b=$('enviar');b.disabled=true;b.textContent='Enviant…';const ok=await envia({...dades,...(v('correu')?{email:v('correu')}:{})},'clase lego registrada');
 b.disabled=false;b.textContent='Enviar la sol·licitud';
 if(ok){$('f').reset();preu();$('out').textContent="He rebut la vostra sol·licitud, moltes gràcies. Us respondré per acordar el dia de la primera classe";$('wa').hidden=true}
 else{$('out').textContent="No s'ha pogut enviar. Torneu-ho a provar o envieu-me les mateixes dades per correu";$('wa').href='mailto:'+CORREO+'?subject='+encodeURIComponent('Sol·licitud de classe de robòtica')+'&body='+encodeURIComponent('Hola! Vull demanar una classe de robòtica.\n'+Object.entries(dades).map(x=>x.join(': ')).join('\n'));$('wa').hidden=false}
 $('res').hidden=false});
}