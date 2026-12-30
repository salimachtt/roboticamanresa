/* Ejercicios generales: preguntas, clasificar, unir, ordenar, frase, lista de trabajo, salida, votar, tarjetas, hablar y pruebas */
'use strict';
const hecho2=(el,t,A,otra=true)=>{el.mas(h('div',{class:'fin p'},ic('ok'),h('span',{},t),otra&&btn('Do it again',A.again,'again','mini')))};
const cualquiera=x=>Array.isArray(x)?codigo(x):x&&x.svg?svg(x.vb||'0 0 200 150',x.svg,{class:'qimg',alt:x.alt}):x&&x.t?tabla(x.t):h('span',{},x);

/* quiz: q:[[pregunta,[opciones],correcta,porqué,extra?]] */
W.quiz=(el,o,A)=>{
 const st=A.st,Q=o.q;st.i=st.i||0;st.b=st.b||0;let falla=false;
 const c=h('div',{class:'pq'});el.mas(c);
 const ver=()=>{c.textContent='';
  if(st.i>=Q.length){hecho2(c,st.b===Q.length?`All ${Q.length} right the first time.`:`Finished. ${st.b} of ${Q.length} right the first time.`,A);c.mas(h('ul',{class:'lim'},Q.map(q=>h('li',{class:'p rq'},h('span',{},K(q[0])),h('b',{},cualquiera(K(q[1])[q[2]]))))));A.done(true);return}
  const[q,ops,r,por,ex]=Q[st.i];falla=false;const av=aviso();
  const sig=btn(st.i+1<Q.length?'Next question':'Finish',()=>{st.i++;A.save();ver()},'next','fuerte');sig.hidden=true;
  const bs=(o.fijo?ops.map((x,i)=>i):shuf(ops.map((x,i)=>i))).map(i=>{const b=h('button',{type:'button',class:'op',onclick:()=>{if(i===r){b.classList.add('si');bs.forEach(x=>x.disabled=true);if(!falla)st.b++;st.i;av.di(por||'Yes, that is right.','si');sig.hidden=false;sig.focus({preventScroll:true})}else{b.classList.add('no');b.disabled=true;falla=true;av.di('Not yet. Try another answer.','no')}}},cualquiera(ops[i]));return b});
  c.mas(h('div',{class:'fila sep'},h('h2',{},q),h('div',{class:'puntos','aria-label':`Question ${st.i+1} of ${Q.length}`},Q.map((_,i)=>h('i',{class:i<st.i?'si':''})))),ex&&cualquiera(ex),h('div',{class:'ops'},bs),h('div',{class:'fila sep'},av,sig))};
 ver()};

/* sort: c:[columnas], i:[[texto,columna,porqué]] */
W.sort=(el,o,A)=>{
 const st=A.st;if(!st.o){st.o=shuf(o.i.map((_,i)=>i));st.i=0}const av=aviso(),carta=h('div',{class:'carta'}),fin=h('div');
 const cols=o.c.map((t,j)=>h('button',{type:'button',class:'col t'+j,onclick:()=>{if(st.i>=st.o.length)return;const x=o.i[st.o[st.i]];if(x[1]===j){av.di(x[2]||'Yes.','si');st.i++;A.save();ver()}else av.di(x[3]||'Not yet. Think again: '+(o.pista||'where does it go?'),'no')}},h('b',{},t)));
 const ver=()=>{cols.forEach((c,j)=>{c.querySelectorAll('.fi').forEach(x=>x.remove());st.o.slice(0,st.i).filter(k=>o.i[k][1]===j).forEach(k=>c.mas(h('span',{class:'fi'},o.i[k][0])))});
  if(st.i>=st.o.length){carta.hidden=true;fin.textContent='';hecho2(fin,o.fin||'Everything is in its place.',A);A.done(true)}else carta.textContent=o.i[st.o[st.i]][0]};
 el.mas(carta,h('div',{class:'cols',style:`--n:${o.c.length}`},cols),av,fin);ver()};

/* match: p:[[izquierda,derecha]] */
W.match=(el,o,A)=>{
 const st=A.st;if(!st.r){st.r=mix(o.p.map((_,i)=>i));st.l=o.p.map((_,i)=>i);st.ok=[]}const av=aviso(),c=h('div',{class:'par'}),fin=h('div');let sel=-1;
 const ver=()=>{c.textContent='';st.l.forEach((i,f)=>{const j=st.r[f];
   c.mas(h('button',{type:'button',class:'op '+(st.ok.includes(i)?'t'+st.ok.indexOf(i)%6:sel===i?'sel':''),disabled:st.ok.includes(i),'aria-pressed':String(sel===i),onclick:()=>{sel=sel===i?-1:i;son.tap();ver()}},cualquiera(o.p[i][0])),
    h('button',{type:'button',class:'op '+(st.ok.includes(j)?'t'+st.ok.indexOf(j)%6:''),disabled:st.ok.includes(j),onclick:()=>{if(sel<0){av.di('First tap one on the left.','pista');return}if(sel===j){st.ok.push(j);sel=-1;av.di(o.p[j][2]||'They go together.','si');A.save();ver()}else av.di('Not yet. Try a different one.','no')}},cualquiera(o.p[j][1])))});
  if(st.ok.length===o.p.length){fin.textContent='';hecho2(fin,'All the pairs are ready.',A);A.done(true)}};
 el.mas(c,av,fin);ver()};

/* order: i:[en el orden correcto] */
W.order=(el,o,A)=>{
 const st=A.st;if(!st.m){st.m=mix(o.i.map((_,i)=>i));st.n=0}const av=aviso(),li=h('ol',{class:'ord'}),ch=h('div',{class:'ops'}),fin=h('div');
 const ver=()=>{li.textContent='';o.i.slice(0,st.n).forEach(x=>li.mas(h('li',{},x)));ch.textContent='';
  st.m.filter(i=>i>=st.n).forEach(i=>ch.mas(h('button',{type:'button',class:'op',onclick:e=>{if(o.i[i]===o.i[st.n]){st.n++;av.di('Yes, that is number '+st.n+'.','si');A.save();ver()}else{av.di(st.n?'Not yet. What happens after “'+o.i[st.n-1]+'”?':'Not yet. What happens first?','no')}}},o.i[i])));
  if(st.n>=o.i.length){fin.textContent='';hecho2(fin,o.fin||'That is the right order.',A);A.done(true)}};
 el.mas(li,ch,av,fin);ver()};

/* fill: t:[texto, {o:[opciones],a:índice|undefined,h:pista}], out?:f(valores)=>nodo */
W.fill=(el,o,A)=>{
 const st=A.st;st.v=st.v||{};const av=aviso(),sal=h('div'),hu=[];let n=0;
 const f=h('div',{class:'frase'},o.t.map((x,j)=>{if(typeof x==='string')return x==='\n'?h('br'):j&&typeof o.t[j-1]!=='string'?x.replace(/^[.,;:!?”]+/,''):x;const k=n++,s=h('select',{'aria-label':x.l||'Choose','data-n':k,onchange:()=>{st.v[k]=s.value;s.className='';A.save();sale();mira()}},h('option',{value:''},x.l||'choose…'),x.o.map((t,i)=>h('option',{value:i},t)));s.value=st.v[k]??'';hu.push([s,x]);const y=o.t[j+1],m=typeof y==='string'&&y.match(/^[.,;:!?”]+/);return m?h('span',{class:'nw'},s,m[0]):s}));
 const vals=()=>hu.map(([s,x])=>s.value===''?'':x.o[+s.value]);
 const sale=()=>{sal.textContent='';if(o.out){const r=o.out(vals());if(r)sal.mas(r)}};
 const mira=ya=>{const falta=hu.filter(([s])=>s.value==='').length;if(falta){if(ya)av.di(falta===1?'One gap is still empty.':falta+' gaps are still empty.','pista');return}
  if(!ya&&hu.some(([s,x])=>x.a!==undefined))return;let mal=0,p='';hu.forEach(([s,x])=>{if(x.a===undefined)return;const b=[].concat(x.a).includes(+s.value);s.className=b?'si':'no';if(!b){mal++;p=p||x.h||''}});
  if(mal){av.di((mal===1?'One gap needs another look. ':mal+' gaps need another look. ')+p,'no');A.done(false)}else{av.di(o.fin||'The sentence is ready. Read it aloud.','si');A.done(true)}};
 el.mas(f,sal,h('div',{class:'fila'},hu.some(([,x])=>x.a!==undefined)&&btn('Check',()=>mira(true),'ok','fuerte'),btn('Start again',A.again,'again'),av));sale();if(hu.every(([s])=>s.value!=='')&&hu.every(([,x])=>x.a===undefined))A.done(true)};

/* make: m minutos, i:[pasos], r papeles, b programa, x fórmulas, tb tabla, d descargas, a ayuda, u enlaces */
const PAPEL={p:['Planner: reads the steps and watches the time','Builder: works with the pieces or the mouse','Tester: tries it and says what happens','Reporter: writes the notes and speaks'],d:['Planner: reads the steps and watches the time','Driver: uses the mouse and the keyboard','Checker: looks for mistakes','Reporter: writes the notes and speaks']};
const FES={COUNTIF:'CONTAR.SI',COUNTA:'CONTARA',AVERAGE:'PROMEDIO',SUM:'SUMA',IF:'SI'},enEs=f=>f.split(/("[^"]*")/).map((t,i)=>i%2?t:t.replace(/\b(COUNTIF|COUNTA|AVERAGE|SUM|IF)\(/g,(_,n)=>FES[n]+'(').replace(/,/g,';').replace(/(\d)\.(\d)/g,'$1,$2')).join('');
W.make=(el,o,A)=>{
 const st=A.st;st.c=st.c||{};const s=ses(R.id),b=o.b===1?(kit()==='e'&&s.be||s.b):K(o.b),x=pant(R.id).find(y=>y.id===R.p);
 const L=(K(o.i)||[]).map((t,i)=>{const e=h('button',{type:'button',class:'tarea',role:'checkbox','aria-checked':String(!!st.c[i]),onclick:()=>{st.c[i]=!st.c[i];e.setAttribute('aria-checked',String(st.c[i]));son.tap();A.save();A.done(L.every((_,j)=>st.c[j]))}},h('i',{},ic('ok')),h('span',{},K(t)));return e});
 const lado=h('div',{class:'gr'});
 if(x&&x.m)lado.mas(h('div',{class:'p tpo'},h('b',{'data-rel':x.m+':00'},x.m+':00'),h('div',{class:'fila cen'},btn('Start the timer',()=>cuenta(x.m),'play','am'))));
 const fi=(s.fi||[]).find(f=>f===R.id+'.pdf');if(fi)o={...o,d:[...(o.d||[]),[fi,'Worksheet to print (PDF)']]};
 if(o.d&&o.d.length)lado.mas(h('div',{class:'p gr'},h('h3',{},'Files'),o.d.map(([f,t])=>h('a',{class:'b am',href:'files/'+f,...(/pdf$/.test(f)?{target:'_blank',rel:'noopener'}:{download:f})},ic('down'),h('span',{},t)))));
 if(o.u)lado.mas(h('div',{class:'p gr'},o.u.map(([u,t])=>h('a',{class:'b am',href:u,target:'_blank',rel:'noopener noreferrer'},h('span',{},t)))));
 const det=(t,...k)=>h('details',{class:'p',open:!!o.ab},h('summary',{},t),k);
 if(b)lado.mas(det(o.bt||'Example program',codigo(b),K(o.bn)&&h('p',{class:'chico'},K(o.bn))));
 if(o.x)lado.mas(det('Formulas',tabla([['What it does','Formula'],...o.x.map(([a,f])=>[a,h('div',{},h('b',{class:'fx'},f),enEs(f)!==f&&h('span',{class:'fx'},enEs(f)))])]),o.x.some(x=>enEs(x[1])!==x[1])&&h('p',{class:'chico'},'The second line is for Excel in Spanish.')));
 if(o.tb)lado.mas(det(o.tt||'Table',tabla(o.tb)));
 if(o.a)lado.mas(det('If you get stuck',h('ul',{class:'bul'},K(o.a).map(t=>h('li',{},t)))));
 if(o.r)lado.mas(det('Team jobs',h('ul',{class:'bul'},PAPEL[o.r].map(t=>h('li',{},t))),h('p',{class:'chico'},'Change jobs every session.')));
 el.mas(h('div',{class:lado.childNodes.length?'lat':'gr'},h('div',{class:'gr'},o.antes&&K(o.antes),L),lado.childNodes.length?lado:null))};

/* exit: pregunta de salida y cómo ha ido */
W.exit=(el,o,A)=>{
 const s=ses(R.id),st=A.st;const r=h('p',{class:'p gra',hidden:!st.r},s.qr);
 const C=['I can do it alone','I can do it with help','I need more practice'];
 el.mas(h('div',{class:'saca pide'},s.q),h('div',{class:'fila'},h('span',{},'Say your answer to a partner first.'),btn('Show one answer',()=>{st.r=1;r.hidden=false;A.save();A.done(true)},'bulb','am')),r,
  h('h2',{},'How did it go?'),h('ul',{class:'lim metas2'},s.g.map((g,i)=>h('li',{class:'p'},h('p',{class:'gra'},g),h('div',{class:'caras',role:'group','aria-label':g},C.map((c,j)=>{const b=h('button',{type:'button',class:'cara','aria-pressed':String(st['g'+i]===j),onclick:()=>{st['g'+i]=j;[...b.parentNode.children].forEach((x,n)=>x.setAttribute('aria-pressed',String(n===j)));A.save();son.tap()}},c);return b}))))),
  o.d&&h('div',{class:'fila'},btn('Save my files',null,'ok')))};

/* vote: i:[[nombre,texto,dibujo]] */
W.vote=(el,o,A)=>{
 const st=A.st;st.n=st.n||o.i.map(()=>0);const g=h('div',{class:'votos'}),tot=h('p',{class:'gra',role:'status'});
 const C=o.i.map((x,i)=>{const n=h('b',{class:'gra num'}),b=h('i');const c=h('div',{class:'voto t'+i%6},x[2]&&dib(x[2]),h('h3',{},x[0]),x[1]&&h('p',{},x[1]),h('div',{class:'barra'},b),h('div',{class:'fila sep'},n,h('div',{class:'fila'},h('button',{type:'button',class:'b ico','aria-label':'Take one vote from '+x[0],onclick:()=>{st.n[i]=Math.max(0,st.n[i]-1);ver()}},ic('less')),h('button',{type:'button',class:'b ico fuerte','aria-label':'Vote for '+x[0],onclick:()=>{st.n[i]++;son.tap();ver()}},ic('plus')))));g.mas(c);return[n,b]});
 const ver=()=>{const t=st.n.reduce((a,b)=>a+b,0),m=Math.max(1,...st.n);C.forEach(([n,b],i)=>{n.textContent=st.n[i];b.style.width=st.n[i]/m*100+'%'});const g=st.n.map((v,i)=>v===m&&t?o.i[i][0]:0).filter(Boolean);tot.textContent=!t?'No votes yet.':g.length>1?`${t} votes. It is a tie: ${g.join(' and ')}.`:`${t} ${t===1?'vote':'votes'}. First: ${g[0]}.`;A.save();A.done(t>0)};
 el.mas(g,h('div',{class:'fila sep'},tot,btn('Clear the votes',()=>{st.n=o.i.map(()=>0);ver()},'again','mini')));ver()};

/* draw: sacar una tarjeta. c:[frases], b:botón */
W.draw=(el,o,A)=>{
 const st=A.st;st.v=st.v||[];const c=h('div',{class:'saca'}),n=h('span',{class:'chico'});
 const ver=()=>{c.textContent=st.v.length?o.c[st.v[st.v.length-1]]:o.ini||'Tap the button to take a card.';n.textContent=`${st.v.length} of ${o.c.length} cards`};
 el.mas(c,h('div',{class:'fila sep'},btn(o.b||'New card',()=>{if(st.v.length>=o.c.length)st.v=[];const L=o.c.map((_,i)=>i).filter(i=>!st.v.includes(i));st.v.push(L[Math.random()*L.length|0]);son.tap();A.save();ver();if(st.v.length>=Math.min(3,o.c.length))A.done(true)},'dice','fuerte'),n));ver()};

/* talk: frases para presentar, turno de equipo y cronómetro */
W.talk=(el,o,A)=>{
 const st=A.st;st.e=st.e||6;st.h=st.h||[];const quien=h('p',{class:'gra',role:'status'}),ne=h('b',{class:'gra num'});
 const ver=()=>{ne.textContent=st.e+' teams';quien.textContent=st.q?`Now: team ${st.q}`+(st.h.length>=st.e?' (the last one)':''):'Who goes first?'};
 el.mas(h('div',{class:'lat'},h('div',{class:'gr'},(o.f||[]).map((x,i)=>h('div',{class:'p t'+i%6},h('b',{},x[0]),h('p',{class:'gra'},x[1])))),
  h('div',{class:'gr'},h('div',{class:'p gr'},h('h3',{},'Speaking order'),h('div',{class:'fila sep'},h('button',{type:'button',class:'b ico am','aria-label':'One team less',onclick:()=>{st.e=Math.max(2,st.e-1);st.h=st.h.filter(x=>x<=st.e);A.save();ver()}},ic('less')),ne,h('button',{type:'button',class:'b ico am','aria-label':'One more team',onclick:()=>{st.e=Math.min(12,st.e+1);A.save();ver()}},ic('plus'))),quien,btn('Next team',()=>{if(st.h.length>=st.e)st.h=[];const L=Array.from({length:st.e},(_,i)=>i+1).filter(i=>!st.h.includes(i));st.q=L[Math.random()*L.length|0];st.h.push(st.q);son.tap();A.save();ver();A.done(true)},'dice','fuerte')),
   h('div',{class:'p tpo'},h('b',{'data-rel':(o.m||2)+':00'},(o.m||2)+':00'),h('div',{class:'fila cen'},btn('Start speaking',()=>cuenta(o.m||2),'play','am'))),
   o.pub&&h('div',{class:'p gr'},h('h3',{},'The audience'),h('ul',{class:'bul'},o.pub.map(x=>h('li',{},x)))))));ver()};

/* tally: n pruebas, partes:[nombres], sim:prob, mot:[motivos] */
W.tally=(el,o,A)=>{
 const st=A.st,P=o.partes||['Result'],N=o.n||10;st.r=st.r||P.map(()=>[]);st.m=st.m||{};const g=h('div',{class:'gr'}),av=aviso();
 const ver=()=>{g.textContent='';P.forEach((p,k)=>{const r=st.r[k],ok=r.filter(Boolean).length,pc=r.length?Math.round(ok/r.length*100):0;
  g.mas(h('div',{class:'p gr'},h('div',{class:'fila sep'},h('h2',{},p),h('b',{class:'gra num '+(r.length===N?(pc>=80?'bien':pc>=60?'medio':'bajo'):'')},r.length?`${ok} of ${r.length}  =  ${pc}%`:'No tests yet')),
   h('div',{class:'casillas'},Array.from({length:N},(_,i)=>h('button',{type:'button',class:'cas '+(r[i]===1?'si':r[i]===0?'no':''),'aria-label':`${o.una||'Test'} ${i+1}: ${r[i]===1?'worked':r[i]===0?'did not work':'empty'}`,disabled:i>r.length,onclick:()=>{if(i===r.length)r.push(1);else r[i]=r[i]?0:1;fin()}},r[i]===1?ic('ok'):r[i]===0?ic('no'):i+1))),
   h('div',{class:'fila'},btn('It worked',()=>{if(r.length<N){r.push(1);son.ok();fin()}},'ok','am'),btn('Not this time',()=>{if(r.length<N){r.push(0);son.no();fin()}},'no'),o.sim&&btn('Simulate one',()=>{if(r.length<N){const v=Math.random()<(Array.isArray(o.sim)?o.sim[k]:o.sim)?1:0;r.push(v);v?son.ok():son.no();fin()}},'dice'),r.length>0&&btn('Undo',()=>{r.pop();fin()},'again','mini')),
   o.mot&&r.includes(0)&&h('label',{class:'c'},'What was the most common problem?',(()=>{const s=h('select',{onchange:()=>{st.m[k]=s.value;A.save()}},h('option',{value:''},'choose…'),o.mot.map(x=>h('option',{},x)));s.value=st.m[k]||'';return s})())))});
  if(P.length>1&&st.r.every(r=>r.length===N)){const v=st.r.map(r=>r.filter(Boolean).length),m=Math.min(...v),q=P.filter((_,i)=>v[i]===m);av.di(m===N?'Every test worked. Try a harder test.':`Work on this part first: ${q.join(' and ')}.`,'pista')}else av.di('')};
 const fin=()=>{A.save();ver();A.done(st.r.every(r=>r.length===N))};
 el.mas(g,av);ver()};

/* compare: versión 1 y 2 sobre 10 */
W.compare=(el,o,A)=>{
 const st=A.st;st.v=st.v||[o.v?o.v[0]:6,o.v?o.v[1]:6];const g=h('div',{class:'bars'}),t=h('p',{class:'gra',role:'status'});
 const ver=()=>{g.textContent='';[0,1].forEach(i=>g.mas(h('div',{class:'bar1'},h('b',{class:'num'},st.v[i]*10+'%'),h('div',{class:'bcol'},h('i',{class:'v'+i,style:`height:${st.v[i]*10}%`})),h('span',{},'Version '+(i+1)))));const d=(st.v[1]-st.v[0])*10;t.textContent=!st.x?'Move the sliders to your results.':d>0?`Version 2 is better by ${d} points. ${d<=10?'It is only one test of difference: test again to be sure.':'The change worked.'}`:d===0?'Both versions work the same. Try a different change.':`Version 2 is worse by ${-d} points. That is also a result: go back and change something else.`};
 const pas=i=>h('label',{class:'c'},'Version '+(i+1)+': how many of 10 tests worked?',(()=>{const r=h('input',{type:'range',min:0,max:10,step:1,oninput:()=>{st.v[i]=+r.value;st.x=1;A.save();ver();A.done(!!st.c)}});r.value=st.v[i];return r})());
 const s=h('select',{onchange:()=>{st.c=s.value;A.save();A.done(!!st.c)}},h('option',{value:''},'choose…'),(o.c||[]).map(x=>h('option',{},x)));s.value=st.c||'';
 el.mas(h('div',{class:'dos'},h('div',{class:'p'},g),h('div',{class:'p gr'},pas(0),pas(1),h('label',{class:'c'},'What is the only thing you changed?',s),t)));ver()};
