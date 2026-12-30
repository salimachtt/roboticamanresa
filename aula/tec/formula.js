/* Excel en pantalla: ver cómo se escribe una fórmula, encontrar celdas, escribir datos, dar formato, elegir rangos y hacer gráficos */
'use strict';
const colPix={A:v=>v===1?'pix1':'pix0',B:v=>v===1?'pix1':'pix0',C:v=>v===1?'pix1':'pix0',D:v=>v===1?'pix1':'pix0',E:v=>v===1?'pix1':'pix0'};
const rangoC=(a,b)=>{const m=x=>[colN(x[0]),+x.slice(1)],[x1,y1]=m(a),[x2,y2]=m(b||a),r=[];for(let y=Math.min(y1,y2);y<=Math.max(y1,y2);y++)for(let x=Math.min(x1,x2);x<=Math.max(x1,x2);x++)r.push(nCol(x)+y);return r};
/* La misma tabla, como ejercicio */
const hojaDe=(x,n)=>{const ch=['=',':'];x.f.forEach(f=>(f.s.slice(1).match(/"[^"]*"|[A-Z]+\(|[-+*/<>,()]|(?<![A-Z$\d.])\d+(?:\.\d+)?/g)||[]).forEach(t=>{if(!ch.includes(t))ch.push(t)}));if(!x.f.some(f=>f.s.includes(':')))ch.splice(1,1);if(!ch.includes(')')&&ch.some(t=>t.endsWith('(')))ch.push(')');
 return{n,d:x.d,f:x.fm,cc:x.cc==='pix'?colPix:null,ch,libre:x.libre,tk:x.f.map(f=>({c:f.c,t:`${f.c}: ${f.t}`,s:f.s,to:f.to,h:f.h,b:f.b}))}};
const hojaH=(D,o={})=>{const NC=Math.max(...D.map(r=>r.length));return h('table',{class:'xl '+(o.c||'')},h('thead',{},h('tr',{},h('th',{}),Array.from({length:NC},(_,x)=>h('th',{class:o.on&&o.on(nCol(x))?'on':'','data-col':nCol(x)},nCol(x))))),h('tbody',{},D.map((r,y)=>h('tr',{},h('th',{class:o.on&&o.on(y+1)?'on':'','data-fila':y+1},y+1),Array.from({length:NC},(_,x)=>{const c=nCol(x)+(y+1);return h('td',{'data-r':c,class:[y===0&&!o.sc?'cb':'',o.k?o.k(c):''].join(' ')},o.v?o.v(c,r[x]):r[x]??'')})))))};
const ayudaAlto=e=>{e&&e.scrollIntoView&&e.scrollIntoView({block:'nearest',behavior:quieto?'auto':'smooth'})};

/* formula: fx:id de TEC.fx */
W.formula=(el,o,A)=>{
 const X=TEC.fx[o.fx],st=A.st;st.k=st.k||0;st.i=st.i||0;st.v=st.v||{};let tm=0;fuera(()=>clearTimeout(tm));const LG=[['en','English'],['es','Español'],['ca','Català']],lg=()=>ST.xl||'en';
 const ini={};X.d.forEach((r,y)=>r.forEach((x,c)=>{if(x!==''&&x!=null)ini[nCol(c)+(y+1)]=String(x)}));
 const con=(n,todo)=>{const C={...ini};X.f.slice(0,n).forEach(f=>rangoC(f.c,f.to).forEach(r=>C[r]=mueve(f.s,+r.slice(1)-(+f.c.slice(1)),colN(r[0])-colN(f.c[0]))));if(todo){const f=X.f[n];rangoC(f.c,todo===2?f.to:f.c).forEach(r=>C[r]=mueve(f.s,+r.slice(1)-(+f.c.slice(1)),colN(r[0])-colN(f.c[0])))}return C};
 const fm=r=>(X.fm||{})[r]||(X.fm||{})[r[0]];
 const P=()=>{const f=X.f[st.k],v=muestra(hojaVal(con(st.k,1))(f.c),fm(f.c));return TEC.pasos(f,lg(),'en',/^-?[\d.]+( €|%)?$/.test(v)?v:`“${v}”`)};
 const izq=h('div',{class:'tw hoja'}),der=h('div',{class:'fxd'}),caja=h('div',{class:'fxv'},der,izq);
 const pasa=n=>{const L=P();st.i=clamp(st.i+n,0,L.length-1);if(st.i===L.length-1){st.v[st.k]=1;if(X.f.every((_,k)=>st.v[k])){A.save();A.done(true)}}A.save();ver()};
 const para=()=>{clearTimeout(tm);tm=0};
 const anda=()=>{const L=P();if(st.i>=L.length-1)st.i=0;const f=()=>{pasa(1);if(st.i<P().length-1)tm=setTimeout(f,2400);else{para();ver()}};tm=setTimeout(f,300);ver()};
 function ver(){
  const f=X.f[st.k],L=P(),s=L[st.i],fin=!!s.fin,V=hojaVal(con(st.k,s.copia?2:fin?1:0)),C=con(st.k,s.copia?2:fin?1:0),usa=[];
  const todo=L.slice(0,st.i+1).filter(x=>x.r).map(x=>x.r.replace(/\$/g,'').split(':')),ult=s.r&&s.r.replace(/\$/g,'').split(':');todo.forEach(([a,b])=>usa.push(...rangoC(a,b)));const ya=ult?rangoC(ult[0],ult[1]):[];
  const cop=s.copia?rangoC(f.c,f.to):[];
  izq.solo(hojaH(X.d,{on:c=>f.c[0]===c||+f.c.slice(1)===c,v:r=>r===f.c&&!fin?h('span',{class:'escr'},s.x,st.i>0?h('i',{class:'cur'}):''):muestra(V(r),fm(r)),k:r=>[typeof V(r)==='number'&&!(r===f.c&&!fin)?'n':'',r===f.c?'sel':cop.includes(r)?'cop':ya.includes(r)?'usa ya':usa.includes(r)?'usa':'',C[r]&&C[r][0]==='='?'fx':'',X.cc&&colPix[r[0]]&&+r.slice(1)>1&&+r.slice(1)<7?colPix[r[0]](V(r)):''].join(' ')}));
  const an=TEC.anat(f,lg());let q=s.x.length;
  der.solo(X.f.length>1&&h('div',{class:'fila fxk'},X.f.map((g,k)=>h('button',{type:'button',class:'b mini'+(k===st.k?' fuerte':''),'aria-pressed':String(k===st.k),onclick:()=>{para();st.k=k;st.i=0;A.save();ver()}},st.v[k]&&ic('ok'),h('span',{},g.c)))),
   h('p',{class:'gra'},f.t),
   h('div',{class:'fxs'},h('div',{class:'fxb',role:'img','aria-label':TEC.tra(f.s,lg())},h('b',{class:'hn'},f.c),h('span',{class:'fxt'},an.map(([x,c])=>{const n=Math.min(q,x.length);q-=n;return n>0&&h('span',{class:'fx-'+c},x.slice(0,n))}),!fin&&st.i>0&&h('i',{class:'cur'}))),
   h('p',{class:'fxp',role:'status'},h('i',{class:'nt'},st.i+1+'/'+L.length),h('span',{},s.t))),
   h('div',{class:'fila'},h('button',{type:'button',class:'b ico','aria-label':'Step back',disabled:!st.i,onclick:()=>{para();pasa(-1)}},ic('prev')),btn(st.i===L.length-1?(st.k<X.f.length-1?'Next formula':'Again'):'Next step',()=>{para();if(st.i===L.length-1){if(st.k<X.f.length-1)st.k++;st.i=0;A.save();ver()}else pasa(1)},'',tm?'':'fuerte'),tm?btn('Pause',()=>{para();ver()},'stop'):btn('Play',anda,'play')),
   fin&&h('div',{class:'fxa'},an.filter(x=>x[2]).map(([x,c,t])=>h('p',{},h('b',{class:'fx-'+c},x),h('span',{},t)))),
   h('div',{class:'fila fxl','aria-label':'Excel language'},LG.map(([k,n])=>h('button',{type:'button',class:'b mini'+(lg()===k?' am':''),'aria-pressed':String(lg()===k),onclick:()=>{ST.xl=k;guarda();ver()}},n))));
  if(st.i>0)ayudaAlto($('.sel',izq))}
 el.mas(caja);ver()};

/* cells: d de la hoja (columnas x filas), busca:[celdas], nombra:[celdas], dibujo:[celdas], fin */
W.cells=(el,o,A)=>{
 const st=A.st;st.k=st.k||0;st.p=st.p||[];const F=o.filas||8,NC=o.cols||7,G=Array.from({length:F},()=>Array(NC).fill('')),av=aviso(),ped=h('div'),g=h('div',{class:'tw hoja'}),ops=h('div',{class:'fila'}),fin=h('div');
 const N1=o.busca.length,N2=N1+o.nombra.length,T=()=>st.k<N1?'b':st.k<N2?'n':st.p.length<o.dibujo.length?'d':'';
 const ver=()=>{const t=T(),c=t==='b'?o.busca[st.k]:t==='n'?o.nombra[st.k-N1]:'';ops.textContent='';
  ped.solo(h('p',{class:'gra'},t&&t!=='d'&&h('i',{class:'nt'},`${st.k+1}/${N2}`),' ',t==='b'?`Tap the cell ${c}.`:t==='n'?'What is the name of the yellow cell?':t==='d'?`Paint these cells: ${o.dibujo.filter(x=>!st.p.includes(x)).join(', ')}`:'You found the secret picture.'));
  if(t==='n'){const m=[c,nCol((colN(c[0])+1)%NC)+c.slice(1),c[0]+(+c.slice(1)%F+1),nCol(clamp(+c.slice(1)-1,0,NC-1))+(colN(c[0])+1)],u=[...new Set(m)].sort();u.forEach(x=>ops.mas(h('button',{type:'button',class:'op chica',onclick:()=>{if(x===c){st.k++;av.di(`Yes: column ${c[0]}, row ${c.slice(1)}.`,'si');A.save();ver()}else av.di(`Not yet. The letter is above, the number is on the left.`,'no')}},x)))}
  g.solo(hojaH(G,{sc:1,c:'cua',on:x=>(t==='n')&&(c[0]===x||+c.slice(1)===x)&&st.ay,k:r=>st.p.includes(r)?'pix1':t==='n'&&r===c?'pix1':''}));
  if(!t){fin.textContent='';hecho2(fin,o.fin||'Column first, then row: that is the name of a cell.',A);A.done(true)}};
 g.addEventListener('click',e=>{const d=e.target.closest('td');if(!d)return;const r=d.dataset.r,t=T();if(t==='b'){const c=o.busca[st.k];if(r===c){st.k++;av.di(`${c}: column ${c[0]}, row ${c.slice(1)}.`,'si');A.save();ver()}else av.di(`That is ${r}. ${c} is in column ${c[0]} and row ${c.slice(1)}.`,'no')}else if(t==='d'){if(st.p.includes(r))return;if(o.dibujo.includes(r)){st.p.push(r);son.tap();av.di('');A.save();ver()}else av.di(`${r} is not in the list.`,'no')}});
 el.mas(ped,ops,av,g,fin);ver()};

/* entry: d:[[tabla]], lo que hay que copiar */
W.entry=(el,o,A)=>{
 const st=A.st;st.c=st.c||{};const D=o.d,NC=D[0].length,NR=D.length,R=[];D.forEach((r,y)=>r.forEach((x,c)=>R.push(nCol(c)+(y+1))));const quiere=r=>D[+r.slice(1)-1][colN(r[0])];
 const av=aviso(),t=h('div',{class:'tw hoja'}),n=h('p',{class:'gra num',role:'status'}),fin=h('div'),I={};
 const bien=r=>String(st.c[r]??'').trim().toLowerCase()===quiere(r).toLowerCase();
 const cta=()=>{const k=R.filter(bien).length;n.textContent=`${k} of ${R.length} cells`;if(k===R.length&&!A.st.f){A.st.f=1;A.save();remata()}};
 const remata=()=>{fin.textContent='';hecho2(fin,'Look: words go to the left and numbers go to the right. Excel knows that they are numbers.',A);A.done(true)};
 const rev=r=>{const i=I[r],v=String(st.c[r]??'').trim();i.parentNode.classList.toggle('verde',v!==''&&bien(r));i.parentNode.classList.toggle('rojo',v!==''&&!bien(r));if(v!==''&&!bien(r)){const q=quiere(r);av.di(/^\d/.test(q)&&/^\d+\s*\D+$/.test(v)?'Only the number. The word goes in the title of the column.':/^\d/.test(q)&&!/\d/.test(v)?`${r} needs a number.`:`Look at ${r} again.`,'no')}cta()};
 const va=(r,dx,dy)=>{const x=colN(r[0])+dx,y=+r.slice(1)+dy,q=x>=NC?nCol(0)+(y+1):y>NR?nCol(x+1)+'1':x<0||y<1?'':nCol(x)+y;if(I[q]){I[q].focus();I[q].select()}};
 t.solo(h('table',{class:'xl ent'},h('thead',{},h('tr',{},h('th',{}),D[0].map((_,x)=>h('th',{},nCol(x))))),h('tbody',{},D.map((f,y)=>h('tr',{},h('th',{},y+1),f.map((x,c)=>{const r=nCol(c)+(y+1),i=I[r]=h('input',{type:'text','aria-label':r,autocomplete:'off',autocorrect:'off',autocapitalize:'sentences',spellcheck:'false',enterkeyhint:'next',value:st.c[r]??'',inputmode:/^\d/.test(x)?'decimal':'text',class:/^\d/.test(x)?'n':'',onchange:()=>{st.c[r]=i.value.trim();A.save();rev(r)},onkeydown:e=>{const K={Enter:[0,e.shiftKey?-1:1],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(K){e.preventDefault();va(r,...K)}}});return h('td',{class:y?'':'cb'},i)}))))));
 el.mas(h('div',{class:'dosc'},h('div',{class:'p gr'},h('h3',{},'The list on paper'),h('ul',{class:'papel'},D.slice(1).map(r=>h('li',{},h('b',{},r[0]),h('span',{},r.slice(1).join(' · '))))),h('p',{class:'mut'},'Titles: '+D[0].join(', ')+'.'),h('ul',{class:'bul'},h('li',{},h('kbd',{},'Tab'),' goes to the right.'),h('li',{},h('kbd',{},'Enter'),' goes down.'),h('li',{},'A mistake? Click the cell and write again.'))),h('div',{},t,h('div',{class:'fila sep'},n))),av,fin);
 R.forEach(r=>{if(st.c[r])rev(r)});av.di('');cta();if(st.f)remata()};

/* format: d:[[tabla]], m:[misiones: 'neg','color','ancho','cen','euro','borde'] */
W.format=(el,o,A)=>{
 const st=A.st;st.k=st.k||0;st.e=st.e||{};let sel=st.s||'A2';const D=o.d,NR=D.length,NC=D[0].length,ce=o.euro||'B';
 const M={neg:['Make the titles bold.','Click the number 1 on the left to choose the complete row. Then press B.','1','neg'],color:['Give the titles a colour.','The titles are in row 1. Choose the row and press the paint bucket.','1','color'],ancho:['Column A is too narrow. We cannot read the names.','Click the letter A. Then press the arrows ↔ to make it wider.','A','ancho'],cen:['Put the titles in the centre.','Choose row 1 and press the centre button.','1','cen'],euro:[`The numbers in column ${ce} are money. Show them in euros.`,`Click the letter ${ce}. Then press €.`,ce,'euro'],borde:['Draw the lines of the table.','Click the corner, on the left of A, to choose everything. Then press the borders button.','*','borde']};
 const av=aviso(),ped=h('div'),bar=h('div',{class:'fila cinta',role:'toolbar','aria-label':'Home'}),g=h('div',{class:'tw hoja'}),fin=h('div');
 const en=(r)=>sel==='*'||sel===r||sel===r[0]||sel===r.slice(1),q=(r,k)=>['*',r,r[0],r.slice(1)].some(z=>st.e[z+k]);
 const B=[['neg',h('b',{},'B'),'Bold'],['color',h('span',{class:'cubo'}),'Fill colour'],['cen',h('span',{class:'lin3'}),'Centre'],['borde',h('span',{class:'rej'}),'Borders'],['euro','€','Money'],['ancho','↔','Column width']];
 const ver=()=>{const m=M[o.m[st.k]];ped.solo(h('p',{class:'gra'},m&&h('i',{class:'nt'},`${st.k+1}/${o.m.length}`),' ',m?m[0]:'Now everybody can read your table.'));
  bar.solo(B.map(([k,x,t])=>h('button',{type:'button',class:'b ico','aria-label':t,title:t,onclick:()=>da(k)},x)),m&&btn('Hint',()=>av.di(m[1],'pista'),'bulb','mini am'));
  const tb=hojaH(D,{sc:1,c:'cin '+(q('A1','borde')||st.e['*borde']?'conb ':'')+(st.e.Aancho||st.e['*ancho']?'anch':'estr'),on:x=>sel==='*'||String(x)===sel,k:r=>[en(r)?'usa':'',q(r,'neg')?'neg':'',q(r,'color')?'colr':'',q(r,'cen')?'cen':/^\d/.test(D[+r.slice(1)-1][colN(r[0])])?'n':''].join(' '),v:(r,x)=>q(r,'euro')&&/^\d/.test(x)?(+x).toFixed(2)+' €':x});$('thead th',tb).dataset.todo=1;g.solo(tb);
  if(!m){fin.textContent='';hecho2(fin,'In Excel these buttons are in Home (Inicio).',A);A.done(true)}};
 const da=k=>{const m=M[o.m[st.k]];st.e[sel+k]=!st.e[sel+k];son.tap();if(m&&k===m[3]){if(sel===m[2]||(m[2]==='1'&&sel==='*'&&k!=='color')){st.e[sel+k]=true;st.k++;A.save();av.di('That is it.','si');ver();return}st.e[sel+k]=false;av.di(`First choose ${m[2]==='*'?'everything':m[2]==='1'?'row 1':'column '+m[2]}. ${m[1]}`,'no')}else if(m)av.di('You changed something. Look for the button of this mission.','pista');A.save();ver()};
 g.addEventListener('click',e=>{const t=e.target.closest('th,td');if(!t)return;sel=t.dataset.todo?'*':t.dataset.col||t.dataset.fila||t.dataset.r;st.s=sel;A.save();ver()});
 el.mas(ped,bar,av,g,fin);ver()};

/* range: d, m:[[rango,encargo]], q:[[rango,[opciones]]] */
W.range=(el,o,A)=>{
 const st=A.st;st.k=st.k||0;let a=null,b=null,dr=false;const av=aviso(),ped=h('div'),ops=h('div',{class:'fila'}),g=h('div',{class:'tw hoja'}),fin=h('div'),N=o.m.length,NT=N+o.q.length;
 const nor=(x,y)=>{const L=rangoC(x,y);return L[0]+(L.length>1?':'+L[L.length-1]:'')};
 const ver=()=>{const s=st.k<N,m=o.m[st.k],q=o.q[st.k-N];ops.textContent='';ped.solo(h('p',{class:'gra'},st.k<NT&&h('i',{class:'nt'},`${st.k+1}/${NT}`),' ',s?m[1]:q?'What is the name of the blue range?':'You can choose any group of cells.'));
  if(q)q[1].forEach(x=>ops.mas(h('button',{type:'button',class:'op chica',onclick:()=>{if(x===q[0]){st.k++;av.di(`Yes: from ${x.replace(':',' to ')}.`,'si');A.save();ver()}else av.di('Not yet. First cell, two dots, last cell.','no')}},x)));
  if(s)ops.mas(h('span',{class:'gra'},a?nor(a,b):'Press the first cell and drag to the last one.'),a&&btn('Check',()=>{const v=nor(a,b);if(v===m[0]){st.k++;a=b=null;av.di(`${v}: ${rangoC(...v.split(':')).length} cells.`,'si');A.save();ver()}else av.di(`You chose ${v}. ${m[2]||'Look at the first cell and at the last one.'}`,'no')},'ok','fuerte'));
  const Z=s?(a?rangoC(a,b):[]):q?rangoC(...q[0].split(':')):[];g.solo(hojaH(o.d,{k:r=>[/^\d/.test(o.d[+r.slice(1)-1][colN(r[0])])?'n':'',Z.includes(r)?'usa ya':''].join(' ')}));
  if(st.k>=NT){fin.textContent='';hecho2(fin,'B2:B6 means: from B2 to B6. The two dots mean “to”.',A);A.done(true)}};
 const de=e=>{const t=document.elementFromPoint(e.clientX,e.clientY);return t&&t.closest&&t.closest('td[data-r]')&&g.contains(t)?t.closest('td').dataset.r:''};
 g.addEventListener('pointerdown',e=>{if(st.k>=N)return;const r=de(e);if(!r)return;e.preventDefault();if(e.pointerType!=='mouse'&&a&&!dr&&a===b&&r!==a){b=r;ver();return}a=b=r;dr=true;ver()});
 const mv=e=>{if(!dr)return;const r=de(e);if(r&&r!==b){b=r;ver()}},up=()=>{dr=false};addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);fuera(()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)});
 el.mas(ped,ops,av,g,fin);ver()};

/* chart: d:[[etiqueta,número]], t:título correcto, ts:[títulos], x, y, u */
W.chart=(el,o,A)=>{
 const st=A.st;st.v=st.v||o.d.slice(1).map(r=>+r[1]);st.e=st.e||0;st.t=st.t||'';st.ti=st.ti??-1;const C=['#8ccbee','#ffd75e','#8fd3a2','#ff9f73','#b9a2ea','#ff8a80'],av=aviso(),gr=h('div',{class:'p gr graf'}),l=h('div',{class:'p gr'});const N=o.d.slice(1).map(r=>r[0]);
 const dib1=()=>{const V=st.v,mx=Math.max(1,...V),P=Math.ceil(mx/4)||1,top=P*4,W0=420,H=230,x0=46,y0=190,an=(W0-x0-14)/V.length;let s='';if(!st.t)return`<text x="210" y="115" text-anchor="middle" font-size="16" fill="#4a5170">Choose a chart</text>`;
  if(st.t==='pie'){const T=V.reduce((a,b)=>a+b,0)||1;let g=-Math.PI/2;V.forEach((v,i)=>{const z=v/T*Math.PI*2,x1=130+80*Math.cos(g),y1=122+80*Math.sin(g),x2=130+80*Math.cos(g+z),y2=122+80*Math.sin(g+z);s+=v===T?`<circle cx="130" cy="122" r="80" fill="${C[i%6]}"/>`:`<path d="M130 122 ${x1} ${y1}A80 80 0 ${z>Math.PI?1:0} 1 ${x2} ${y2}z" fill="${C[i%6]}" stroke="#fff" stroke-width="2"/>`;s+=`<rect x="250" y="${60+i*24}" width="14" height="14" rx="3" fill="${C[i%6]}"/><text x="272" y="${72+i*24}" font-size="14" fill="#131a3a">${N[i]}: ${Math.round(v/T*100)}%</text>`;g+=z})}
  else{for(let k=0;k<=4;k++){const y=y0-k*36;s+=`<path d="M${x0} ${y}H${W0-10}" stroke="#131a3a22"/><text x="${x0-8}" y="${y+5}" text-anchor="end" font-size="13" fill="#4a5170">${k*P}</text>`}
   if(st.t==='bar')V.forEach((v,i)=>{const hh=v/top*144;s+=`<rect x="${x0+an*i+an*.18}" y="${y0-hh}" width="${an*.64}" height="${hh}" rx="4" fill="${C[0]}"/><text x="${x0+an*(i+.5)}" y="${y0-hh-6}" text-anchor="middle" font-size="13" font-weight="600" fill="#131a3a">${v}</text>`});else{s+=`<polyline points="${V.map((v,i)=>`${x0+an*(i+.5)},${y0-v/top*144}`).join(' ')}" fill="none" stroke="#1f3fd1" stroke-width="3"/>`;V.forEach((v,i)=>s+=`<circle cx="${x0+an*(i+.5)}" cy="${y0-v/top*144}" r="5" fill="#1f3fd1"/>`)}
   N.forEach((n,i)=>s+=`<text x="${x0+an*(i+.5)}" y="${y0+18}" text-anchor="middle" font-size="13" fill="#131a3a">${n}</text>`);if(st.x)s+=`<text x="${(x0+W0)/2}" y="226" text-anchor="middle" font-size="13" font-weight="600" fill="#131a3a">${o.x}</text><text x="12" y="118" text-anchor="middle" font-size="13" font-weight="600" fill="#131a3a" transform="rotate(-90 12 118)">${o.y}</text>`}
  if(st.ti>=0)s+=`<text x="210" y="24" text-anchor="middle" font-size="17" font-weight="700" fill="#131a3a">${o.ts[st.ti]}</text>`;return s};
 const paso=(n,t,...k)=>h('div',{class:'psg'+(st.e===n-1?' va':'')},h('h3',{},n+'. '+t),h('div',{class:'fila'},...k));
 const ver=()=>{gr.solo(svg('0 0 420 236',dib1(),{alt:'Chart'}));
  l.solo(paso(1,'Choose the chart',[['bar','Columns'],['line','Line'],['pie','Pie']].map(([k,n])=>h('button',{type:'button',class:'b'+(st.t===k?' fuerte':''),'aria-pressed':String(st.t===k),onclick:()=>{st.t=k;son.tap();if(k===o.g){st.e=Math.max(st.e,1);av.di(o.b,'si')}else av.di(k==='pie'?'A pie shows the parts of one total. Here we want to compare. Try another one.':'A line shows how something changes in time. Try another one.','no');A.save();ver()}},n))),
   st.e>0&&paso(2,'Choose the best title',o.ts.map((t,i)=>h('button',{type:'button',class:'b'+(st.ti===i?' fuerte':''),onclick:()=>{st.ti=i;if(t===o.t){st.e=Math.max(st.e,2);av.di('It says what we see in the chart.','si')}else av.di('Not yet. Can somebody understand the chart only with this title?','no');A.save();ver()}},t))),
   st.e>1&&paso(3,'Name the axes',btn(st.x?'The axes have names':'Add the names',()=>{st.x=1;st.e=3;av.di(o.x+' and '+o.y+'. Now nobody has to guess.','si');A.save();ver();A.done(true)},st.x?'ok':'plus',st.x?'':'fuerte')),
   st.e>2&&paso(4,'Change the data',st.v.map((v,i)=>h('label',{class:'c'},N[i],h('input',{type:'number',min:0,max:99,inputmode:'numeric',value:v,onchange:e=>{st.v[i]=clamp(Math.round(+e.target.value)||0,0,99);A.save();ver()}})))),st.e>2&&h('p',{class:'gra'},'The chart follows the table.'))};
 el.mas(h('div',{class:'dosc'},l,h('div',{},gr,av)));ver();if(st.x)A.done(true)};
