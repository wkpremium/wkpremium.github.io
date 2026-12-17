/* =====================================================================
   WKpremium — Lógica de cada página (início, catálogo, produto)
   ===================================================================== */
(function () {
  "use strict";
  const { C, CAT, SUB, SUBS, PRINCIPAIS, rotulo, naCategoria, PRODUTOS, I, $, $$, esc, temPreco, foto, porId, urlProduto, linkWhats, buscar, cardHTML, mensagemPeca, adicionarComAviso, precoHTML } = window.WK;
  const pagina = document.body.dataset.pagina;

  /* ============================ INÍCIO ============================ */
  function inicio() {
    // Slides do banner
    const slides = $$(".hero-slide"), pontos = $(".hero-pontos");
    let atual = 0, timer;
    if (slides.length > 1) {
      pontos.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Foto ${i + 1}"${i === 0 ? ' class="ativo"' : ""}></button>`).join("");
      const ir = n => {
        slides[atual].classList.remove("ativo"); pontos.children[atual].classList.remove("ativo");
        atual = (n + slides.length) % slides.length;
        slides[atual].classList.add("ativo"); pontos.children[atual].classList.add("ativo");
        // carrega a próxima imagem antecipadamente
        const prox = slides[(atual + 1) % slides.length].querySelector("img");
        if (prox && prox.loading === "lazy") prox.loading = "eager";
      };
      const iniciar = () => { clearInterval(timer); timer = setInterval(() => ir(atual + 1), 6000); };
      pontos.addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b) return;
        ir([...pontos.children].indexOf(b)); iniciar();
      });
      iniciar();
    }

    // Categorias (com foto representativa de cada uma)
    const capas = { "conjunto-saia": "lote2-32", "conjunto-short": "lote1-10", "conjunto-calca": "lote1-15", vestidos: "lote1-17", alfaiataria: "lote2-33", blusas: "lote2-07", calcas: "lote2-24", saias: "lote3-05" };
    const contar = k => PRODUTOS.filter(p => naCategoria(p, k)).length;
    const cards = [...SUBS, ...PRINCIPAIS.filter(k => k !== "conjuntos")].filter(k => contar(k) > 0).map(k => `
      <a class="cat-card revelar" href="catalogo.html?categoria=${k}">
        <img src="${foto(capas[k] || PRODUTOS.find(p => naCategoria(p, k)).fotos[0], true)}" alt="${esc(CAT[k])}" loading="lazy">
        <span>${esc(CAT[k])}<small>${contar(k)} ${contar(k) === 1 ? "peça" : "peças"}</small></span>
      </a>`);
    if (cards.length % 4) cards.push(`
      <a class="cat-card revelar" href="catalogo.html">
        <img src="${foto("lote2-29", true)}" alt="Coleção completa" loading="lazy">
        <span>Coleção completa<small>${PRODUTOS.length} peças</small></span>
      </a>`);
    $("#grade-categorias").innerHTML = cards.join("");

    // Vitrine (destaques)
    const destaques = PRODUTOS.filter(p => p.destaque).slice(0, 8);
    $("#vitrine").innerHTML = destaques.map(cardHTML).join("");

    // Grade do Instagram
    const insta = ["lote2-29", "lote1-04", "lote2-37", "lote1-22", "lote2-01", "lote1-17"];
    $("#insta-grade").innerHTML = insta.map(f => `<a href="${C.instagram}" target="_blank" rel="noopener" aria-label="Ver no Instagram"><img src="${foto(f, true)}" alt="Look WKpremium" loading="lazy"></a>`).join("");

    $$(".revelar").forEach(el => window.WK_observar(el));
  }

  /* ============================ CATÁLOGO ============================ */
  function catalogo() {
    const params = new URLSearchParams(location.search);
    let categoria = params.get("categoria") || "todas";
    if (categoria !== "todas" && !CAT[categoria]) categoria = "todas";
    let termo = params.get("busca") || "";
    let ordem = params.get("ordem") || "padrao";

    const campo = $("#filtro-texto"), chips = $("#chips"), grade = $("#grade-catalogo"), info = $("#contagem"), sel = $("#ordem"), titulo = $("#titulo-catalogo");
    campo.value = termo; sel.value = ordem;

    const contar = k => k === "todas" ? PRODUTOS.length : PRODUTOS.filter(p => naCategoria(p, k)).length;
    const chaves = ["todas", ...PRINCIPAIS.filter(k => contar(k) > 0)];
    const subchips = $("#subchips");
    const paiDe = k => Object.keys(SUB).find(pai => pai === k || SUB[pai].includes(k));
    chips.innerHTML = chaves.map(k => `<button type="button" class="chip" data-cat="${k}">${k === "todas" ? "Todas" : esc(CAT[k])}<span class="n">${contar(k)}</span></button>`).join("");

    function atualizarURL() {
      const p = new URLSearchParams();
      if (categoria !== "todas") p.set("categoria", categoria);
      if (termo) p.set("busca", termo);
      if (ordem !== "padrao") p.set("ordem", ordem);
      const q = p.toString();
      history.replaceState(null, "", location.pathname + (q ? "?" + q : ""));
    }

    function render() {
      const pai = paiDe(categoria);
      $$(".chip", chips).forEach(c => { const a = c.dataset.cat === categoria || c.dataset.cat === pai; c.classList.toggle("ativo", a); c.setAttribute("aria-pressed", a); });
      if (pai) {
        subchips.hidden = false;
        subchips.innerHTML = [pai, ...SUB[pai]].filter(k => contar(k) > 0).map(k => `<button type="button" class="chip sub${k === categoria ? " ativo" : ""}" data-cat="${k}" aria-pressed="${k === categoria}">${k === pai ? "Todos" : esc(CAT[k])}<span class="n">${contar(k)}</span></button>`).join("");
      } else { subchips.hidden = true; subchips.innerHTML = ""; }
      titulo.textContent = categoria === "todas" ? "Coleção" : CAT[categoria];
      let lista = categoria === "todas" ? PRODUTOS : PRODUTOS.filter(p => naCategoria(p, categoria));
      lista = buscar(termo, lista);
      if (ordem === "az") lista = [...lista].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
      if (ordem === "destaques") lista = [...lista].sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0));
      if (ordem === "menor" || ordem === "maior") {
        const f = ordem === "menor" ? 1 : -1;
        lista = [...lista].sort((a, b) => {
          const pa = temPreco(a), pb = temPreco(b);
          if (pa && pb) return (a.preco - b.preco) * f;
          return pa ? -1 : pb ? 1 : 0; // sem preço vai para o fim
        });
      }
      info.textContent = `${lista.length} ${lista.length === 1 ? "peça" : "peças"}${termo ? ` para “${termo}”` : ""}`;
      grade.innerHTML = lista.length ? lista.map(cardHTML).join("") : `
        <div class="vazio" style="grid-column:1/-1">
          <h3>Nenhuma peça encontrada</h3>
          <p>Tente outra palavra ou categoria — ou peça ajuda para a nossa equipe.</p>
          <button type="button" class="btn btn-contorno" id="limpar-filtros">Limpar filtros</button>
          <a class="btn btn-escuro" href="${linkWhats(`Olá, ${C.nome}! Estou procurando: ${termo || CAT[categoria] || "uma peça"}`)}" target="_blank" rel="noopener">Perguntar no WhatsApp</a>
        </div>`;
      atualizarURL();
    }

    subchips.addEventListener("click", e => {
      const c = e.target.closest(".chip"); if (!c) return;
      categoria = c.dataset.cat; render();
    });
    chips.addEventListener("click", e => {
      const c = e.target.closest(".chip"); if (!c) return;
      categoria = c.dataset.cat; render();
      c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
    let t;
    campo.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { termo = campo.value.trim(); render(); }, 160); });
    $("#form-filtro").addEventListener("submit", e => { e.preventDefault(); termo = campo.value.trim(); render(); campo.blur(); });
    $("#limpar-texto").addEventListener("click", () => { campo.value = ""; termo = ""; render(); campo.focus(); });
    sel.addEventListener("change", () => { ordem = sel.value; render(); });
    grade.addEventListener("click", e => {
      if (e.target.closest("#limpar-filtros")) { categoria = "todas"; termo = ""; campo.value = ""; render(); }
    });
    render();
    const ativo = $(".chip.ativo", chips); ativo && ativo.scrollIntoView({ inline: "center", block: "nearest" });
  }

  /* ============================ PRODUTO ============================ */
  function produto() {
    const id = new URLSearchParams(location.search).get("id");
    const p = porId(id);
    const area = $("#produto");
    if (!p) {
      document.title = `Peça não encontrada | ${C.nome}`;
      area.innerHTML = `<div class="vazio" style="grid-column:1/-1"><h3>Peça não encontrada</h3><p>Ela pode ter saído da coleção. Veja as outras peças disponíveis.</p><a class="btn btn-escuro" href="catalogo.html">Ver coleção</a></div>`;
      $("#relacionados-secao").hidden = true;
      return;
    }

    // SEO dinâmico
    document.title = `${p.nome} | ${C.nome}`;
    const meta = (sel, attr, v) => { const m = $(sel); if (m) m.setAttribute(attr, v); };
    meta('meta[name="description"]', "content", `${p.nome} — ${C.nome}, moda feminina em Ceilândia, Brasília.`);
    meta('meta[property="og:title"]', "content", `${p.nome} | ${C.nome}`);
    meta('meta[property="og:description"]', "content", `${p.nome} — ${C.nome}`);
    meta('meta[property="og:image"]', "content", new URL(foto(p.fotos[0]), location.href).href);
    const ld = { "@context": "https://schema.org", "@type": "Product", name: p.nome, description: p.descricao || p.nome, image: p.fotos.map(f => new URL(foto(f), location.href).href), brand: { "@type": "Brand", name: C.nome }, category: rotulo(p) };
    if (temPreco(p)) ld.offers = { "@type": "Offer", priceCurrency: "BRL", price: p.preco, url: location.href };
    const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(ld); document.head.appendChild(s);

    const catRot = Object.keys(CAT).find(k => CAT[k] === rotulo(p));
    $("#trilha-cat").innerHTML = `<a href="catalogo.html?categoria=${catRot}">${esc(rotulo(p))}</a>`;
    $("#trilha-nome").textContent = p.nome;

    const varias = p.fotos.length > 1;
    area.innerHTML = `
      <div class="galeria">
        <div class="galeria-principal" id="foto-principal" role="button" tabindex="0" aria-label="Ampliar foto">
          <img src="${foto(p.fotos[0])}" alt="${esc(p.nome)}" id="img-principal" fetchpriority="high">
          ${varias ? `<button type="button" class="galeria-seta ant" aria-label="Foto anterior">${I.setaEsq}</button><button type="button" class="galeria-seta prox" aria-label="Próxima foto">${I.seta}</button>` : ""}
          <span class="lupa">${I.lupa}</span>
        </div>
        ${varias ? `<div class="miniaturas">${p.fotos.map((f, i) => `<button type="button" data-i="${i}" aria-label="Foto ${i + 1}"${i === 0 ? ' class="ativo"' : ""}><img src="${foto(f, true)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
      </div>
      <div class="produto-info">
        <span class="card-cat">${esc(rotulo(p))}</span>
        <h1>${esc(p.nome)}</h1>
        ${precoHTML(p)}
        ${p.descricao ? `<div class="produto-desc"><h2>Sobre a peça</h2><p>${esc(p.descricao)}</p></div>` : `<div class="produto-desc vazio-desc"></div>`}
        <div class="qtd-linha">
          <label for="qtd">Quantidade</label>
          <div class="qtd"><button type="button" id="qtd-menos" aria-label="Diminuir">−</button><input id="qtd" type="number" min="1" max="99" value="1"><button type="button" id="qtd-mais" aria-label="Aumentar">+</button></div>
        </div>
        <div class="produto-botoes">
          <button type="button" class="btn btn-escuro" id="btn-adicionar">${I.sacola} Adicionar à sacola</button>
          <a class="btn btn-ouro" id="btn-whats" href="#" target="_blank" rel="noopener">${I.whats} Comprar pelo WhatsApp</a>
        </div>
        <p class="produto-nota">Tamanhos, disponibilidade e formas de pagamento são confirmados no atendimento pelo <a href="${linkWhats(mensagemPeca(p))}" target="_blank" rel="noopener">WhatsApp ${esc(C.whatsappExibicao)}</a>. Visite também nossa loja física na ${esc(C.endereco)}, ${esc(C.horario.toLowerCase())}.</p>
      </div>`;

    // Quantidade + WhatsApp
    const qtd = $("#qtd"), whats = $("#btn-whats");
    const valor = () => Math.max(1, Math.min(99, parseInt(qtd.value, 10) || 1));
    const syncWhats = () => { whats.href = linkWhats(mensagemPeca(p, valor())); };
    $("#qtd-menos").onclick = () => { qtd.value = Math.max(1, valor() - 1); syncWhats(); };
    $("#qtd-mais").onclick = () => { qtd.value = Math.min(99, valor() + 1); syncWhats(); };
    qtd.addEventListener("change", () => { qtd.value = valor(); syncWhats(); });
    qtd.addEventListener("input", syncWhats);
    syncWhats();
    $("#btn-adicionar").onclick = () => { adicionarComAviso(p.id, valor()); qtd.value = 1; syncWhats(); };

    // Galeria
    let atual = 0;
    const img = $("#img-principal");
    const mostrar = i => {
      atual = (i + p.fotos.length) % p.fotos.length;
      img.style.opacity = 0;
      setTimeout(() => { img.src = foto(p.fotos[atual]); img.style.opacity = 1; }, 180);
      $$(".miniaturas button").forEach((b, n) => b.classList.toggle("ativo", n === atual));
    };
    $$(".miniaturas button").forEach(b => b.addEventListener("click", () => mostrar(+b.dataset.i)));
    const principal = $("#foto-principal");
    principal.addEventListener("click", e => {
      if (e.target.closest(".galeria-seta.ant")) { e.stopPropagation(); return mostrar(atual - 1); }
      if (e.target.closest(".galeria-seta.prox")) { e.stopPropagation(); return mostrar(atual + 1); }
      abrirLightbox(atual);
    });
    principal.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirLightbox(atual); } });
    // gesto de deslizar na foto principal
    let x0 = null;
    principal.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    principal.addEventListener("touchend", e => {
      if (x0 === null || !varias) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 45) { mostrar(atual + (dx < 0 ? 1 : -1)); }
    });

    // Lightbox com zoom
    const lb = $("#lightbox"), palco = $("#lb-palco"), lbImg = $("#lb-img"), leg = $("#lb-legenda");
    let li = 0, zoom = false;
    $$(".lightbox .seta").forEach(b => b.hidden = !varias);
    function lbMostrar(i) {
      li = (i + p.fotos.length) % p.fotos.length;
      resetZoom();
      lbImg.src = foto(p.fotos[li]);
      lbImg.alt = p.nome;
      leg.textContent = varias ? `${li + 1} / ${p.fotos.length}` : "Toque na foto para ampliar";
    }
    function abrirLightbox(i) { lb.classList.add("aberto"); lb.setAttribute("aria-hidden", "false"); document.body.classList.add("travado"); lbMostrar(i); $(".lightbox .fechar").focus(); }
    function fecharLightbox() { lb.classList.remove("aberto"); lb.setAttribute("aria-hidden", "true"); document.body.classList.remove("travado"); resetZoom(); principal.focus(); }
    function resetZoom() { zoom = false; palco.classList.remove("zoom"); lbImg.style.transform = ""; lbImg.style.transformOrigin = ""; }
    function posZoom(cx, cy) {
      const r = lbImg.getBoundingClientRect();
      const ox = ((cx - r.left) / r.width) * 100, oy = ((cy - r.top) / r.height) * 100;
      lbImg.style.transformOrigin = `${Math.max(0, Math.min(100, ox))}% ${Math.max(0, Math.min(100, oy))}%`;
    }
    palco.addEventListener("click", e => {
      if (e.target !== lbImg) { if (!zoom) fecharLightbox(); else resetZoom(); return; }
      zoom = !zoom;
      palco.classList.toggle("zoom", zoom);
      if (zoom) { posZoom(e.clientX, e.clientY); lbImg.style.transform = "scale(2.2)"; } else resetZoom();
    });
    palco.addEventListener("mousemove", e => { if (zoom) posZoom(e.clientX, e.clientY); });
    palco.addEventListener("touchmove", e => { if (zoom && e.touches.length === 1) { e.preventDefault(); posZoom(e.touches[0].clientX, e.touches[0].clientY); } }, { passive: false });
    let lx = null;
    palco.addEventListener("touchstart", e => { lx = zoom ? null : e.touches[0].clientX; }, { passive: true });
    palco.addEventListener("touchend", e => {
      if (lx === null || !varias) return;
      const dx = e.changedTouches[0].clientX - lx; lx = null;
      if (Math.abs(dx) > 50) lbMostrar(li + (dx < 0 ? 1 : -1));
    });
    $(".lightbox .fechar").onclick = fecharLightbox;
    $(".lightbox .seta.ant").onclick = () => lbMostrar(li - 1);
    $(".lightbox .seta.prox").onclick = () => lbMostrar(li + 1);
    document.addEventListener("keydown", e => {
      if (!lb.classList.contains("aberto")) return;
      if (e.key === "Escape") fecharLightbox();
      if (e.key === "ArrowRight" && varias) lbMostrar(li + 1);
      if (e.key === "ArrowLeft" && varias) lbMostrar(li - 1);
    });

    // Relacionados: mesma categoria primeiro
    const rel = PRODUTOS.filter(x => x.id !== p.id && (x.categoria === p.categoria || (x.filtros || []).includes(p.categoria)))
      .concat(PRODUTOS.filter(x => x.id !== p.id && x.destaque))
      .filter((x, i, arr) => arr.indexOf(x) === i).slice(0, 4);
    $("#relacionados").innerHTML = rel.map(cardHTML).join("");
  }

  if (pagina === "inicio") inicio();
  if (pagina === "catalogo") catalogo();
  if (pagina === "produto") produto();
})();
