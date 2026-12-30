/* Hoja de cálculo de prácticas. Fórmulas en inglés, español o catalán; separador ; o , y decimales con coma o punto. */
'use strict';
const ALI={SUMA:'SUM',PROMEDIO:'AVERAGE',MITJANA:'AVERAGE','CONTAR.SI':'COUNTIF','COMPTA.SI':'COUNTIF',CONTARSI:'COUNTIF',CONTARA:'COUNTA',COMPTAA:'COUNTA',CONTAR:'COUNT',COMPTA:'COUNT',SI:'IF',REDONDEAR:'ROUND',ARRODONEIX:'ROUND'};
const Err=(t,m)=>Object.assign(new Error(m),{x:t});
const aNum=v=>{if(v===''||v==null)return 0;if(typeof v==='boolean')return+v;if(typeof v==='number')return v;const s=String(v).trim().replace(',','.');if(s!==''&&!isNaN(s))return+s;throw Err('#VALUE!','One of the cells has text, not a number.')};
const colN=c=>c.charCodeAt(0)-65,nCol=n=>String.fromCharCode(65+n);
const leeCelda=t=>{const s=String(t??'').trim();if(s==='')return'';if(/^-?\d+([.,]\d+)?$/.test(s))return+s.replace(',','.');return s};
/* get(ref) devuelve el valor de la celda */
function calc(f,get){
 let s=f.trim().replace(/^=/,''),i=0;const pc=s.includes(';');let prof=0;
 const sp=()=>{while(s[i]===' ')i++};
 const falta=m=>{throw Err('#ERROR!',m)};
 const rango=(a,b)=>{const m=/([A-Z])(\d+)/,p=m.exec(a),q=m.exec(b),r=[];for(let y=Math.min(+p[2],+q[2]);y<=Math.max(+p[2],+q[2]);y++)for(let x=Math.min(colN(p[1]),colN(q[1]));x<=Math.max(colN(p[1]),colN(q[1]));x++)r.push(get(nCol(x)+y));return r};
 const plano=a=>a.flatMap(x=>Array.isArray(x)?x:[x]);
 const nums=a=>a.flatMap(x=>Array.isArray(x)?x.filter(v=>typeof v==='number'):[aNum(x)]);
 const F={SUM:a=>nums(a).reduce((x,y)=>x+y,0),AVERAGE:a=>{const n=nums(a);if(!n.length)throw Err('#DIV/0!','There are no numbers in that range.');return n.reduce((x,y)=>x+y,0)/n.length},
  MAX:a=>Math.max(...(nums(a).length?nums(a):[0])),MIN:a=>Math.min(...(nums(a).length?nums(a):[0])),COUNT:a=>nums(a).length,COUNTA:a=>plano(a).filter(v=>v!==''&&v!=null).length,
  COUNTIF:a=>{if(a.length!==2)falta('COUNTIF needs a range and what to look for.');const c=String(a[1]),m=/^(<=|>=|<>|<|>|=)?(.*)$/.exec(c),v=leeCelda(m[2]);return plano([a[0]]).filter(x=>x!==''&&(typeof v==='number'?typeof x==='number':true)&&cmp(x,m[1]||'=',v)).length},
  IF:a=>{if(a.length<2)falta('IF needs three parts: the question, yes, no.');return a[0]?a[1]:a.length>2?a[2]:false},ROUND:a=>{const p=10**aNum(a[1]??0);return Math.round(aNum(a[0])*p)/p}};
 const cmp=(a,o,b)=>{if(typeof a==='string'||typeof b==='string'){a=String(a).toLowerCase();b=String(b).toLowerCase()}return{'=':a===b,'<>':a!==b,'<':a<b,'>':a>b,'<=':a<=b,'>=':a>=b}[o]};
 const uno=v=>{if(Array.isArray(v))falta('A range needs a function, for example SUM.');return v};
 const E0=()=>{let a=E1();for(;;){sp();const m=/^(<=|>=|<>|<|>|=)/.exec(s.slice(i));if(!m)return a;i+=m[0].length;a=cmp(uno(a),m[0],uno(E1()))}};
 const E1=()=>{let a=E2();for(;;){sp();if(s[i]!=='&')return a;i++;a=String(uno(a))+String(uno(E2()))}};
 const E2=()=>{let a=E3();for(;;){sp();const c=s[i];if(c!=='+'&&c!=='-'&&c!=='−')return a;i++;const b=E3();a=c==='+'?aNum(uno(a))+aNum(uno(b)):aNum(uno(a))-aNum(uno(b))}};
 const E3=()=>{let a=E4();for(;;){sp();const c=s[i];if(!c||!'*/×÷'.includes(c))return a;i++;const b=aNum(uno(E4()));if('/÷'.includes(c)){if(!b)throw Err('#DIV/0!','You cannot divide by zero or by an empty cell.');a=aNum(uno(a))/b}else a=aNum(uno(a))*b}};
 const E4=()=>{sp();if(s[i]==='-'||s[i]==='−'){i++;return-aNum(uno(E4()))}if(s[i]==='+'){i++;return E4()}let a=E5();sp();while(s[i]==='%'){i++;a=aNum(uno(a))/100;sp()}return a};
 const E5=()=>{sp();if(i>=s.length)falta('The formula is not finished.');
  if(s[i]==='('){i++;const v=E0();sp();if(s[i]!==')')falta('One bracket is missing: )');i++;return v}
  if(/["“”«]/.test(s[i])){let j=i+1;while(j<s.length&&!/["“”»]/.test(s[j]))j++;if(j>=s.length)falta('Close the text with ".');const v=s.slice(i+1,j);i=j+1;return v}
  let m=/^\d+(?:([.,])\d+)?/.exec(s.slice(i));if(m){if(m[1]===','&&prof&&!pc)m=/^\d+/.exec(s.slice(i));i+=m[0].length;return+m[0].replace(',','.')}
  m=/^([A-Za-z])\$?(\d{1,3})(?:\s*:\s*([A-Za-z])\$?(\d{1,3}))?(?![A-Za-z(])/.exec(s.slice(i).replace(/^\$/,''));
  if(m){i+=m[0].length+(s[i]==='$'?1:0);if(m[3])return rango((m[1]+m[2]).toUpperCase(),(m[3]+m[4]).toUpperCase());return get((m[1]+m[2]).toUpperCase())}
  m=/^([A-Za-z][A-Za-z.]*)\s*(\()?/.exec(s.slice(i));if(m){const n=m[1].toUpperCase(),k=ALI[n]||n;if(!m[2]){if(n==='TRUE')return i+=4,true;if(n==='FALSE')return i+=5,false;falta(F[k]?`Add a bracket after ${n}: ${n}(`:`Put quotes around text: "${m[1]}"`)}if(!F[k])falta(`This sheet does not know ${n}.`);i+=m[0].length;prof++;const a=[];sp();if(s[i]===')'){falta(`Tell ${n} which cells to use.`)}for(;;){a.push(E0());sp();if(s[i]===';'||s[i]===','){i++;continue}if(s[i]===')'){i++;break}if(i>=s.length)falta('One bracket is missing: )');falta('Check the part near “'+s.slice(i,i+4)+'”.')}prof--;return F[k](a)}
  falta('Check the part near “'+s.slice(i,i+4)+'”.')};
 const v=uno(E0());sp();if(i<s.length)falta(s[i]===','||s[i]===';'?'Check the part near “'+s.slice(i,i+4)+'”.':s[i]===')'?'There is one bracket too many.':'Check the part near “'+s.slice(i,i+4)+'”.');return v}
/* Valores de una hoja {A1:texto}. Detecta círculos. */
const hojaVal=C=>{const M={},en=new Set();const get=r=>{if(r in M){const v=M[r];if(v instanceof Error)throw v;return v}if(en.has(r))throw Err('#CIRC!','The formula uses its own cell.');const t=C[r];if(typeof t==='string'&&t.trim()[0]==='='){en.add(r);try{M[r]=calc(t,get)}catch(e){M[r]=e.x?e:Err('#ERROR!','Check the formula.')}en.delete(r);if(M[r] instanceof Error)throw M[r];return M[r]}return M[r]=leeCelda(t)};return r=>{try{return get(r)}catch(e){return e}}};
/* Copiar una fórmula moviendo filas y columnas */
const mueve=(f,dy,dx)=>f.replace(/("[^"]*")|(\$?)([A-Za-z])(\$?)(\d{1,3})(?![\d(A-Za-z])/g,(m,q,a,c,b,n)=>q?q:a+(a?c:nCol(colN(c.toUpperCase())+dx))+b+(b?n:+n+dy));
const muestra=(v,f)=>{if(v instanceof Error)return v.x;if(typeof v==='boolean')return v?'TRUE':'FALSE';if(typeof v!=='number')return String(v??'');if(f==='€')return v.toFixed(2)+' €';if(f==='%')return Math.round(v*1000)/10+'%';if(f==='.00')return v.toFixed(2);return nf(v,2)};

/* sheet: d:[[fila]] , f:{columna o celda:formato}, tk:[{t,c,s,to,h}], ch:[ayudas], cc:{celda o columna:f(valor)=>clase}, libre:texto final */
W.sheet=(el,o,A)=>{
 const st=A.st,NC=Math.max(...o.d.map(r=>r.length)),NR=o.d.length;st.c=st.c||{};st.k=st.k||0;
 const ini={};o.d.forEach((r,y)=>r.forEach((x,c)=>{if(x!==''&&x!=null)ini[nCol(c)+(y+1)]=String(x)}));
 const C=()=>({...ini,...st.c});let sel=o.tk[st.k]?.c||'A2',edit=false,ancla=null,ult=null;
 const nom=h('b',{class:'hn'}),inp=h('input',{type:'text','aria-label':'Formula bar',autocomplete:'off',autocapitalize:'characters',autocorrect:'off',spellcheck:'false',enterkeyhint:'done'}),av=aviso(),ped=h('div',{class:'ped'}),g=h('div',{class:'tw hoja'}),fin=h('div');
 const libre=()=>st.k>=o.tk.length;
 const abierta=r=>libre()?!/^[A-Z]1$/.test(r):o.tk[st.k].c===r;
 const V=()=>hojaVal(C());
 const esF=()=>inp.value.trim()[0]==='=';
 const mete=t=>{const a=inp.selectionStart??inp.value.length,b=inp.selectionEnd??a;inp.value=inp.value.slice(0,a)+t+inp.value.slice(b);inp.focus({preventScroll:true});inp.setSelectionRange(a+t.length,a+t.length)};
 const ref=r=>{/* tocar celdas mientras se escribe una fórmula */const p=inp.selectionStart??inp.value.length,an=inp.value.slice(0,p);const m=/[A-Z]\d+$/i.exec(an);if(m&&!/[A-Z]\d+:$/i.test(an)){inp.setSelectionRange(p-m[0].length,p)}mete(r)};
 const pon=(r,t)=>{if(t===(ini[r]??''))delete st.c[r];else st.c[r]=t;A.save()};
 const elige=r=>{sel=r;edit=false;inp.value=C()[r]??'';nom.textContent=r;inp.disabled=!abierta(r);pinta()};
 const rangoDe=(a,b)=>{const m=x=>[colN(x[0]),+x.slice(1)],[x1,y1]=m(a),[x2,y2]=m(b),r=[];for(let y=Math.min(y1,y2);y<=Math.max(y1,y2);y++)for(let x=Math.min(x1,x2);x<=Math.max(x1,x2);x++)r.push(nCol(x)+y);return r};
 function pinta(){const v=V(),c=C(),T=o.tk[st.k],usa=esF()&&edit?[...inp.value.toUpperCase().matchAll(/([A-Z]\d+)(?::([A-Z]\d+))?/g)].flatMap(m=>m[2]?rangoDe(m[1],m[2]):[m[1]]):[];
  const t=h('table',{class:'xl'},h('thead',{},h('tr',{},h('th',{}),Array.from({length:NC},(_,x)=>h('th',{class:sel[0]===nCol(x)?'on':''},nCol(x))))),h('tbody',{},Array.from({length:NR},(_,y)=>h('tr',{},h('th',{class:+sel.slice(1)===y+1?'on':''},y+1),Array.from({length:NC},(_,x)=>{const r=nCol(x)+(y+1),w=v(r),f=o.f&&(o.f[r]||(y&&o.f[r[0]])),cl=o.cc&&(o.cc[r]||(y&&o.cc[r[0]]))&&!(w instanceof Error)&&w!==''?(o.cc[r]||o.cc[r[0]])(w):'';
   return h('td',{'data-r':r,class:[y===0?'cb':'',typeof w==='number'?'n':'',r===sel?'sel':'',T&&T.c===r&&r!==sel?'meta':'',usa.includes(r)?'usa':'',w instanceof Error?'er':'',c[r]&&c[r][0]==='='?'fx':'',cl].join(' ')},muestra(w,f))})))));
  g.solo(t)}
 g.addEventListener('pointerdown',e=>{const d=e.target.closest('td');if(!d)return;const r=d.dataset.r;
  if(edit&&esF()&&r!==sel){e.preventDefault();ref(r);ancla=r;ult=r;pinta();return}
  ancla=null;if(r!==sel)setTimeout(()=>{elige(r);if(abierta(r)&&matchMedia('(pointer:fine)').matches)inp.focus({preventScroll:true})})});
 g.addEventListener('pointermove',e=>{if(!ancla)return;const d=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('td[data-r]');if(!d||d.dataset.r===ult)return;ult=d.dataset.r;const p=inp.selectionStart,an=inp.value.slice(0,p).replace(/[A-Z]\d+(:[A-Z]\d+)?$/i,'');const n=rangoDe(ancla,ult),R0=n[0],R1=n[n.length-1],t=R0===R1?R0:R0+':'+R1;inp.value=an+t+inp.value.slice(p);inp.setSelectionRange(an.length+t.length,an.length+t.length);pinta()});
 const suelta=()=>{ancla=null};addEventListener('pointerup',suelta);addEventListener('pointercancel',suelta);fuera(()=>{removeEventListener('pointerup',suelta);removeEventListener('pointercancel',suelta)});
 inp.addEventListener('input',()=>{edit=true;pinta()});inp.addEventListener('focus',()=>{edit=true});
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();entra()}else if(e.key==='Escape')elige(sel)});
 /* Comprueba con otros números para que la fórmula sirva siempre */
 const igual=(a,b)=>a instanceof Error||b instanceof Error?false:typeof a==='number'&&typeof b==='number'?Math.abs(a-b)<1e-6:String(a).toLowerCase()===String(b).toLowerCase();
 const prueba=(T,f)=>{const B=C();const v=calcEn(B,T.c,f),w=calcEn(B,T.c,T.s);if(v instanceof Error)return{m:v.x==='#CIRC!'?'A formula cannot use its own cell.':v.message};
  for(let k=0;k<4;k++){const D={...B};for(const r in D){if(D[r][0]!=='='&&r!==T.c&&/^-?\d+([.,]\d+)?$/.test(D[r].trim()))D[r]=String(k===0?D[r]:Math.round((Math.random()*40+1)*2)/2)}if(!igual(calcEn(D,T.c,f),calcEn(D,T.c,T.s)))return{m:k===0?null:'The number is right now, but it will be wrong if the data change. '+(T.h||''),v,w}}return{ok:1,v}};
 const calcEn=(B,c,f)=>hojaVal({...B,[c]:f})(c);
 function entra(){const T=o.tk[st.k],x=inp.value.trim();
  if(libre()){if(abierta(sel)){pon(sel,x);edit=false;pinta();av.di('Look: the results changed by themselves.','si')}return}
  if(sel!==T.c){elige(T.c);return}if(!x){av.di('Type your formula in the bar, then press the tick.','pista');return}
  if(x[0]!=='='){const w=calcEn(C(),T.c,T.s),q=leeCelda(x);av.di(igual(q,w)?'That is the right number. Now write a formula, so it changes by itself. Start with =':'Every formula starts with =. '+(T.h||''),'no');return}
  const r=prueba(T,x);if(!r.ok){av.di(r.m||'Not yet. '+(T.h||'Look at the cells again.'),'no');return}
  pon(T.c,x.toUpperCase().replace(/"([^"]*)"/g,(m,a)=>{const k=x.match(new RegExp('"'+a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'"','i'));return k?k[0]:m}));edit=false;inp.blur();
  if(T.to){av.di(`${T.c} is ready. Now copy the formula down.`,'si');st.f=1;A.save();pide();pinta();return}
  sigue(T)}
 const sigue=T=>{av.di(T.b||'The formula works.','si');st.f=0;st.k++;A.save();if(libre()){pide();sel='A2';elige(primera());A.done(true)}else{pide();elige(o.tk[st.k].c)}};
 const primera=()=>{for(const r in ini)if(!/1$/.test(r)&&/^\d/.test(ini[r])&&!st.c[r])return r;return'A2'};
 const llena=()=>{const T=o.tk[st.k],f=C()[T.c],L=rangoDe(T.c,T.to).slice(1);L.forEach((r,i)=>pon(r,mueve(f,+r.slice(1)-(+T.c.slice(1)),colN(r[0])-colN(T.c[0]))));son.ok();pinta();sigue({b:'Excel changes the row for you: '+T.c+', '+L[0]+'… Each one uses its own row.'})};
 const pide=()=>{ped.textContent='';const T=o.tk[st.k];if(T&&st.f)ped.mas(h('div',{class:'fila'},h('span',{class:'gra'},`Copy ${T.c} down to ${T.to}`),btn('Fill down',llena,'down','fuerte')));
  else if(T)ped.mas(h('p',{class:'gra'},h('i',{class:'nt'},`${st.k+1}/${o.tk.length}`),' ',T.t));
  else ped.mas(h('div',{class:'fila sep'},h('p',{class:'gra'},o.libre||'Now change one number and watch the results.'),btn('Start again',A.again,'again','mini')))
  ay.hidden=!T||!!st.f};
 const CH=o.ch||['=','(',')',':','*','/','+'];
 const ay=h('div',{class:'fila chs'},CH.map(t=>h('button',{type:'button',class:'b mini',onpointerdown:e=>e.preventDefault(),onclick:()=>{if(!edit&&t!=='='&&!esF())inp.value='=';edit=true;mete(t);pinta()}},t)),btn('Hint',()=>{const T=o.tk[st.k];st.p=(st.p||0)+1;av.di(st.p%2?T.h||'Look at the first row and think of the calculation.':'It can look like this: '+T.s,'pista')},'bulb','mini am'));
 el.mas(ped,h('div',{class:'hb'},nom,inp,h('button',{type:'button',class:'b ico fuerte','aria-label':'Enter the formula',onpointerdown:e=>e.preventDefault(),onclick:entra},ic('ok'))),ay,av,g,fin);
 if(st.f&&!o.tk[st.k])st.f=0;pide();elige(o.tk[st.k]?.c||primera());if(libre())A.done(true)};

/* data: tabla que se ordena y se filtra. d:[[…]], m:[{t,a:[respuestas],h}] */
W.data=(el,o,A)=>{
 const st=A.st;st.k=st.k||0;st.f=st.f||{};const H=o.d[0],T=h('div',{class:'tw'}),n=h('p',{class:'gra num',role:'status'}),av=aviso(),q=h('div',{class:'p gr'});
 const F=(o.fil||[]).map(c=>{const s=h('select',{onchange:()=>{st.f[c]=s.value;A.save();ver()}},h('option',{value:''},'All'),[...new Set(o.d.slice(1).map(r=>r[c]))].sort((a,b)=>a>b?1:-1).map(x=>h('option',{value:typeof x==='number'?'<='+x:x},typeof x==='number'?x+' or less':x)));s.value=st.f[c]||'';return h('label',{class:'c'},H[c],s)});
 const filas=()=>{let L=o.d.slice(1);for(const c in st.f)if(st.f[c])L=L.filter(r=>st.f[c].startsWith('<=')?r[c]<=+st.f[c].slice(2):r[c]===st.f[c]);if(st.s!=null)L=L.slice().sort((a,b)=>(a[st.s]>b[st.s]?1:a[st.s]<b[st.s]?-1:0)*(st.z?-1:1));return L};
 const ver=()=>{const L=filas();n.textContent=`${L.length} of ${o.d.length-1} rows`;T.solo(h('table',{class:'tt'},h('thead',{},h('tr',{},H.map((x,c)=>h('th',{'aria-sort':st.s===c?(st.z?'descending':'ascending'):'none'},h('button',{type:'button',class:'cab1',onclick:()=>{if(st.s===c)st.z=!st.z;else{st.s=c;st.z=false}son.tap();A.save();ver()}},x,h('i',{},st.s===c?(st.z?'▼':'▲'):'↕')))))),h('tbody',{},L.map(r=>h('tr',{},r.map((x,c)=>h('td',{},o.col===c?h('span',{class:'mot',style:`--c:${{Red:'#ff9c91',Blue:'#9ed3f3',Green:'#a5dfb4',Yellow:'#ffe07a'}[x]||'#fff'}`},x):x)))))))};
 const mis=()=>{q.textContent='';if(st.k>=o.m.length){q.mas(h('p',{class:'gra'},'All the questions are answered. The database is faster than reading the list.'));A.done(true);return}const m=o.m[st.k],i=h('input',{type:'text','aria-label':'Your answer',autocomplete:'off'});const va=()=>{const v=i.value.trim().toLowerCase().replace(/^the /,'');if(!v){av.di('Type your answer first.','pista');return}if(m.a.some(x=>String(x).toLowerCase().replace(/^the /,'')===v)){av.di(m.b||'Yes.','si');st.k++;A.save();mis()}else av.di('Not yet. '+m.h,'no')};i.addEventListener('keydown',e=>{if(e.key==='Enter')va()});q.mas(h('p',{class:'gra'},h('i',{class:'nt'},`${st.k+1}/${o.m.length}`),' ',m.t),h('div',{class:'fila'},i,btn('Check',va,'ok','fuerte')))};
 el.mas(q,av,h('div',{class:'fila sep fondo'},h('div',{class:'fila'},F),n),T);ver();mis()};
