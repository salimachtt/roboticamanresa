/* Mesura de visites de roboticamanresa.cat. Sense galetes, sense identificar ningú i sense desar res al navegador.
   Només suma recomptes per dia (visites, origen, tipus d'aparell, seccions vistes). Es veuen al panell privat d'/aula.
   Les claus han de ser a les regles de la base de dades (panell.js, GRUPS): una clau que no hi sigui fa rebutjar l'enviament. */
(()=>{
const BD='https://cuaderno-aula-default-rtdb.europe-west1.firebasedatabase.app/web',Q='.json?print=silent';
if(!/(^|\.)roboticamanresa\.cat$/.test(location.hostname)||navigator.webdriver||/bot|crawl|spider|slurp|lighthouse|pagespeed|headless|preview|facebookexternalhit/i.test(navigator.userAgent))return;
try{if(localStorage.getItem('no-compta'))return}catch{}
const ua=navigator.userAgent,$=i=>document.getElementById(i),
 pag=/^\/taller/.test(location.pathname)?'taller':'inici',
 aparell=/iPad|Tablet|Android(?!.*Mobile)/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1?'tauleta':/Mobi|iPhone|Android/.test(ua)?'mobil':'ordinador',
 idioma=(l=>['ca','es','en'].includes(l)?l:'altres')((navigator.language||'').slice(0,2).toLowerCase());
// D'on ve: primer l'enllaç marcat (?ve=cartell), després la pàgina anterior i, si no n'hi ha, l'aplicació que l'obre
const MARCA=['cartell','targeta','correu','escola','whatsapp','instagram','facebook'],LLOCS=[['maps',/(^|\.)maps\.|google\.[a-z.]+\/maps/],['google',/(^|\.)google\.|googlequicksearchbox/],['bing',/(^|\.)bing\.com/],['cercador',/duckduckgo|ecosia|yahoo|qwant|startpage|brave|yandex/],['ia',/chatgpt|openai|claude\.ai|perplexity|gemini|copilot/],['instagram',/instagram/],['facebook',/facebook|fb\.(com|me)|messenger/],['whatsapp',/whatsapp|wa\.me/],['tiktok',/tiktok/],['youtube',/youtube|youtu\.be/],['x',/twitter|t\.co$|(^|\.)x\.com/],['linkedin',/linkedin|lnkd/],['github',/github/]];
const u=new URL(location.href),ve=(u.searchParams.get('ve')||u.searchParams.get('utm_source')||'').toLowerCase();
let ref='';try{const r=new URL(document.referrer);ref=r.hostname+(/google/.test(r.hostname)&&/^\/maps/.test(r.pathname)?'/maps':'')}catch{}
const dins=ref===location.hostname,
 origen=MARCA.includes(ve)?ve:/gemini\./.test(ref)?'ia':ref&&!dins?(LLOCS.find(l=>l[1].test(ref))||['altres'])[0]:/Instagram/.test(ua)?'instagram':/FBAN|FBAV/.test(ua)?'facebook':/TikTok|musical_ly/.test(ua)?'tiktok':'directe';
if(u.searchParams.has('ve')){u.searchParams.delete('ve');history.replaceState(history.state,'',u)}
const tipus=performance.getEntriesByType('navigation')[0]?.type,nova=!dins&&tipus!=='reload'&&tipus!=='back_forward';

/* Enviaments: s'ajunten uns segons i surten de cop */
const ara=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{n:Date.UTC(+p.year,p.month-1,+p.day)/864e5,h:p.hour}};
const envia=(cami,cos,mode='PATCH')=>fetch(BD+cami+Q+'&x-http-method-override='+mode,{method:'POST',keepalive:true,body:JSON.stringify(cos),credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{});
const vist=new Set;let cua={},rel=0;
const buida=()=>{clearTimeout(rel);rel=0;if(!Object.keys(cua).length)return;const n=ara().n,c={n};for(const k in cua)c[k]={'.sv':{increment:1}};cua={};envia(`/dies/d${n}`,c)};
const suma=k=>{if(vist.has(k))return;vist.add(k);cua[k]=1;rel||=setTimeout(buida,1500)};

suma('c/p');suma('g/'+pag);
if(nova){suma('c/v');suma('h/'+ara().h);suma('o/'+origen);suma('d/'+aparell);suma('l/'+idioma)}

/* Qui hi ha ara mateix: un senyal cada 25 s amb un número a l'atzar que es perd en tancar la pàgina */
const id=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>(b%36).toString(36)).join('');let sec='dalt',bat=0,ulti=0;
const soc=()=>{if(document.hidden)return;ulti=Date.now();envia('/online/'+id,{t:{'.sv':'timestamp'},p:pag,s:sec,d:aparell,o:origen},'PUT')};
const batega=()=>{clearInterval(bat);soc();bat=setInterval(soc,25e3)};
batega();

/* Seccions que s'arriben a veure */
const SEC={clases:'classes',robots:'robots',taller:'taller',clase:'com',precios:'preus',opinions:'opinions','mapa-zona':'mapa',dudas:'dubtes',plaza:'formulari'};
if(pag==='inici'){const rellotge={},io=new IntersectionObserver(es=>es.forEach(e=>{const k=SEC[e.target.id];clearTimeout(rellotge[k]);if(e.isIntersecting)rellotge[k]=setTimeout(()=>{suma('s/'+k);if(sec!==k){sec=k;if(Date.now()-ulti>4e3)soc()}},900)}),{rootMargin:'-35% 0px -35% 0px'});
 for(const k in SEC)$(k)&&io.observe($(k))}

/* El que hi fan */
document.addEventListener('click',e=>{const t=e.target.closest?.('a,button');if(!t)return;const h=t.getAttribute('href')||'';
 if(t.id==='pusa')suma('a/codi');else if(h==='#plaza')suma('a/demana');else if(/^taller\//.test(h))suma('a/taller');else if(/^mailto:/.test(h))suma('a/correu');
 if(t.closest('#fblocks,#blocks,#fun,#munta'))suma('a/juga')},true);
$('mapa')?.addEventListener('click',()=>suma('a/mapa'));
$('f')?.addEventListener('input',()=>suma('a/form_comenca'),{once:true});
$('f')?.addEventListener('submit',()=>suma('a/form_prova'));
// El resultat de l'enviament: la pàgina ensenya #res, amb el botó de correu (#wa) només si ha fallat
const mira=(caixa,pla,be,mal)=>{if(!$(caixa)||!$(pla))return;const m=new MutationObserver(()=>{if($(caixa).hidden)return;suma($(pla).hidden?be:mal);buida()});for(const x of[caixa,pla])m.observe($(x),{attributes:true,attributeFilter:['hidden']})};
mira('res','wa','a/form_ok','e/form');mira('oout','owa','a/opinio','e/opinio');

/* Què falla */
addEventListener('error',e=>{const t=e.target;if(t&&t!==window&&t.tagName){const s=t.src||t.href||'';if(s.startsWith(location.origin))suma('e/recurs')}else if((e.filename||'').startsWith(location.origin))suma('e/js')},true);
addEventListener('unhandledrejection',e=>{if((e.reason?.stack||'').includes(location.origin))suma('e/js')});

/* Velocitat de debò, en l'aparell de qui visita. b: bona, m: millorable, d: dolenta (llindars de Google) */
let lcp=0,cls=0,inp=0;const obs=(type,fn,o)=>{try{new PerformanceObserver(l=>l.getEntries().forEach(fn)).observe({type,buffered:true,...o})}catch{}};
obs('largest-contentful-paint',e=>lcp=e.startTime);obs('layout-shift',e=>{if(!e.hadRecentInput)cls+=e.value});obs('event',e=>{if(e.interactionId)inp=Math.max(inp,e.duration)},{durationThreshold:40});
const nota=(v,a,b)=>v<=a?'b':v<=b?'m':'d';
let visible=document.hidden?0:performance.now(),total=0;
const acaba=()=>{if(visible){total+=performance.now()-visible;visible=0}
 if(lcp){suma('m/lcp_'+nota(lcp,2500,4000));suma('m/cls_'+nota(cls,.1,.25))}if(inp)suma('m/inp_'+nota(inp,200,500));buida()};
let tancat=false;const surt=()=>{if(tancat)return;tancat=true;acaba();const s=total/1e3;suma('t/'+(s<10?'t0':s<30?'t10':s<60?'t30':s<180?'t60':'t180'));buida();envia('/online/'+id,null,'DELETE')};
addEventListener('visibilitychange',()=>{if(document.hidden){clearInterval(bat);acaba()}else{visible=performance.now();batega()}});
addEventListener('pagehide',surt);addEventListener('pageshow',e=>{if(e.persisted){tancat=false;visible=performance.now();batega()}});
})();
