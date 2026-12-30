/* Une las pantallas con el plan de cada sesión y abre la página */
'use strict';
/* La fórmula de cada sesión: pantalla propia, o primera pestaña de la práctica que ya usa la hoja */
for(const id in TEC.fx){const x=TEC.fx[id],L=S[id];if(!L||id[2]==='0')continue;if(x.en){const p=L.find(p=>p.id===x.en),w=p.w||p.ws[0];p.ws=[['formula',{n:'Watch',fx:id}],[w[0],{...w[1],n:'Try it'}]];delete p.w;if(x.n&&!p.n)p.n=x.n;continue}
 const k=L.findIndex(p=>p.id===x.tras);if(k<0)console.error('fx sin sitio',id);L.splice(k+1,0,{id:'excel',f:'Learn',h:'Excel today: '+(/^Excel/.test(x.h)?x.h:x.h[0].toLowerCase()+x.h.slice(1)),p:'Watch how to write it. Then try it yourself.',ws:[['formula',{n:'Watch',fx:id}],()=>['sheet',hojaDe(x,'Try it')]],n:x.n})}
/* El modelo en 3D va en la primera pestaña de la pantalla donde se monta */
const L3={'4-2-1/build':['base'],'4-2-3/make':['robot'],'5-2-1/numbers':['parts','door'],'5-2-2/make':['door'],'5-2-4/make':['message'],'6-2-1/make':{p:['lights','sorter','door'],e:['sorter','door']}};
for(const k in L3){const[id,p]=k.split('/'),x=pant(id).find(x=>x.id===p);if(!x){console.error('3d sin sitio',k);continue}const w=x.ws||[x.w];w.forEach(q=>{if(Array.isArray(q)&&!(q[1]||{}).n)q[1]={...q[1],n:p==='numbers'?'The numbers':'Your turn'}});x.ws=[['lego',{n:'3D model',m:L3[k]}],...w];delete x.w}
for(const id of ids()){S[id]=pant(id).map(x=>({...x}));const s=ses(id),m={};s.bl.forEach(b=>{if(b[3])m[b[3]]=Math.max(m[b[3]]||0,b[0])});pant(id).forEach(x=>{x.m=m[x.id]||x.m})}
pinta();
