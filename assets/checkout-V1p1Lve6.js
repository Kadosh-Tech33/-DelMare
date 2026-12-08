import{A as e,F as t,G as n,H as r,J as i,N as a,R as o,U as s,V as c,c as l,h as u,l as d,m as f,o as p,p as m,q as h,t as g,tt as _,v,z as y}from"./ui-CuPDdb8I.js";import{D as b,a as x,f as S,o as C,s as w,u as T}from"./cart-BeL2Mlh5.js";import{i as E,t as D}from"./shell-DfgKEh0g.js";import{a as O,n as k,t as A}from"./masks-DN96mL8S.js";var j=29;function M(e,t,n){for(let r=0;r<7;r++)for(let i=0;i<7;i++){let a=i===0||r===0||i===6||r===6,o=i>=2&&i<=4&&r>=2&&r<=4;e[n+r][t+i]=a||o?1:0}}function N(e,t=`h-48 w-48`){let n=y(o(e)),r=Array.from({length:j},()=>Array.from({length:j},()=>+(n.next()<.47)));for(let[e,t]of[[0,0],[21,0],[0,21]])for(let n=0;n<8;n++)for(let i=0;i<8;i++)r[t+n][e+i]=0;M(r,0,0),M(r,22,0),M(r,0,22);let i=``;return r.forEach((e,t)=>e.forEach((e,n)=>{e&&(i+=`M${n} ${t}h1v1h-1z`)})),`<svg class="${t}" viewBox="-2 -2 33 33" shape-rendering="crispEdges" role="img" aria-label="QR Code fictício de demonstração"><rect x="-2" y="-2" width="33" height="33" fill="#fff"/><path d="${i}" fill="#1F1A17"/></svg>`}var P=`/-DelMare/`,F=[`Seus dados`,`Entrega`,`Pagamento`],I=1,L=!1,R={entrega:`retirada`,pagamento:`pix`,parcelas:`1`};function z(){let e=T(),t=I>=2&&R.entrega===`entrega`?_.shippingFee:0,n=I>=3&&R.pagamento===`pix`?i(e.subtotal*_.pixDiscount):0,r=i(e.subtotal-n+t);return{...e,shipping:t,discount:n,total:r,inst:s(r)}}function B(){return`<ol class="mt-8 flex gap-4 sm:grid sm:grid-cols-3 sm:gap-2 border-b border-borda pb-5 md:max-w-xl" aria-label="Etapas do checkout">
    ${F.map((e,t)=>{let n=t+1,r=n<I,i=n===I;return`<li class="flex items-center gap-2.5" ${i?`aria-current="step"`:``}>
        <span class="grid h-8 w-8 shrink-0 place-items-center rounded-full border text-[13px] font-semibold ${i?`border-mar-forte bg-mar-forte text-white`:r?`border-mar-forte text-mar-forte`:`border-borda text-tinta/45`}">${r?u(`check`,`h-4 w-4`):n}</span>
        <span class="text-[11px] font-medium uppercase tracking-[.14em] ${i?`text-tinta`:`sr-only text-tinta/55 sm:not-sr-only`}">${e}${r?`<span class="sr-only"> (concluída)</span>`:``}</span>
      </li>`}).join(``)}
  </ol>`}var V=(e,t,n,i,a=``)=>`
  <label class="field ${a}">
    <span class="field-label">${t}</span>
    <input name="${e}" ${n} aria-describedby="err-${e}" value="${r(R[e]||``)}" />
    <span id="err-${e}" class="field-err">${i}</span>
  </label>`,H=(e,t)=>`<h2 id="stepTitle" tabindex="-1" class="font-display text-3xl font-semibold text-oceano-marinho outline-none md:text-4xl"><span class="sr-only">Etapa ${e} de 3: </span>${t}</h2>`;function U(){let e=[];return I>1&&e.push([`Dados`,`${r(R.nome)} · ${r(R.email)}`,1]),I>2&&e.push([`Entrega`,R.entrega===`entrega`?`${r(R.endereco)}, ${r(R.bairro)} · ${r(R.cidade)}`:`Retirada na loja · ${r(_.address)}`,2]),e.length?`<dl class="mb-8 divide-y divide-borda rounded-md border border-borda bg-white text-sm">${e.map(([e,t,n])=>`
    <div class="flex items-start justify-between gap-4 px-4 py-3">
      <div class="min-w-0"><dt class="text-[11px] font-medium uppercase tracking-[.16em] text-tinta/55">${e}</dt><dd class="mt-0.5 truncate">${t}</dd></div>
      <button type="button" data-goto="${n}" class="h-9 shrink-0 text-[11px] font-medium uppercase tracking-[.16em] text-tinta/65 underline underline-offset-4 hover:text-tinta focus-ring">Editar</button>
    </div>`).join(``)}</dl>`:``}function W(){return`<form id="form1" novalidate>
    ${H(1,`Seus dados`)}
    <div class="mt-6 grid gap-5 sm:grid-cols-2">
      ${V(`nome`,`Nome completo`,`type="text" autocomplete="name" placeholder="Nome e sobrenome"`,`Informe nome e sobrenome.`,`sm:col-span-2`)}
      ${V(`email`,`E-mail`,`type="email" autocomplete="email" placeholder="voce@email.com"`,`Informe um e-mail válido.`)}
      ${V(`whatsapp`,`Celular`,`type="tel" inputmode="numeric" autocomplete="tel-national" data-mask="phone" placeholder="(11) 90000-0000"`,`Informe um celular com DDD.`)}
      ${V(`cpf`,`CPF <span class="normal-case tracking-normal text-tinta/45">(opcional)</span>`,`type="text" inputmode="numeric" data-mask="cpf" placeholder="000.000.000-00"`,`CPF inválido. Confira os números ou deixe em branco.`)}
    </div>
    <button type="submit" class="btn-primary mt-10 w-full sm:w-auto">Continuar para entrega</button>
  </form>`}function G(){let e=R.entrega===`entrega`;return`<form id="form2" novalidate>
    ${U()}
    ${H(2,`Entrega`)}
    <fieldset class="mt-6">
      <legend class="sr-only">Como você quer receber</legend>
      <div class="grid gap-2 sm:grid-cols-2">
        <label class="choice"><input type="radio" name="entrega" value="retirada" ${e?``:`checked`} class="sr-only" />
          <span class="choice-box"><span class="flex items-center justify-between gap-2"><span class="inline-flex items-center gap-2 font-semibold">${u(`store`,`h-5 w-5 text-oceano`)}Retirar na loja</span><span class="font-semibold text-mar-forte">Grátis</span></span>
          <span class="mt-1 text-[12px] text-tinta/60">${r(_.address)} · pronto em até 2 horas</span></span></label>
        <label class="choice"><input type="radio" name="entrega" value="entrega" ${e?`checked`:``} class="sr-only" />
          <span class="choice-box"><span class="flex items-center justify-between gap-2"><span class="inline-flex items-center gap-2 font-semibold">${u(`truck`,`h-5 w-5 text-oceano`)}Entrega no endereço</span><span class="font-semibold">${c(_.shippingFee)}</span></span>
          <span class="mt-1 text-[12px] text-tinta/60">Frete fixo · 3 a 5 dias úteis</span></span></label>
      </div>
    </fieldset>
    <fieldset id="addr" class="mt-6" ${e?``:`hidden disabled`}>
      <legend class="sr-only">Endereço de entrega</legend>
      <div class="grid gap-5 sm:grid-cols-6">
        ${V(`cep`,`CEP`,`type="text" inputmode="numeric" autocomplete="postal-code" data-mask="cep" placeholder="00000-000"`,`CEP com 8 dígitos.`,`sm:col-span-2`)}
        ${V(`endereco`,`Endereço`,`type="text" autocomplete="street-address" placeholder="Rua, número e complemento"`,`Informe rua e número.`,`sm:col-span-4`)}
        ${V(`bairro`,`Bairro`,`type="text" placeholder="Seu bairro"`,`Informe o bairro.`,`sm:col-span-3`)}
        ${V(`cidade`,`Cidade`,`type="text" autocomplete="address-level2" placeholder="Cidade / UF"`,`Informe a cidade.`,`sm:col-span-3`)}
      </div>
    </fieldset>
    <div class="mt-10 flex flex-col-reverse gap-2 sm:flex-row sm:items-center">
      <button type="button" data-goto="1" class="btn-outline">Voltar</button>
      <button type="submit" class="btn-primary">Continuar para pagamento</button>
    </div>
  </form>`}function K(e){let t=R.pagamento===`pix`,a=Array.from({length:s(e.subtotal+e.shipping).n},(t,n)=>{let r=n+1,a=i((e.subtotal+e.shipping)/r);return`<option value="${r}" ${String(r)===R.parcelas?`selected`:``}>${r}x de ${c(a)} sem juros</option>`}).join(``),o=`00020126MAREALTA.DEMO.${k(e.total.toFixed(2))}5204000053039865802BR5914MARE ALTA MODA6304DEMO`;return`<form id="form3" novalidate>
    ${U()}
    ${H(3,`Pagamento`)}
    <fieldset class="mt-6">
      <legend class="sr-only">Forma de pagamento</legend>
      <div class="grid gap-2 sm:grid-cols-2">
        <label class="choice"><input type="radio" name="pagamento" value="pix" ${t?`checked`:``} class="sr-only" />
          <span class="choice-box"><span class="inline-flex items-center gap-2 font-semibold">${u(`pix`,`h-5 w-5 text-oceano`)}Pix</span><span class="mt-1 text-[12px] font-medium text-mar-forte">${n()} de desconto</span></span></label>
        <label class="choice"><input type="radio" name="pagamento" value="cartao" ${t?``:`checked`} class="sr-only" />
          <span class="choice-box"><span class="inline-flex items-center gap-2 font-semibold">${u(`card`,`h-5 w-5 text-oceano`)}Cartão de crédito</span><span class="mt-1 text-[12px] text-tinta/60">até ${_.installments}x sem juros</span></span></label>
      </div>
    </fieldset>

    <div id="pixBox" class="mt-6 rounded-md border border-borda bg-white p-5 md:flex md:items-center md:gap-8 md:p-6" ${t?``:`hidden`}>
      <div class="relative mx-auto w-fit shrink-0 md:mx-0">
        ${N(`pix-${e.total}`,`h-44 w-44 md:h-48 md:w-48`)}
        <span class="absolute -top-2 left-1/2 -translate-x-1/2 rounded-sm bg-cacau px-2 py-1 text-[9.5px] font-semibold uppercase leading-none tracking-[.16em] text-dourado-claro">QR fictício</span>
      </div>
      <div class="mt-5 min-w-0 md:mt-0">
        <p class="text-sm text-tinta/70">Valor no Pix</p>
        <p class="font-display text-4xl font-semibold text-oceano-marinho">${c(e.total)}</p>
        <p class="mt-3 text-[13px] leading-relaxed text-tinta/65">Demonstração: este QR Code não cobra nada. Na loja real, o pedido seria liberado quando o banco confirmasse o pagamento.</p>
        <div class="mt-4 flex items-center gap-2">
          <code class="min-w-0 flex-1 truncate rounded-md border border-borda bg-areia-claro px-3 py-2.5 text-[12px] text-tinta/70">${r(o)}</code>
          <button type="button" data-copy="${r(o)}" class="btn-outline btn-sm shrink-0 !px-3">${u(`copy`,`h-4 w-4`)}Copiar</button>
        </div>
      </div>
    </div>

    <fieldset id="cardBox" class="mt-6" ${t?`hidden disabled`:``}>
      <legend class="sr-only">Dados do cartão</legend>
      <p class="mb-5 rounded-md bg-areia-claro px-4 py-3 text-[13px] text-tinta/70">Demonstração: use qualquer número de 16 dígitos. Nada é cobrado nem enviado.</p>
      <div class="grid gap-5 sm:grid-cols-6">
        ${V(`cartao`,`Número do cartão`,`type="text" inputmode="numeric" autocomplete="off" data-mask="card" placeholder="0000 0000 0000 0000"`,`Número com 16 dígitos.`,`sm:col-span-6`)}
        ${V(`titular`,`Nome impresso no cartão`,`type="text" autocomplete="off" placeholder="Como está no cartão"`,`Informe o nome como está no cartão.`,`sm:col-span-6`)}
        ${V(`validade`,`Validade`,`type="text" inputmode="numeric" autocomplete="off" data-mask="validade" placeholder="MM/AA"`,`Validade inválida ou vencida.`,`sm:col-span-2`)}
        ${V(`cvv`,`CVV`,`type="text" inputmode="numeric" autocomplete="off" data-mask="cvv" placeholder="123"`,`3 ou 4 dígitos.`,`sm:col-span-2`)}
        <label class="field sm:col-span-6">
          <span class="field-label">Parcelas</span>
          <select name="parcelas">${a}</select>
        </label>
      </div>
    </fieldset>

    <div id="coError" role="alert" class="mt-6" hidden></div>
    <div class="mt-10 flex flex-col-reverse gap-2 sm:flex-row sm:items-center">
      <button type="button" data-goto="2" class="btn-outline">Voltar</button>
      <button type="submit" class="btn-primary">Confirmar pedido · ${c(e.total)}</button>
    </div>
  </form>`}function q(e){let t=w(),i=(e,t,n=``)=>`<div class="flex justify-between gap-3 ${n}"><dt>${e}</dt><dd>${t}</dd></div>`;return`<details id="sumBox" class="group rounded-md border border-borda bg-white" ${matchMedia(`(min-width: 1024px)`).matches?`open`:``}>
    <summary class="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
      <span class="text-[11px] font-medium uppercase tracking-[.18em] text-tinta/70">Resumo · ${h(e.items,`item`,`itens`)}</span>
      <span class="font-semibold">${c(e.total)}</span>
    </summary>
    <ul class="divide-y divide-borda border-t border-borda px-5">
      ${t.map(e=>`<li class="flex gap-3 py-4">
        <div class="w-14 shrink-0">${S({src:e.product.images[0],sizes:`56px`,fallback:`<span class="text-dourado">${f(`h-5 w-8`)}</span>`})}</div>
        <div class="min-w-0 flex-1 text-[13px]">
          <p class="leading-snug text-tinta">${r(e.product.name)}</p>
          <p class="mt-0.5 text-tinta/55">${e.qty}× · Tam. ${r(e.size)} · ${r(e.color)}</p>
        </div>
        <span class="shrink-0 text-[13px] font-medium">${c(e.total)}</span>
      </li>`).join(``)}
    </ul>
    <dl class="space-y-2 border-t border-borda px-5 py-4 text-[13px] text-tinta/75">
      ${i(`Subtotal`,c(e.subtotal))}
      ${i(`Frete`,I<2?`na próxima etapa`:e.shipping?c(e.shipping):`Grátis (retirada)`)}
      ${e.discount?i(`Desconto Pix (${n()})`,`− ${c(e.discount)}`,`text-mar-forte`):``}
      <div class="flex items-baseline justify-between gap-3 border-t border-borda pt-3 text-tinta"><dt class="font-medium">Total</dt><dd class="text-xl font-semibold">${c(e.total)}</dd></div>
      ${I>=3&&R.pagamento===`cartao`?`<p class="text-right text-[12px] text-tinta/55">em até ${e.inst.n}x de ${c(e.inst.value)} sem juros</p>`:``}
    </dl>
  </details>`}function J({focus:e=!1}={}){let t=z();if(!t.items)return Y();d(g(`#app`),`<div class="mx-auto max-w-6xl px-4 py-8 md:py-14 lg:px-8">
    <p class="eyebrow text-dourado-forte">Checkout seguro · demonstração</p>
    <h1 class="section-title mt-3">Finalizar compra</h1>
    ${B()}
    <div class="mt-8 grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-14">
      <aside class="self-start lg:sticky lg:top-6 lg:order-2" aria-label="Resumo do pedido">${q(t)}</aside>
      <div class="min-w-0 lg:order-1">${[W,G,K][I-1](t)}</div>
    </div>
  </div>`);let n=g(`#form${I}`);A(n),p(g(`#app`)),e&&(scrollTo(0,0),g(`#stepTitle`)?.focus({preventScroll:!0}))}function Y(){d(g(`#app`),`<div class="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
    <span class="text-dourado">${u(`bag`,`h-12 w-12`)}</span>
    <h1 class="mt-6 font-display text-4xl font-semibold text-oceano-marinho">Sua sacola está vazia</h1>
    <p class="mt-3 text-tinta/65">Escolha suas peças na loja e volte aqui para finalizar.</p>
    <a href="${P}#produtos" class="btn-primary mt-8">Ver a vitrine</a>
  </div>`)}function X(e){let t=e.payment===`pix`?`Pix`:`Cartão de crédito · ${e.installments}x de ${c(i(e.total/e.installments))}`,n=e.delivery===`entrega`?`Entrega em ${r(e.customer.endereco)}, ${r(e.customer.bairro)} · ${r(e.customer.cidade)} (3 a 5 dias úteis)`:`Retirada na loja · ${r(_.address)} · pronto em até 2 horas`;d(g(`#app`),`<div class="mx-auto max-w-2xl px-4 py-12 md:py-20">
    <div class="text-center">
      <span class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mar-claro text-mar-forte">${u(`check`,`h-8 w-8`)}</span>
      <p class="eyebrow mt-6 text-dourado-forte">Obrigada, ${r(e.customer.nome.split(` `)[0])}</p>
      <h1 id="doneTitle" tabindex="-1" class="mt-3 font-display text-5xl font-semibold leading-none text-oceano-marinho outline-none md:text-6xl">Pedido confirmado #${e.n}</h1>
      <p class="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-tinta/70">Enviaríamos o resumo para <strong class="font-medium text-tinta">${r(e.customer.email)}</strong>. Como esta é uma loja fictícia, nenhum e-mail foi enviado e nada foi cobrado.</p>
    </div>
    <div class="mt-10 rounded-md border border-borda bg-white">
      <ul class="divide-y divide-borda px-5">${e.items.map(e=>`<li class="flex justify-between gap-4 py-3.5 text-sm">
        <span class="min-w-0">${e.qty}× ${r(e.name)} <span class="text-tinta/50">(${r(e.size)} · ${r(e.color)})</span></span>
        <span class="shrink-0 font-medium">${c(e.price*e.qty)}</span></li>`).join(``)}</ul>
      <dl class="space-y-2 border-t border-borda px-5 py-4 text-[13px] text-tinta/75">
        <div class="flex justify-between"><dt>Subtotal</dt><dd>${c(e.subtotal)}</dd></div>
        <div class="flex justify-between"><dt>Frete</dt><dd>${e.shipping?c(e.shipping):`Grátis`}</dd></div>
        ${e.discount?`<div class="flex justify-between text-mar-forte"><dt>Desconto Pix</dt><dd>− ${c(e.discount)}</dd></div>`:``}
        <div class="flex items-baseline justify-between border-t border-borda pt-3 text-tinta"><dt class="font-medium">Total</dt><dd class="text-xl font-semibold">${c(e.total)}</dd></div>
      </dl>
      <dl class="grid gap-4 border-t border-borda px-5 py-4 text-[13px] sm:grid-cols-2">
        <div><dt class="text-[11px] font-medium uppercase tracking-[.16em] text-tinta/55">Pagamento</dt><dd class="mt-1">${t}</dd></div>
        <div><dt class="text-[11px] font-medium uppercase tracking-[.16em] text-tinta/55">Entrega</dt><dd class="mt-1">${n}</dd></div>
      </dl>
    </div>
    <div class="mt-8 flex flex-col gap-2 sm:flex-row sm:justify-center">
      <a href="${P}" class="btn-primary">Voltar à loja</a>
      <a href="${P}admin/" class="btn-outline">Ver no painel da loja</a>
    </div>
  </div>`),scrollTo(0,0),g(`#doneTitle`).focus({preventScroll:!0})}function Z(e){for(let t of e.elements)t.name&&!t.disabled&&(t.type===`radio`?t.checked&&(R[t.name]=t.value):R[t.name]=t.value.trim())}function Q(e){let t=g(`#form${I}`);t&&Z(t),I=e,J({focus:!0})}function $(e){let t=g(`#coError`);d(t,`<div class="flex gap-3 rounded-md border border-[#A3341F]/30 bg-[#A3341F]/5 px-4 py-3 text-sm text-[#7d2716]">${u(`alert`,`mt-0.5 h-5 w-5 shrink-0`)}<div>${e}</div></div>`),t.hidden=!1,t.scrollIntoView({block:`center`,behavior:`smooth`})}function ee(e){if(L)return;Z(e);let n=w().map(e=>({id:e.id,name:e.product.name,size:e.size,color:e.color,qty:e.qty,price:e.product.price})),i=a(n);if(i.length){let e=i.map(e=>`${r(v.get(e.id)?.name)} (${r(e.size)} · ${r(e.color)}): ${e.have?`só ${e.have} disponível`:`esgotou`}`).join(`<br>`);if(C(),J(),!T().items)return;$(`<p class="font-medium">O estoque mudou enquanto você finalizava.</p><p class="mt-1">${e}</p><p class="mt-1">Ajustamos sua sacola. Confira o novo total e confirme de novo.</p>`);return}L=!0;let o=z(),s=R.pagamento===`cartao`;t(n);let c=E({channel:`site`,items:n,subtotal:o.subtotal,discount:o.discount,shipping:o.shipping,total:o.total,payment:s?`credito`:`pix`,installments:s&&Number(R.parcelas)||1,delivery:R.entrega,customer:{nome:R.nome,email:R.email,whatsapp:R.whatsapp,...R.entrega===`entrega`?{cep:R.cep,endereco:R.endereco,bairro:R.bairro,cidade:R.cidade}:{}}});x(),L=!1,X(c)}function te(){let t=g(`#app`);t.addEventListener(`submit`,e=>{e.preventDefault();let t=e.target;if(O(t)){if(t.id===`form1`)return Z(t),Q(2);if(t.id===`form2`)return Z(t),Q(3);if(t.id===`form3`)return ee(t)}}),t.addEventListener(`change`,e=>{let{name:t,value:n}=e.target;if(t===`entrega`||t===`pagamento`||t===`parcelas`){Z(e.target.form),R[t]=n;let r=document.activeElement?.name;J(),g(`[name="${r}"]:checked, select[name="${r}"]`)?.focus()}}),t.addEventListener(`click`,e=>{let t=e.target.closest(`[data-goto]`);if(t)return Q(+t.dataset.goto);let n=e.target.closest(`[data-copy]`);n&&navigator.clipboard?.writeText(n.dataset.copy).then(()=>m(`Código Pix (fictício) copiado.`),()=>m(`Não foi possível copiar.`))}),e(()=>{L||C()&&(m(`O estoque mudou e sua sacola foi ajustada.`),J())})}D({area:`cliente`,title:`Finalizar compra`}),l(),b(e=>v.has(e)),C(),te(),J();