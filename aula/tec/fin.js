/* Une las pantallas con el plan de cada sesión y abre la página */
'use strict';
for(const id of ids()){S[id]=pant(id).map(x=>({...x}));const s=ses(id),m={};s.bl.forEach(b=>{if(b[3])m[b[3]]=Math.max(m[b[3]]||0,b[0])});pant(id).forEach(x=>{x.m=m[x.id]||x.m})}
pinta();
