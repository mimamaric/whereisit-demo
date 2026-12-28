/* The app. The demo database (BAZA, db) near the end replaces the real one and lives only in memory. */
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const CIR=Object.fromEntries('а a б b в v г g д d ђ dj е e ж z з z и i ј j к k л l љ lj м m н n њ nj о o п p р r с s т t ћ c у u ф f х h ц c ч c џ dz ш s'.split(' ').flatMap((x,i,a)=>i%2?[]:[[x,a[i+1]]]));
const norm=s=>String(s??'').toLowerCase().replace(/[а-џ]/g,c=>CIR[c]||c).replace(/đ/g,'dj').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const pad=n=>String(n).padStart(2,'0'),danas=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const dIme=d=>{const[y,m,x]=d.split('-').map(Number);return jez==='en'?x+' '+'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[m-1]+' '+y:x+'.'+m+'.'+y+'.'};
const MAX=4;let NIVO,PRIM,SOBE,KAT;
const FOLD='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 12q0-3 3-3h11l4 5h19q3 0 3 3v20q0 3-3 3H7q-3 0-3-3z" fill="#ca6427"/><path d="M4 20h40v17q0 3-3 3H7q-3 0-3-3z" fill="#f4b583"/><path d="M4 20h40v3H4z" fill="#fbe6d5"/></svg>';
const KUT='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M17 14V9h14v5" fill="none" stroke="#3a705d" stroke-width="3"/><rect x="5" y="14" width="38" height="26" rx="3" fill="#7bcbb1" stroke="#3a705d" stroke-width="2"/><path d="M13 14v26M35 14v26" stroke="#3a705d" stroke-width="3"/></svg>';
const STV='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 25 25 8h15v15L23 40z" fill="#f7dad4" stroke="#b43620" stroke-width="2"/><circle cx="33" cy="15" r="3" fill="#fff" stroke="#b43620" stroke-width="2"/></svg>';
const S={tab:'trazi',m:null,q:'',kat:'',n:100};
let P={},I={},assets=null,okP=true,okI=true;
const poruka=t=>{$('#msg').textContent=t||''};
const greska=()=>''+tx_(43)+'';

/* ---------- mesta ---------- */
const deca=r=>Object.keys(P).filter(i=>(P[i].r&&P[P[i].r]?P[i].r:null)===r).sort((a,b)=>P[a].n.localeCompare(P[b].n,'sr-Latn',{numeric:true}));
const lanac=id=>{const o=[];while(id&&P[id]&&!o.includes(id)&&o.length<9){o.unshift(id);id=P[id].r}return o};
const put=id=>lanac(id).map(i=>P[i].n).join(' › ')||''+tx_(70)+'';
const visina=id=>1+Math.max(0,...deca(id).map(visina)),unutra=id=>[id,...deca(id).flatMap(unutra)];
const stablo=(r=null)=>deca(r).flatMap(i=>[i,...stablo(i)]);
/* skupljeni delovi stabla, pamte se u ovom pregledacu */
let SK=new Set;const pamti=()=>{};
const vidljiva=(r=null)=>deca(r).flatMap(i=>[i,...(SK.has(i)?[]:vidljiva(i))]);
const otkrij=id=>{let x=0;for(const i of lanac(id).slice(0,-1))x|=SK.delete(i);if(x)pamti()};
const u=id=>Object.keys(I).filter(i=>I[i].m===id).sort((a,b)=>I[a].n.localeCompare(I[b].n,'sr-Latn'));
const EN=()=>jez==='en',jed=n=>n%10===1&&n%100!==11,brS=n=>EN()?n+(n===1?' thing':' things'):n+(jed(n)?' stvar':' stvari'),brM=n=>EN()?n+(n===1?' place':' places'):n+(jed(n)?' mesto':' mesta');
const uk=id=>{const X=new Set(unutra(id));return Object.values(I).filter(x=>X.has(x.m)).length};
const ikM=id=>lanac(id).length===MAX||/kofer|kutij|torb|suitcase|box|bag/i.test(P[id].n)?KUT:FOLD;
/* ---------- upis ---------- */
const nid=k=>db.collection(k).doc().id;
const pisi=(k,id,d)=>db.doc(k+'/'+id).set(d);
let tT;
function tost(t,vrati,kraj){clearTimeout(tT);const e=$('#tost');e._k?.();e._k=kraj;e.innerHTML=`<span>${esc(t)}</span>`;
  if(vrati){const b=document.createElement('button');b.textContent=''+tx_(91)+'';b.onclick=async()=>{e._k=null;skloni();try{await vrati()}catch(x){tost(greska(x))}};e.append(b)}
  if(e.matches(':popover-open'))e.hidePopover();e.showPopover();tT=setTimeout(skloni,vrati?8000:4000)}
function skloni(){clearTimeout(tT);const e=$('#tost');if(e.matches(':popover-open'))e.hidePopover();const k=e._k;e._k=null;k?.()}
const cistiSliku=async s=>{if(s&&assets&&!Object.values(I).some(x=>x.s===s))try{await assets.delete(s)}catch{}};
async function premestiStvar(id,m){const x=I[id];if(!x||x.m===m)return;const st={...x};
  await pisi('stvari',id,{...x,m,d:danas(),h:[...(x.h||[]),{p:put(x.m),d:x.d}].slice(-20)});
  tost(`${x.n}${tx_(46)}${P[m].n}${tx_(96)}`,()=>pisi('stvari',id,st))}
/* ---------- prikaz ---------- */
const slicica=x=>x.s?`<img class="th" src="${PRIZ[x.s]||''}" alt="" loading="lazy">`:`<span class="th">${STV}</span>`;
const redS=(id,bezP)=>{const x=I[id];return`<div class="it"><button data-a="stvar" data-v="${esc(id)}">${slicica(x)}<span><b>${esc(x.n)}${x.kol>1?` (${esc(x.kol)})`:''}</b>${bezP?'':`<span class="pu">${esc(put(x.m))}</span>`}<small>${x.o?esc(x.o)+' · ':''}${tx_(86)}${dIme(x.d)}</small></span></button><button data-a="premesti" data-v="${esc(id)}">${tx_(64)}</button></div>`};
const redM=(id,puna)=>{const d=deca(id).length;return`<div class="it fo"><button data-a="mesto" data-v="${esc(id)}"><span class="th">${ikM(id)}</span><span><b>${esc(P[id].n)}</b>${puna&&P[id].r?`<span class="pu">${esc(put(id))}</span>`:''}<small>${d?brM(d)+' · ':''}${brS(uk(id))}</small></span></button></div>`};
/* koren reci: "tašnu" nalazi i "tašna" */
const reci=q=>norm(q).split(' ').filter(Boolean).map(w=>w.length>3?(EN()?w.replace(/(es|s)$/,''):w.replace(/(ama|ima|om|em|[aeiou])$/,'')):w);
function nadji(){const R=reci(S.q);let o=Object.keys(I).filter(i=>!S.kat||I[i].kat===S.kat);
  if(!R.length)return o.sort((a,b)=>(I[b].t||0)-(I[a].t||0));
  const poc=(t,w)=>(' '+t).includes(' '+w),bod=i=>{const x=I[i],n=norm(x.n),b=norm([x.o,x.k,x.kat].join(' ')),p=norm(put(x.m));let s=0;for(const w of R){const v=poc(n,w)?8:n.includes(w)?5:poc(b,w)?3:poc(p,w)?1:0;if(!v)return 0;s+=v}return s};
  return o.map(i=>[i,bod(i)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]||I[a[0]].n.localeCompare(I[b[0]].n,'sr-Latn')).map(x=>x[0])}
function vTrazi(){const uKat=KAT.filter(k=>Object.values(I).some(x=>x.kat===k)),L=nadji(),R=reci(S.q),M=R.length&&!S.kat?stablo().filter(i=>R.every(w=>(' '+norm(P[i].n)).includes(' '+w))):[];
  if(!Object.keys(I).length)return prazno();
  return`${uKat.length>1?`<div class="chips">${['',...uKat].map(k=>`<button data-a="kat" data-v="${esc(k)}" aria-pressed="${S.kat===k}">${k||''+tx_(93)+''}</button>`).join('')}</div>`:''}
  ${L.length||M.length?`<p class="mut" style="margin-bottom:8px">${R.length?''+tx_(74)+'':''+tx_(66)+''}${brS(L.length)}${M.length?', '+brM(M.length):''}</p><div class="box">${M.map(i=>redM(i,1)).join('')}${L.slice(0,S.n).map(i=>redS(i)).join('')}</div>${L.length>S.n?'<p style="margin-top:12px"><button data-a="jos">'+tx_(56)+'</button></p>':''}`:`<div class="box pr"><h2>${tx_(87)}${esc(S.q||S.kat)}${tx_(67)}</h2><p>${tx_(3)}</p><button data-a="rucno">${tx_(57)}</button></div>`}`}
function prazno(){const ima=Object.keys(P).length;
  return ima?`<div class="box pr"><h2>${tx_(11)}</h2><p>${tx_(1)}</p><div class="row"><button class="p" data-a="slikaj">${tx_(37)}</button><button data-a="rucno">${tx_(57)}</button></div></div>`
  :`<div class="box pr"><h2>${tx_(38)}</h2><p>${tx_(2)}</p><div class="chips">${SOBE.map(s=>`<button data-a="soba" data-v="${s}">+ ${s}</button>`).join('')}</div><button data-a="novoM">${tx_(28)}</button></div>`}
function vMesta(){if(S.m&&!P[S.m])S.m=null;const L=lanac(S.m),D=deca(S.m),X=S.m?u(S.m):[],bez=S.m?[]:Object.keys(I).filter(i=>!P[I[i].m]);
  if(!Object.keys(P).length)return prazno();const fali=S.m?[]:SOBE.filter(s=>!D.some(i=>norm(P[i].n)===norm(s)));
  return`<div class="box ex"><div class="tree"><button data-a="mesto" data-v="" aria-current="${!S.m}">${FOLD}<span>${tx_(29)}</span><small class="mut">${Object.keys(I).length}</small></button>${stablo().some(i=>deca(i).length)?`<div class="tr"><button class="sve" data-a="skupiSve">${tx_(69)}</button><button class="sve" data-a="rasiriSve" style="flex:none">${tx_(63)}</button></div>`:''}${vidljiva().map(i=>`<div class="tr" style="padding-left:${(lanac(i).length-1)*16}px">${deca(i).length?`<button class="tw" data-a="skupi" data-v="${esc(i)}" aria-expanded="${!SK.has(i)}" aria-label="${SK.has(i)?''+tx_(78)+'':''+tx_(88)+''}: ${esc(P[i].n)}"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 0l7 5-7 5z"/></svg></button>`:'<span class="tw" style="width:22px;flex:none"></span>'}<button data-a="mesto" data-v="${esc(i)}" aria-current="${S.m===i}">${ikM(i)}<span>${esc(P[i].n)}</span><small class="mut">${uk(i)||''}</small></button></div>`).join('')}</div>
  <div><div class="adr"><button data-a="mesto" data-v="" ${S.m?'':'aria-current="page"'}>${tx_(29)}</button>${L.map(i=>`<i>›</i><button data-a="mesto" data-v="${esc(i)}" ${i===S.m?'aria-current="page"':''}>${esc(P[i].n)}</button>`).join('')}</div>
  <div class="alat">${S.m?`<button class="p" data-a="slikaj">${tx_(58)}</button><button data-a="rucno">${tx_(59)}</button>`:''}${L.length<MAX?`<button data-a="novoM">${S.m?''+tx_(30)+'':''+tx_(39)+''}</button>`:''}${S.m?`<button data-a="urediM">${tx_(60)}</button>`:''}</div>
  ${D.map(i=>redM(i)).join('')}${X.concat(bez).map(i=>redS(i,1)).join('')}${D.length||X.length||bez.length?'':`<div class="pr"><p>${tx_(20)}${L.length<MAX?''+tx_(7)+'':''+tx_(9)+''}</p></div>`}
  ${fali.length&&D.length<4?`<div class="pr"><p class="mut">${tx_(22)}</p><div class="chips" style="margin:0">${fali.map(s=>`<button data-a="soba" data-v="${s}">+ ${s}</button>`).join('')}</div></div>`:''}</div></div>`}
function crtaj(){$('#trazi').hidden=S.tab!=='trazi';$$('nav button').forEach(b=>b.setAttribute('aria-selected',b.dataset.v===S.tab));if(!okP||!okI)return;$('#view').innerHTML=S.tab==='trazi'?vTrazi():vMesta()}
/* ---------- dijalozi ---------- */
function dlg(html){const d=document.createElement('dialog');d.innerHTML=html;document.body.append(d);d.addEventListener('close',()=>d.remove());d.addEventListener('click',e=>{if(e.target.closest('[data-x]'))d.close()});d.showModal();return d}
/* izbor mesta: vraca id, null (najvisi nivo) ili undefined (odustalo) */
function biraj(naslov,{van=[],koren=false,maxD=MAX,novo=true}={}){return new Promise(res=>{let v;const d=dlg(`<h2>${esc(naslov)}</h2><input type="search" placeholder="${tx_(40)}" aria-label="${tx_(40)}" autocomplete="off"><div class="lis"></div><div class="dn">${novo?'<button data-n>'+tx_(49)+'</button>':''}<button data-x>${tx_(75)}</button></div>`),q=$('input',d),l=$('.lis',d);
  const f=()=>{const R=norm(q.value).split(' ').filter(Boolean),A=stablo().filter(i=>!van.includes(i)&&lanac(i).length<=maxD&&R.every(w=>norm(put(i)).includes(w)));
    const c={};Object.values(I).forEach(x=>{if(A.includes(x.m))c[x.m]=Math.max(c[x.m]||0,x.t||0)});const N=R.length||A.length<9?[]:Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,4),b=i=>`<button data-i="${esc(i)}">${esc(put(i))}</button>`;
    l.innerHTML=(koren&&!R.length?'<button data-i="">'+tx_(23)+'</button>':'')+(N.length?'<div class="g">'+tx_(41)+'</div>'+N.map(b).join('')+'<div class="g">'+tx_(71)+'</div>':'')+A.map(b).join('')||'<p class="mut" style="padding:12px">'+tx_(26)+'</p>'};
  q.oninput=f;f();if(!matchMedia('(pointer:coarse)').matches)q.focus();else d.focus();
  l.onclick=e=>{const b=e.target.closest('[data-i]');if(b){v=b.dataset.i||null;d.close()}};
  if(novo)$('[data-n]',d).onclick=async()=>{const i=await mestoDlg(null,S.m&&lanac(S.m).length<MAX?S.m:null);if(i){v=i;d.close()}};
  d.addEventListener('close',()=>res(v))})}
function mestoDlg(id,r=null){return new Promise(res=>{let v;const x=id&&P[id];if(x)r=P[x.r]?x.r:null;const h=id?visina(id):1,pun=id&&(deca(id).length||u(id).length);
  const d=dlg(`<form method="dialog"><h2>${id?''+tx_(60)+'':''+tx_(50)+''}</h2><div class="f"><label><span class="nl"></span><input id="mN" maxlength="60" autocomplete="off" value="${esc(x?.n)}"></label></div><span class="lb">${tx_(61)}</span><button type="button" class="mz" data-r></button><p class="info" role="alert"></p><div class="dn"><button class="p">${tx_(72)}</button><button type="button" data-x>${tx_(75)}</button>${id?`<button type="button" class="l bad" data-d ${pun?'disabled':''}>${tx_(51)}</button>${pun?'<span class="mut sm">'+tx_(15)+'</span>':''}`:''}</div></form>`);
  const f=()=>{const n=lanac(r).length;$('.nl',d).textContent=''+tx_(79)+''+NIVO[n].toLowerCase()+')';$('#mN',d).placeholder=PRIM[n];$('[data-r]',d).textContent=r?put(r):''+tx_(23)+''};f();$('#mN',d).focus();
  $('[data-r]',d).onclick=async()=>{const i=await biraj(''+tx_(31)+'',{van:id?unutra(id):[],koren:true,maxD:MAX-h,novo:false});if(i!==undefined){r=i;f()}};
  $('form',d).onsubmit=async e=>{e.preventDefault();const n=$('#mN',d).value.trim(),g=$('.info',d);if(!n){g.textContent=''+tx_(27)+'';return}
    if(deca(r).some(i=>i!==id&&norm(P[i].n)===norm(n))){g.textContent=`${tx_(97)}${n}${tx_(14)}`;return}
    const b=$('.p',d);b.disabled=true;try{const k=id||nid('mesta'),z={...(x||{}),n,r,t:x?.t||Date.now()};await pisi('mesta',k,z);P[k]=z;v=k;d.close()}catch(x){g.textContent=greska(x);b.disabled=false}};
  if(id)$('[data-d]',d).onclick=async()=>{if(deca(id).length||u(id).length)return;const st={...P[id]};try{await db.doc('mesta/'+id).delete();if(S.m===id)S.m=st.r||null;d.close();tost(`${tx_(32)}${st.n}${tx_(96)}`,()=>pisi('mesta',id,st))}catch(x){$('.info',d).textContent=greska(x)}};
  d.addEventListener('close',()=>{res(v);crtaj()})})}
const opcK=k=>KAT.map(x=>`<option${x===k?' selected':''}>${x}</option>`).join('');
function stvarDlg(id){const x=id?I[id]:{n:'',o:'',kat:'Ostalo',kol:1,m:S.tab==='mesta'?S.m:null};if(!x)return;let m=P[x.m]?x.m:null;
  const d=dlg(`<form method="dialog"><h2>${id?esc(x.n):''+tx_(68)+''}</h2>${x.s?`<img class="velika" src="${PRIZ[x.s]||''}" alt="${tx_(16)}${esc(x.n)}">`:''}<span class="lb">${tx_(81)}</span><button type="button" class="mz" data-r></button>
  <div class="f"><label>${tx_(80)}<input id="sN" maxlength="80" autocomplete="off" value="${esc(x.n)}"></label><label>${tx_(92)}<input id="sO" maxlength="160" autocomplete="off" value="${esc(x.o)}" placeholder="${tx_(8)}"></label><label>${tx_(53)}<select id="sK">${opcK(x.kat)}</select></label><label class="k">${tx_(77)}<input id="sB" type="number" min="1" max="999" inputmode="numeric" value="${esc(x.kol||1)}"></label></div>
  ${id?`<p class="mut">${tx_(89)}${dIme(x.d)}</p>${x.h?.length?`<details><summary>${tx_(54)}</summary>${[...x.h].reverse().map(h=>`<p>${esc(h.p)} <span class="mut">${tx_(94)}${dIme(h.d)})</span></p>`).join('')}</details>`:''}`:''}
  <p class="info" role="alert"></p><div class="dn"><button class="p">${tx_(72)}</button><button type="button" data-x>${id?''+tx_(82)+'':''+tx_(75)+''}</button>${id?'<button type="button" class="l bad" data-d>'+tx_(33)+'</button>':''}</div></form>`);
  const f=()=>$('[data-r]',d).textContent=m?put(m):''+tx_(45)+'';f();if(!id)$('#sN',d).focus();
  $('[data-r]',d).onclick=async()=>{const i=await biraj(''+tx_(34)+'');if(i){m=i;f()}};
  $('form',d).onsubmit=async e=>{e.preventDefault();const g=$('.info',d),n=$('#sN',d).value.trim();if(!n||!m){g.textContent=!n?''+tx_(52)+'':''+tx_(44)+'';return}
    const b=$('.p',d),z={...(id?I[id]||x:{}),n,o:$('#sO',d).value.trim(),kat:$('#sK',d).value,kol:Math.max(1,+$('#sB',d).value||1),m};if(!id){z.t=Date.now();z.d=danas()}else if(m!==x.m){z.d=danas();z.h=[...(x.h||[]),{p:put(x.m),d:x.d}].slice(-20)}
    b.disabled=true;try{await pisi('stvari',id||nid('stvari'),z);d.close();tost(''+tx_(73)+'')}catch(x){g.textContent=greska(x);b.disabled=false}};
  if(id)$('[data-d]',d).onclick=async()=>{const st={...I[id]};try{await db.doc('stvari/'+id).delete();d.close();tost(`${st.n}${tx_(24)}`,()=>pisi('stvari',id,st),()=>cistiSliku(st.s))}catch(x){$('.info',d).textContent=greska(x)}}}
/* ---------- slikanje ---------- */
function slikajDlg(){let m=S.tab==='mesta'?S.m:null,F=[],R=[],radi=false,izmena=false,maxN=4;
  const d=dlg(`<h2>${tx_(37)}</h2><span class="lb">${tx_(81)}</span><button type="button" class="mz" data-r></button><div class="fot"></div><p class="lb" data-pt>${tx_(55)}</p><div class="chips" data-f style="margin:4px 0 10px">${Object.keys(PRIM_S).map(k=>`<button type="button" data-ex="${k}">${L2(PRIM_S[k][0])}</button>`).join('')}</div><div class="row"><button class="p" data-p hidden>${tx_(35)}</button></div><p class="mut sm" data-s style="margin-top:8px">${tx_(0)}</p><div class="info" role="status"></div><div data-l></div>
  <div data-k hidden><button type="button" class="l" data-j>${tx_(62)}</button><label class="ck"><input type="checkbox" id="cuvaj" checked>${tx_(18)}</label></div><div class="dn"><button class="p" data-ok hidden>${tx_(72)}</button><button data-o>${tx_(75)}</button></div>`);
  const g=$('.info',d),L=$('[data-l]',d);
  const mf=()=>$('[data-r]',d).textContent=m?put(m):''+tx_(45)+'';mf();
  const izb=()=>R.filter(r=>r.on&&!r.ok&&r.n.trim()).length;
  const ff=()=>{$('.fot',d).innerHTML=F.map((x,i)=>`<figure><img src="${x.u}" alt="${tx_(83)}${i+1}">${radi?'':`<button data-del="${i}" aria-label="${tx_(47)}${i+1}">×</button>`}</figure>`).join('');const p=$('[data-p]',d);p.hidden=!F.length;p.disabled=radi;$$('[data-ex]',d).forEach(b=>b.disabled=radi||F.length>=maxN||F.some(x=>x.ex===b.dataset.ex));$('[data-k]',d).hidden=!F.length&&!R.length;const o=$('[data-ok]',d);o.hidden=!R.length;o.disabled=radi||!izb();o.textContent=''+tx_(76)+''+brS(izb());p.classList.toggle('p',!R.length);p.textContent=R.length?''+tx_(36)+'':''+tx_(35)+'';$('[data-r]',d).disabled=radi};
  const rf=()=>{L.innerHTML=R.map((r,i)=>r.ok?'':`<div class="red${r.vec?' vec':''}" data-i="${i}"><input type="checkbox" aria-label="${tx_(42)}${i+1}" ${r.on?'checked':''}><input class="rn" aria-label="${tx_(80)}" maxlength="80" value="${esc(r.n)}"><select aria-label="${tx_(53)}">${opcK(r.kat)}</select><input type="number" min="1" max="999" inputmode="numeric" aria-label="${tx_(77)}" value="${esc(r.kol)}">${r.vec?'<small>'+tx_(12)+'</small>':r.o?`<small>${esc(r.o)}</small>`:''}</div>`).join('');ff()};
  L.oninput=e=>{const q=e.target.closest('[data-i]');if(!q)return;const r=R[q.dataset.i],[c,n,k,b]=$$('input,select',q);izmena=true;Object.assign(r,{on:c.checked,n:n.value,kat:k.value,kol:Math.max(1,+b.value||1)});ff()};
  $('[data-r]',d).onclick=async()=>{const i=await biraj(''+tx_(19)+'');if(i){m=i;mf();if(R.some(r=>r.vec)){R.forEach(r=>{if(r.vec){r.vec=0;r.on=true}});rf()}g.textContent=''}};
  $('[data-f]',d).onclick=e=>{const k=e.target.closest('[data-ex]')?.dataset.ex;if(k){F.push({ex:k,u:PRIZ[k]});g.textContent='';ff()}};
  $('.fot',d).onclick=e=>{const b=e.target.closest('[data-del]');if(b){const k=+b.dataset.del;F.splice(k,1);R.forEach(r=>{if(r.f===k)r.f=null;else if(r.f>k)r.f--});ff()}};
  $('[data-j]',d).onclick=()=>{R.push({on:true,n:'',o:'',k:'',kat:'Ostalo',kol:1,f:F.length?0:null});izmena=true;rf();$$('.rn',L).pop()?.focus()};
  $('[data-p]',d).onclick=async()=>{if(!m){g.textContent=''+tx_(10)+'';return}
    const post=u(m).slice(0,300);radi=true;ff();g.innerHTML='<b>'+tx_(48)+'</b><div class="ceka"></div>';
    try{await new Promise(r=>setTimeout(r,1500));const o=F.flatMap((x,i)=>PRIM_S[x.ex][1].map(([kt,kom,n,o,k])=>({naziv:L2(n),opis:L2(o),kategorija:KAT[kt],kom,reci:L2(k),slika:i+1,vec:post.findIndex(p=>I[p].n===L2(n))+1||null})));
      const rucni=R.filter(r=>!r.ai&&!r.ok),vid=new Set;
      R=(Array.isArray(o)?o:[]).filter(x=>x&&typeof x.naziv==='string'&&x.naziv.trim()).slice(0,80).map(x=>{const p=post[(+x.vec||0)-1];if(p)vid.add(p);const f=(+x.slika||1)-1;return{ai:1,on:!p,vec:!!p,n:x.naziv.trim().slice(0,80),o:String(x.opis??'').slice(0,160),k:String(x.reci??'').slice(0,160),kat:KAT.includes(x.kategorija)?x.kategorija:'Ostalo',kol:Math.min(999,Math.max(1,Math.round(+x.kom)||1)),f:F[f]?f:0}}).concat(rucni);
      const ne=post.filter(i=>!vid.has(i));
      g.textContent=R.length?''+tx_(4)+''+(post.length&&ne.length?`${tx_(21)}${ne.slice(0,8).map(i=>I[i]?.n).filter(Boolean).join(', ')}${ne.length>8?''+tx_(84)+''+(ne.length-8):''}.`:''):''+tx_(5)+''}
    catch(e){g.textContent=''+tx_(17)+''}
    radi=false;if(d.isConnected)rf()};
  $('[data-ok]',d).onclick=async()=>{if(!m||!P[m]){g.textContent=''+tx_(44)+'';return}radi=true;ff();g.textContent=''+tx_(90)+'';let n=0,bez=false;const ime=P[m].n;
    try{for(const r of R){if(!r.on||r.ok||!r.n.trim())continue;let s=null;const x=F[r.f];if(x&&$('#cuvaj',d).checked){s=x.ex}
        const z={n:r.n.trim(),o:r.o,k:r.k,kat:r.kat,kol:r.kol,m,d:danas(),t:Date.now()};if(s)z.s=s;await pisi('stvari',nid('stvari'),z);r.ok=1;n++}
      izmena=false;R=[];d.close();cisti();S.m=m;S.tab='mesta';otkrij(m);crtaj();tost(`${brS(n)}${tx_(95)}${ime}${tx_(96)}${bez?''+tx_(25)+'':''}`)}
    catch(e){radi=false;g.textContent=greska(e)+(n?`${tx_(85)}${n}${tx_(13)}`:'');rf()}};
  let sig=false;const odu=()=>{if((izmena||R.length)&&!sig){sig=true;g.textContent=''+tx_(6)+'';return}d.close()};
  $('[data-o]',d).onclick=odu;d.addEventListener('cancel',e=>{if(e.target===d){e.preventDefault();odu()}});d.addEventListener('close',()=>{});
  ff()}
/* ---------- dogadjaji ---------- */
/* promena ekrana ponistava pretragu i filter */
const cisti=()=>{S.q='';S.kat='';S.n=100;$('#q').value=''};
const A={tab:v=>{if(v!==S.tab)cisti();S.tab=v;crtaj()},mesto:v=>{cisti();S.tab='mesta';S.m=v||null;otkrij(S.m);crtaj();scrollTo(0,0)},
  skupi:v=>{if(!SK.delete(v)){SK.add(v);if(S.m!==v&&lanac(S.m).includes(v))S.m=v}pamti();crtaj();$$('.tw').find(b=>b.dataset.v===v)?.focus()},skupiSve:()=>{stablo().forEach(i=>deca(i).length&&SK.add(i));if(S.m)S.m=lanac(S.m)[0];pamti();crtaj()},rasiriSve:()=>{SK.clear();pamti();crtaj()},kat:v=>{S.kat=v;S.n=100;crtaj()},jos:()=>{S.n+=100;crtaj()},stvar:v=>stvarDlg(v),rucno:()=>stvarDlg(null),slikaj:slikajDlg,
  premesti:async v=>{const m=await biraj(''+tx_(65)+''+I[v].n);if(m)try{await premestiStvar(v,m)}catch(e){tost(greska(e))}},
  novoM:()=>mestoDlg(null,S.tab==='mesta'?S.m:null),urediM:()=>mestoDlg(S.m),
  soba:async v=>{if(deca(null).some(i=>norm(P[i].n)===norm(v)))return;try{await pisi('mesta',nid('mesta'),{n:v,r:null,t:Date.now()});S.tab='mesta';S.m=null;crtaj()}catch(e){tost(greska(e))}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;A[b.dataset.a](b.dataset.v)});
$('#q').oninput=e=>{S.q=e.target.value;S.n=100;crtaj()};
/* ---------- demo baza: samo u memoriji, nestaje pri osvezavanju ---------- */
const BAZA={mesta:()=>P,stvari:()=>I};let br=0;
const db={doc:p=>{const[k,id]=p.split('/');return{id,set:async d=>{BAZA[k]()[id]=JSON.parse(JSON.stringify(d));crtaj()},delete:async()=>{delete BAZA[k]()[id];crtaj()}}},collection:k=>({doc:()=>({id:'novo'+ ++br})})};
const pre=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const REC={};/* prevod izmisljenih podataka u oba smera */
const uci=x=>{if(Array.isArray(x)&&x.length>=2&&typeof x[0]==='string'&&typeof x[1]==='string'){(REC.en??={})[x[0]]=x[1];(REC.sr??={})[x[1]]=x[0]}};
Object.values(MES).forEach(uci);ST.forEach(x=>x.slice(4,7).forEach(uci));Object.values(PRIM_S).forEach(x=>x[1].forEach(y=>y.slice(2).forEach(uci)));for(const k of['SOBE','KAT'])LISTE[k][0].forEach((x,i)=>uci([x,LISTE[k][1][i]]));
function jezik(j,prvi){const pr=s=>REC[j][s]??s;jez=j;for(const[k,v]of Object.entries({NIVO:1,PRIM:1,SOBE:1,KAT:1})){const x=LISTE[k][j==='en'?1:0];k==='NIVO'?NIVO=x:k==='PRIM'?PRIM=x:k==='SOBE'?SOBE=x:KAT=x}
  if(!prvi){skloni();for(const x of Object.values(P))x.n=pr(x.n);for(const x of Object.values(I)){x.n=pr(x.n);x.o=pr(x.o);x.k=pr(x.k);x.kat=pr(x.kat);x.h?.forEach(h=>h.p=h.p.split(' › ').map(pr).join(' › '))}cisti()}
  const f=FIX[j];document.documentElement.lang=j==='en'?'en':'sr-Latn';$('#nap').textContent=f.bNap;$('.trazi label').textContent=f.q;$('#q').placeholder=f.ph;$('#bSl').textContent=f.sl;$$('nav button').forEach(b=>b.textContent=f[b.dataset.v]);$$('[data-jez]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.jez===j));try{localStorage.setItem('jezik',j)}catch{}crtaj()}
{let j='en';try{j=localStorage.getItem('jezik')==='sr'?'sr':'en'}catch{}jez=j;
for(const[k,x]of Object.entries(MES))P[k]={n:L2(x),r:x[2]||null,t:1};
ST.forEach(([m,s,kt,kol,n,o,k,d],i)=>I['s'+i]={n:L2(n),o:L2(o),k:L2(k),kat:LISTE.KAT[j==='en'?1:0][kt],kol,m,s:s||undefined,d:pre(d),t:1e6-d*1e3-i});
jezik(j,true)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-jez]');if(b&&b.dataset.jez!==jez)jezik(b.dataset.jez)});
