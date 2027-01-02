/* Avís de galetes d'/aula. No hi ha publicitat ni seguiment: només es pregunta per les preferències.
   Opcional (llista PREF): si no s'accepta, no es desa a l'aparell. La resta cal perquè el quadern funcioni. */
self.Galetes=(()=>{
const K='aula-galetes',PREF=['aula-tema','aula-panell'],DOSANYS=63072e6;
const lee=()=>{try{const c=JSON.parse(localStorage.getItem(K));return c&&(c.p===0||c.p===1)&&Date.now()-c.d<DOSANYS?c:null}catch{return null}};
let caixa=null,obert=false,obs=null;
const mida=()=>{const nav=document.getElementById('nav'),n=nav&&getComputedStyle(nav).display!=='none'?nav.offsetHeight:0;if(caixa)caixa.style.bottom=n+'px';document.documentElement.style.setProperty('--gal',caixa?caixa.offsetHeight+'px':'0px')};
const tanca=()=>{obs?.disconnect();caixa?.remove();caixa=null;obert=false;mida()};
function tria(p){try{localStorage.setItem(K,JSON.stringify({p,d:Date.now()}));
  if(p){const t=document.documentElement.dataset.theme;if(t)localStorage.setItem('aula-tema',t)}else PREF.forEach(k=>localStorage.removeItem(k))}catch{}
 tanca();dispatchEvent(new Event('galetes'))}
function mostra(det){if(!caixa){caixa=document.createElement('section');caixa.id='galetes';caixa.setAttribute('aria-label','Avís de galetes');document.body.append(caixa)}
 obert=!!det;caixa.innerHTML=`<div><div class="gt"><h2>Galetes</h2><p>Aquest quadern no fa servir galetes de publicitat ni de seguiment. Desa al navegador el que cal per entrar amb seguretat i, si ho accepteu, també les vostres preferències.</p>
 <button type="button" class="link" data-g="det" aria-expanded="${obert}">${obert?'Amaga els detalls':'Què es desa?'}</button>
 ${obert?`<div class="gd"><h3>Necessàries, sempre actives</h3><ul><li>La sessió, per no demanar-vos la contrasenya a cada pantalla.</li><li>L'hora de l'últim toc, per tancar el quadern si us n'aneu.</li><li>La pantalla on sou i el que esteu escrivint, fins que tanqueu la pestanya.</li><li>La vostra resposta a aquest avís, durant dos anys.</li></ul><h3>Preferències, només si les accepteu</h3><ul><li>El mode clar o fosc.</li><li>Els dies que mireu al panell Web.</li></ul><p>No s'envien a ningú. Ho podeu canviar quan vulgueu a Configuració.</p></div>`:''}</div>
 <div class="gb"><button type="button" class="btn pri" data-g="0">Només les necessàries</button><button type="button" class="btn pri" data-g="1">Accepta-les</button></div></div>`;
 caixa.onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;if(b.dataset.g==='det'){mostra(!obert);caixa.querySelector('[data-g=det]').focus()}else tria(+b.dataset.g)};
 if(!obs){obs=new ResizeObserver(mida)}obs.disconnect();obs.observe(caixa);const nav=document.getElementById('nav');nav&&obs.observe(nav);mida()}
const inicia=()=>{if(!lee())mostra()};document.readyState==='loading'?addEventListener('DOMContentLoaded',inicia):inicia();
return{
 /* Es pot desar aquesta clau? */
 pot:k=>!PREF.includes(k)||lee()?.p===1,
 obre:()=>{obs?.disconnect();obs=null;mostra(1);caixa.querySelector('[data-g="0"]').focus()},
 vista:()=>{const c=lee();return`<section style="max-width:640px"><h2>Galetes</h2><p class="mut">${c?c.p?'Heu acceptat desar les preferències en aquest aparell.':'En aquest aparell només es desa el que cal per entrar i fer servir el quadern.':'Encara no heu respost a l\'avís.'} No n'hi ha de publicitat ni de seguiment.</p><div class="row" style="margin-top:10px"><button type="button" class="btn" data-a="galetes">Canvia les galetes</button></div></section>`}
}})();
