import{B as e,C as t,G as n,H as r,J as i,K as a,Q as o,U as s,V as c,Y as l,et as u,h as d,j as f,m as p,p as m,tt as h,v as g,w as _,y as v}from"./ui-CuPDdb8I.js";import{n as y}from"./masks-DN96mL8S.js";var b=`mare:cart:v1`,x=`mare:favs:v1`,S={cart:new Map,favs:new Set,filter:`todos`,query:``,sort:`relevancia`},C=(e,t,n)=>`${e}|${t}|${n}`,w={},T=(e,t)=>(w[e]||=[]).push(t),E=(e,t)=>(w[e]||[]).forEach(e=>e(t));function D(e){S.cart.clear(),S.favs.clear();let t=o(b);if(Array.isArray(t))for(let n of t){if(!n||!e(n.id)||!Number.isInteger(n.qty)||n.qty<1)continue;let t=String(n.size),r=String(n.color);S.cart.set(C(n.id,t,r),{id:n.id,size:t,color:r,qty:n.qty})}let n=o(x);Array.isArray(n)&&n.filter(e).forEach(e=>S.favs.add(e))}function O(){u(b,[...S.cart.values()]),u(x,[...S.favs])}var k=`#whatsapp-demo`,A=()=>y(h.whatsapp).length>=10;function j(e=``){if(!A())return k;let t=e?`?text=${encodeURIComponent(e)}`:``;return`https://wa.me/${y(h.whatsapp)}${t}`}var M=()=>`Olá, ${h.storeName}! Vim pelo site e queria tirar uma dúvida.`,N=e=>`Olá, ${h.storeName}! A peça "${e.name}" está esgotada no site. Pode me avisar quando chegar de novo?`,P=e=>`Olá, ${h.storeName}! Quero receber as novidades da loja. Meu e-mail: ${e}`;function F(e){return[`Olá, ${h.storeName}! Quero montar uma malinha para provar em casa.`,``,`Nome: ${e.nome}`,`Bairro/cidade: ${e.local}`,`Tamanhos que uso: ${e.tamanhos||`prefiro combinar`}`,`Estilo preferido: ${e.estilo}`,e.obs?`Observações: ${e.obs}`:null].filter(e=>e!==null).join(`
`)}var I=[`ultimas-pecas`,`novidade`,`mais-vendido`,`plus-size`],L={novidade:[`Novidade`,`bg-oceano-claro text-oceano-marinho`],"mais-vendido":[`Mais vendido`,`bg-areia text-cacau`],"ultimas-pecas":[`Últimas peças`,`bg-cacau text-dourado-claro`],"plus-size":[`Plus size`,`bg-mar-claro text-mar-forte`],esgotado:[`Esgotado`,`bg-tinta text-creme`]},ee=e=>{let[t,n]=L[e]||[];return t?`<span class="tag ${n}">${t}</span>`:``};function R(e){let t=e.colors?.[0]?`, cor ${e.colors[0].name.toLowerCase()}`:``;return`${e.name}${t}`}function z(t){return/-800\.webp$/.test(t)?`${e(t.replace(/-800\.webp$/,`-400.webp`))} 400w, ${e(t)} 800w`:``}function B({src:t=``,alt:n=``,label:i=``,fallback:a=``,cls:o=`aspect-[4/5]`,sizes:s=`(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw`,eager:c=!1,hoverSrc:l=``,labelCls:u=`text-xl md:text-2xl`,width:d=800,height:f=1e3}={}){let p=(t,i)=>{let a=z(t);return`<img ${i?`data-main`:`data-hover`} src="${r(e(t))}"${a?` srcset="${r(a)}" sizes="${r(s)}"`:``} alt="${i?r(n):``}" width="${d}" height="${f}" ${c?`fetchpriority="high"`:`loading="lazy"`} decoding="async" class="absolute inset-0 h-full w-full object-cover${i?``:` frame-hover`}">`},m=!t,h=m&&n?` role="img" aria-label="${r(n)}"`:``;return`<div data-frame class="frame relative overflow-hidden bg-areia-claro ${m?`is-missing`:``} ${o}"${h}>
    <div class="frame-fallback absolute inset-0 flex items-center justify-center p-4 text-center" aria-hidden="true">${a||`<span class="font-display font-semibold leading-tight text-cacau/75 ${u}">${r(i)}</span>`}</div>
    ${t?p(t,!0):``}${l?p(l,!1):``}
  </div>`}function V(e,t=!0){let n=s(e.price);return`<p class="mt-2 flex flex-wrap items-baseline gap-x-2">
      <span class="${t?`text-[15px]`:`text-xl`} font-semibold text-tinta">${c(e.price)}</span>
      ${e.compareAt?`<s class="text-xs text-tinta/45"><span class="sr-only">de </span>${c(e.compareAt)}</s>`:``}
    </p>
    ${n.n>1?`<p class="mt-0.5 text-[12px] text-tinta/60">ou ${n.n}x de ${c(n.value)} sem juros</p>`:``}
    <p class="text-[12px] font-medium text-mar-forte">${c(a(e.price))} no Pix</p>`}function H(e){if(!e.colors?.length)return``;let t=e.colors.slice(0,4).map(e=>`<span class="h-3 w-3 rounded-full ring-1 ring-inset ring-tinta/20" style="background:${l(e.hex)}" title="${r(e.name)}"></span>`).join(``),n=e.colors.length>4?`<span class="text-[11px] text-tinta/50">+${e.colors.length-4}</span>`:``;return`<div class="mt-3 flex items-center gap-1.5"><span class="sr-only">Cores: ${e.colors.map(e=>r(e.name)).join(`, `)}</span>${t}${n}</div>`}function U(e){return _(e)?`<a href="${r(j(N(e)))}" target="_blank" rel="noopener" class="btn-outline btn-sm w-full">Avise-me quando chegar</a>`:t(e)&&e.colors.length<=1?`<button type="button" data-add-direct="${e.id}" class="btn-primary btn-sm w-full">Adicionar à sacola</button>`:`<button type="button" data-qv="${e.id}" class="btn-outline btn-sm w-full">${t(e)?`Escolher cor`:`Escolher tamanho`}</button>`}function W(e,t){let n=_(e),i=r(e.name),a=n?`esgotado`:I.find(t=>e.tags.includes(t));return`<article class="group flex flex-col">
    <div class="relative">
      <button type="button" data-qv="${e.id}" class="focus-ring block w-full ${n?`opacity-60`:``}" aria-label="Ver detalhes: ${i}">
        ${B({src:e.images[0],hoverSrc:e.images[1],alt:R(e),label:e.name})}
      </button>
      ${a?`<div class="pointer-events-none absolute left-2 top-2">${ee(a)}</div>`:``}
      <button type="button" data-fav="${e.id}" aria-pressed="${t}" aria-label="${t?`Remover dos`:`Adicionar aos`} favoritos: ${i}"
        class="focus-ring absolute right-0 top-0 grid h-11 w-11 place-items-center ${t?`text-cacau`:`text-tinta/70 hover:text-cacau`}">${d(`heart`,`h-5 w-5`,t)}</button>
    </div>
    <div class="flex flex-1 flex-col pt-3.5">
      <p class="text-[11px] font-medium uppercase tracking-[.2em] text-tinta/55">${r(v(e))}</p>
      <h3 class="mt-1 line-clamp-2 text-[14px] leading-snug text-tinta md:text-[15px]">${i}</h3>
      ${V(e)}
      ${H(e)}
      <div class="mt-auto pt-4">${U(e)}</div>
    </div>
  </article>`}function G(e,t,n){return e.map(e=>`<button type="button" data-filter="${r(e.key)}" aria-pressed="${e.key===t}" class="chip">${r(e.label)}${e.key===`favoritos`&&n?`<span class="ml-1 text-tinta/45">(${n})</span>`:``}</button>`).join(``)}var K=(e,t)=>e.map(e=>`<option value="${r(e.key)}"${e.key===t?` selected`:``}>${r(e.label)}</option>`).join(``),q=`Única`,J=`/-DelMare/checkout/`,Y=()=>{O(),E(`cart`)},X=(e,t,n)=>Math.max(0,f(e,t,n)-(S.cart.get(C(e,t,n))?.qty||0));function Z(e,t,n,r=1){let i=g.get(e);if(!i)return 0;let a=Math.min(r,X(e,t,n));if(!a)return m(f(e,t,n)?`Você já tem todas as unidades disponíveis de ${i.name} na sacola.`:`${i.name} está esgotada nesta opção.`),0;let o=C(e,t,n),s=S.cart.get(o);return S.cart.set(o,{id:e,size:t,color:n,qty:(s?.qty||0)+a}),a<r&&m(`Só temos ${f(e,t,n)} unidade(s) de ${i.name} nesta opção.`),Y(),a}function Q(e,t){let n=S.cart.get(e);n&&(t<=0||!g.has(n.id)?S.cart.delete(e):n.qty=Math.min(t,Math.max(1,f(n.id,n.size,n.color))),Y())}function te(){S.cart.clear(),Y()}function ne(){let e=!1;for(let[t,n]of S.cart){let r=f(n.id,n.size,n.color);r<=0?(S.cart.delete(t),e=!0):n.qty>r&&(n.qty=r,e=!0)}return e&&Y(),e}function $(){return[...S.cart.entries()].map(([e,t])=>({key:e,...t,product:g.get(t.id)})).filter(e=>e.product).map(e=>({...e,total:i(e.product.price*e.qty)}))}function re(){let e=$(),t=e.reduce((e,t)=>e+t.qty,0),n=i(e.reduce((e,t)=>e+t.total,0));return{items:t,subtotal:n,pix:a(n),inst:s(n)}}function ie(e){let t=e.product,n=r(t.name),i=r(e.key),a=e.qty>=f(t.id,e.size,e.color);return`<li class="flex gap-4 py-5">
    <div class="w-20 shrink-0">${B({src:t.images[0],sizes:`80px`,fallback:`<span class="text-dourado">${p(`h-6 w-10`)}</span>`})}</div>
    <div class="flex min-w-0 flex-1 flex-col">
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <p class="text-[10px] font-medium uppercase tracking-[.2em] text-tinta/55">${r(v(t))}</p>
          <p class="mt-0.5 text-sm leading-snug text-tinta">${n}</p>
          <p class="mt-1 text-xs text-tinta/60">Tam. ${r(e.size)} · ${r(e.color)}</p>
        </div>
        <button type="button" data-remove="${i}" class="icon-btn -mr-2.5 -mt-2.5 text-tinta/50" aria-label="Remover ${n}">${d(`trash`,`h-[18px] w-[18px]`)}</button>
      </div>
      <div class="mt-auto flex items-center justify-between pt-3">
        <div class="inline-flex items-center rounded-md border border-borda bg-white">
          <button type="button" data-qty="${i}" data-d="-1" class="grid h-11 w-10 place-items-center text-tinta/70 hover:text-tinta focus-ring" aria-label="Diminuir quantidade de ${n}">${d(`minus`,`h-4 w-4`)}</button>
          <span class="w-6 text-center text-sm font-medium">${e.qty}</span>
          <button type="button" data-qty="${i}" data-d="1" ${a?`disabled`:``} class="grid h-11 w-10 place-items-center text-tinta/70 hover:text-tinta disabled:opacity-30 focus-ring" aria-label="Aumentar quantidade de ${n}">${d(`plus`,`h-4 w-4`)}</button>
        </div>
        <span class="text-sm font-semibold">${c(e.total)}</span>
      </div>
    </div>
  </li>`}function ae(e){return e.length?`<ul class="divide-y divide-borda">${e.map(ie).join(``)}</ul>`:`<div class="flex h-full flex-col items-center justify-center px-6 py-16 text-center">
      <span class="text-dourado">${d(`bag`,`h-10 w-10`)}</span>
      <p class="mt-5 font-display text-3xl font-semibold text-oceano-marinho">Sua sacola está vazia</p>
      <p class="mt-2 text-sm text-tinta/60">As peças que você escolher aparecem aqui.</p>
      <a href="#produtos" data-filter-go="todos" class="btn-outline mt-8">Ver a vitrine</a>
    </div>`}function oe(e){return`<dl class="space-y-1.5 text-sm">
      <div class="flex justify-between"><dt class="text-tinta/70">Subtotal</dt><dd class="text-base font-semibold">${c(e.subtotal)}</dd></div>
      <div class="flex justify-between text-mar-forte"><dt>No Pix (${n()} off)</dt><dd class="font-medium">${c(e.pix)}</dd></div>
      ${e.inst.n>1?`<div class="flex justify-between text-tinta/60"><dt>No cartão</dt><dd>${e.inst.n}x de ${c(e.inst.value)} sem juros</dd></div>`:``}
    </dl>
    <p class="mt-3 text-[12px] text-tinta/55">Entrega com frete fixo de ${c(h.shippingFee)} ou retirada grátis na loja.</p>
    <a href="${J}" class="btn-primary mt-5 w-full">Finalizar compra</a>
    <button type="button" data-close class="mt-1 h-11 w-full text-[11px] font-medium uppercase tracking-[.18em] text-tinta/60 underline-offset-4 hover:text-tinta hover:underline focus-ring">Continuar comprando</button>`}export{S as A,j as C,D,E,T as O,A as S,x as T,k as _,te as a,F as b,X as c,G as d,B as f,W as g,R as h,oe as i,O as k,Q as l,V as m,Z as n,ne as o,K as p,ae as r,$ as s,q as t,re as u,P as v,b as w,N as x,M as y};