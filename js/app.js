/* =====================================================================
   WKpremium — Funções gerais: cabeçalho, menu, busca, sacola, rodapé
   ===================================================================== */
(function () {
  "use strict";

  const C = window.WK_CONFIG;
  const CAT = window.WK_CATEGORIAS;
  const SUB = window.WK_SUBCATEGORIAS || {};
  const SUBS = Object.values(SUB).flat();
  const PRINCIPAIS = Object.keys(CAT).filter(k => !SUBS.includes(k));
  // Rótulo exibido no card: para conjuntos, mostra o tipo (Conjunto Saia/Short/Calça)
  const rotulo = p => { const s = (p.filtros || []).find(f => SUBS.includes(f)); return CAT[(p.categoria === "conjuntos" && s) ? s : p.categoria]; };
  const naCategoria = (p, k) => p.categoria === k || (p.filtros || []).includes(k);
  const PRODUTOS = window.WK_CATALOGO.filter(p => p.ativo !== false);

  /* ---------------- Ícones (SVG inline) ---------------- */
  const I = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 7h18M3 12h18M3 17h12"/></svg>',
    fechar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    busca: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    sacola: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    mais: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 5v14M5 12h14"/></svg>',
    whats: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.93.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.46 9.48-9.46a9.4 9.4 0 0 1 6.7 2.78 9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.52A11.32 11.32 0 0 0 12.04.65C5.76.65.65 5.76.65 12.04c0 2 .53 3.96 1.52 5.69L.56 23.6l6.02-1.58a11.36 11.36 0 0 0 5.45 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05z"/></svg>',
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r=".9" fill="currentColor"/></svg>',
    local: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    relogio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    loja: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6"/></svg>',
    estrela: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z"/></svg>',
    seta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M9 5l7 7-7 7"/></svg>',
    setaEsq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M15 5l-7 7 7 7"/></svg>',
    lupa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M11 8v6M8 11h6"/></svg>'
  };

  /* ---------------- Utilidades ---------------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const normal = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const temPreco = p => typeof p.preco === "number" && p.preco > 0;
  const moeda = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const precoHTML = p => temPreco(p)
    ? `<span class="preco">${moeda(p.preco)}</span>`
    : `<span class="preco consulta">${esc(C.textoSemPreco)}</span>`;
  const foto = (id, pequena) => `img/produtos/${id}${pequena ? "-sm" : ""}.webp`;
  const porId = id => PRODUTOS.find(p => p.id === id);
  const urlProduto = p => `produto.html?id=${encodeURIComponent(p.id)}`;
  const urlAbsoluta = rel => new URL(rel, location.href).href;
  const linkWhats = msg => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`;

  function buscar(termo, lista = PRODUTOS) {
    const palavras = normal(termo).trim().split(/\s+/).filter(Boolean);
    if (!palavras.length) return lista;
    return lista.filter(p => {
      const alvo = normal([p.nome, p.descricao, CAT[p.categoria], ...(p.filtros || []).map(f => CAT[f])].join(" "));
      return palavras.every(w => alvo.includes(w));
    });
  }

  /* ---------------- Sacola (localStorage) ---------------- */
  const Sacola = {
    ler() {
      try {
        const dados = JSON.parse(localStorage.getItem(C.chaveSacola)) || [];
        return dados.filter(i => porId(i.id) && i.qtd > 0);
      } catch (e) { return []; }
    },
    salvar(itens) {
      try { localStorage.setItem(C.chaveSacola, JSON.stringify(itens)); } catch (e) { /* modo privado */ }
      atualizarSacola();
    },
    adicionar(id, qtd = 1) {
      const itens = this.ler();
      const item = itens.find(i => i.id === id);
      if (item) item.qtd = Math.min(99, item.qtd + qtd); else itens.push({ id, qtd: Math.min(99, qtd) });
      this.salvar(itens);
      const c = $("#contador-sacola");
      if (c) { c.classList.remove("pulsa"); void c.offsetWidth; c.classList.add("pulsa"); }
    },
    definir(id, qtd) {
      let itens = this.ler();
      qtd = Math.max(0, Math.min(99, parseInt(qtd, 10) || 0));
      if (qtd === 0) itens = itens.filter(i => i.id !== id);
      else { const it = itens.find(i => i.id === id); if (it) it.qtd = qtd; }
      this.salvar(itens);
    },
    remover(id) { this.salvar(this.ler().filter(i => i.id !== id)); },
    limpar() { this.salvar([]); },
    total() { return this.ler().reduce((s, i) => s + i.qtd, 0); }
  };

  function mensagemPedido() {
    const itens = Sacola.ler();
    let subtotal = 0, semPreco = 0;
    const linhas = itens.map((i, n) => {
      const p = porId(i.id);
      let valor;
      if (temPreco(p)) {
        const t = p.preco * i.qtd; subtotal += t;
        valor = `${moeda(p.preco)} cada — ${moeda(t)}`;
      } else { semPreco++; valor = "valor a consultar"; }
      return `${n + 1}. *${p.nome}*\n   Quantidade: ${i.qtd}\n   Valor: ${valor}\n   ${urlAbsoluta(urlProduto(p))}`;
    });
    let msg = `Olá, ${C.nome}! ✨\nGostaria de finalizar este pedido pelo site:\n\n${linhas.join("\n\n")}\n\n`;
    msg += `Total de peças: ${Sacola.total()}\n`;
    if (subtotal > 0) msg += `*Total dos itens com valor confirmado: ${moeda(subtotal)}*\n`;
    if (semPreco > 0) msg += `${semPreco} ${semPreco === 1 ? "item" : "itens"} com valor a consultar.\n`;
    msg += `\nPoderia me ajudar com tamanhos, disponibilidade e formas de pagamento?`;
    return msg;
  }

  function mensagemPeca(p, qtd = 1) {
    return `Olá, ${C.nome}! ✨\nTenho interesse nesta peça:\n\n*${p.nome}*\nQuantidade: ${qtd}\nValor: ${temPreco(p) ? moeda(p.preco) + (qtd > 1 ? ` cada — total ${moeda(p.preco * qtd)}` : "") : "gostaria de consultar"}\n${urlAbsoluta(urlProduto(p))}\n\nPoderia me informar tamanhos e disponibilidade?`;
  }

  /* ---------------- Estrutura comum ---------------- */
  function montarEstrutura() {
    const pagina = document.body.dataset.pagina || "";
    const ativo = nome => pagina === nome ? ' class="ativo" aria-current="page"' : "";
    const links = `
      <a href="index.html"${ativo("inicio")}>Início</a>
      <a href="catalogo.html"${ativo("catalogo")}>Coleção</a>
      <a href="index.html#categorias">Categorias</a>
      <a href="index.html#sobre">A Marca</a>
      <a href="index.html#contato">Contato</a>`;

    const topo = document.createElement("div");
    topo.innerHTML = `
      <a class="sr-only" href="#conteudo">Ir para o conteúdo</a>
      <div class="topbar">Loja física e online<span class="so-desk"> · ${esc(C.endereco)}</span> · Atendimento ${esc(C.horario.toLowerCase())}</div>
      <header class="header" id="header">
        <div class="container header-inner">
          <button class="icone-btn abrir-menu" aria-label="Abrir menu" data-abrir="menu">${I.menu}</button>
          <a class="logo" href="index.html" aria-label="${esc(C.nome)} — página inicial"><img src="img/marca/logo-horizontal.png" alt="${esc(C.nome)}" width="640" height="139"></a>
          <nav class="nav" aria-label="Principal">${links}</nav>
          <div class="acoes">
            <button class="icone-btn" aria-label="Pesquisar" data-abrir="busca">${I.busca}</button>
            <button class="icone-btn" aria-label="Abrir sacola de compras" data-abrir="sacola">${I.sacola}<span class="contador" id="contador-sacola">0</span></button>
          </div>
        </div>
      </header>`;
    document.body.prepend(...topo.childNodes);

    const cats = [...SUBS, ...PRINCIPAIS.filter(k => k !== "conjuntos")].filter(k => PRODUTOS.some(p => naCategoria(p, k)));
    const extra = document.createElement("div");
    extra.innerHTML = `
      <div class="menu-movel" id="menu" aria-hidden="true">
        <div class="veu" data-fechar></div>
        <div class="painel" role="dialog" aria-label="Menu">
          <div class="topo"><img src="img/marca/logo-horizontal.png" alt="${esc(C.nome)}"><button class="icone-btn" aria-label="Fechar menu" data-fechar>${I.fechar}</button></div>
          <nav>${links}</nav>
          <div class="sub">${cats.map(k => `<a href="catalogo.html?categoria=${k}">${esc(CAT[k])}</a>`).join("")}</div>
          <div class="rodape-menu">
            <a href="${linkWhats(`Olá, ${C.nome}! Vim pelo site.`)}" target="_blank" rel="noopener">WhatsApp ${esc(C.whatsappExibicao)}</a><br>
            <a href="${C.instagram}" target="_blank" rel="noopener">Instagram ${esc(C.instagramUsuario)}</a><br>
            ${esc(C.horario)}
          </div>
        </div>
      </div>

      <div class="busca" id="busca" aria-hidden="true">
        <div class="veu" data-fechar></div>
        <div class="painel" role="dialog" aria-label="Pesquisar">
          <div class="container">
            <form action="catalogo.html" role="search">
              ${I.busca}
              <label class="sr-only" for="campo-busca">Pesquisar peças</label>
              <input id="campo-busca" name="busca" type="search" placeholder="O que você procura?" autocomplete="off">
              <button type="button" class="icone-btn" aria-label="Fechar pesquisa" data-fechar>${I.fechar}</button>
            </form>
            <div class="resultados" id="busca-resultados"></div>
            <p class="dica" id="busca-dica">Experimente: vestido, conjunto, alfaiataria, bordô, renda…</p>
          </div>
        </div>
      </div>

      <aside class="sacola" id="sacola" aria-hidden="true">
        <div class="veu" data-fechar></div>
        <div class="painel" role="dialog" aria-label="Sacola de compras">
          <div class="sacola-topo"><h2>Sacola <small id="sacola-qtd"></small></h2><button class="icone-btn" aria-label="Fechar sacola" data-fechar>${I.fechar}</button></div>
          <div class="sacola-itens" id="sacola-itens"></div>
          <div class="sacola-rodape" id="sacola-rodape"></div>
        </div>
      </aside>

      <div class="toast" id="toast" role="status" aria-live="polite"><span id="toast-texto"></span><button type="button" data-abrir="sacola">Ver sacola</button></div>

      <a class="whats-flutuante" href="${linkWhats(`Olá, ${C.nome}! Vim pelo site e gostaria de atendimento.`)}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">${I.whats}</a>

      <footer class="rodape">
        <div class="container">
          <div class="rodape-grade">
            <div>
              <a href="index.html" class="rodape-logo"><img src="img/marca/logo-wkpremium-sm.png" alt="${esc(C.nome)}" width="150" height="115" loading="lazy"></a>
              <p class="slogan">“${esc(C.slogan)}”</p>
            </div>
            <div>
              <h3>Visite a loja</h3>
              <ul>
                <li>${I.local}<a href="${C.mapa}" target="_blank" rel="noopener">${esc(C.endereco)}</a></li>
                <li>${I.relogio}<span>Atendimento ${esc(C.horario.toLowerCase())}</span></li>
                <li>${I.loja}<span>Loja física e online</span></li>
              </ul>
            </div>
            <div>
              <h3>Atendimento</h3>
              <ul>
                <li>${I.whats}<a href="${linkWhats(`Olá, ${C.nome}! Vim pelo site.`)}" target="_blank" rel="noopener">${esc(C.whatsappExibicao)}</a></li>
                <li>${I.insta}<a href="${C.instagram}" target="_blank" rel="noopener">${esc(C.instagramUsuario)}</a></li>
              </ul>
            </div>
            <div>
              <h3>Navegue</h3>
              <ul>
                <li><a href="catalogo.html">Coleção completa</a></li>
                ${cats.slice(0, 5).map(k => `<li><a href="catalogo.html?categoria=${k}">${esc(CAT[k])}</a></li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
        <div class="rodape-base">
          <span>© ${new Date().getFullYear()} ${esc(C.nome)}. Todos os direitos reservados.</span>
          <span class="credito">Code By F.</span>
        </div>
      </footer>`;
    document.body.append(...extra.childNodes);
  }

  /* ---------------- Painéis (menu, busca, sacola) ---------------- */
  let ultimoFoco = null;
  function abrir(id) {
    fecharTodos();
    const el = document.getElementById(id);
    if (!el) return;
    ultimoFoco = document.activeElement;
    el.classList.add("aberto");
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("travado");
    if (id === "busca") setTimeout(() => $("#campo-busca").focus(), 120);
    else setTimeout(() => { const b = $("[data-fechar].icone-btn", el); b && b.focus(); }, 120);
  }
  function fecharTodos() {
    let algum = false;
    $$(".menu-movel.aberto, .busca.aberto, .sacola.aberto").forEach(el => {
      el.classList.remove("aberto"); el.setAttribute("aria-hidden", "true"); algum = true;
    });
    if (!$(".lightbox.aberto")) document.body.classList.remove("travado");
    if (algum && ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }

  function eventosGerais() {
    document.addEventListener("click", e => {
      const a = e.target.closest("[data-abrir]");
      if (a) { e.preventDefault(); abrir(a.dataset.abrir); if (a.closest(".toast")) esconderToast(); return; }
      if (e.target.closest("[data-fechar]")) { e.preventDefault(); fecharTodos(); return; }
      const add = e.target.closest("[data-adicionar]");
      if (add) { e.preventDefault(); adicionarComAviso(add.dataset.adicionar, 1); return; }
      if (e.target.closest(".menu-movel nav a, .menu-movel .sub a")) fecharTodos();
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") fecharTodos(); });

    const header = $("#header");
    const rolar = () => header.classList.toggle("rolou", window.scrollY > 10);
    window.addEventListener("scroll", rolar, { passive: true }); rolar();

    // Busca ao vivo
    const campo = $("#campo-busca"), res = $("#busca-resultados"), dica = $("#busca-dica");
    campo.addEventListener("input", () => {
      const t = campo.value.trim();
      if (!t) { res.innerHTML = ""; dica.hidden = false; return; }
      const achados = buscar(t);
      dica.hidden = true;
      res.innerHTML = achados.length
        ? achados.slice(0, 6).map(p => `
          <a class="resultado" href="${urlProduto(p)}">
            <img src="${foto(p.fotos[0], true)}" alt="" loading="lazy">
            <span><strong>${esc(p.nome)}</strong><small>${esc(rotulo(p))} · ${temPreco(p) ? moeda(p.preco) : esc(C.textoSemPreco)}</small></span>
          </a>`).join("") + `<div class="ver-todos"><a class="link-ouro" href="catalogo.html?busca=${encodeURIComponent(t)}">Ver ${achados.length} ${achados.length === 1 ? "resultado" : "resultados"}</a></div>`
        : `<p class="dica">Nenhuma peça encontrada para “${esc(t)}”. Fale com a gente no <a class="link-ouro" href="${linkWhats(`Olá, ${C.nome}! Estou procurando: ${t}`)}" target="_blank" rel="noopener">WhatsApp</a>.</p>`;
    });

    // Sacola: delegação
    const lista = $("#sacola-itens");
    lista.addEventListener("click", e => {
      const b = e.target.closest("button[data-acao]");
      if (!b) return;
      const id = b.closest("[data-id]").dataset.id;
      const item = Sacola.ler().find(i => i.id === id);
      if (b.dataset.acao === "mais") Sacola.definir(id, (item ? item.qtd : 0) + 1);
      if (b.dataset.acao === "menos") Sacola.definir(id, Math.max(1, (item ? item.qtd : 1) - 1));
      if (b.dataset.acao === "remover") Sacola.remover(id);
    });
    lista.addEventListener("change", e => {
      const inp = e.target.closest("input");
      if (inp) Sacola.definir(inp.closest("[data-id]").dataset.id, Math.max(1, parseInt(inp.value, 10) || 1));
    });
    $("#sacola-rodape").addEventListener("click", e => {
      if (e.target.closest("#limpar-sacola")) {
        if (confirmarLimpeza()) Sacola.limpar();
      }
    });

    // Atualiza se a sacola mudar em outra aba
    window.addEventListener("storage", e => { if (e.key === C.chaveSacola) atualizarSacola(); });

    // Revelar ao rolar
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(ents => ents.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("visto"); io.unobserve(en.target); }
      }), { rootMargin: "0px 0px -8% 0px" });
      window.WK_observar = el => io.observe(el);
    } else {
      window.WK_observar = el => el.classList.add("visto");
    }
    $$(".revelar").forEach(el => window.WK_observar(el));
  }

  // Confirmação simples em dois toques (sem caixas de diálogo do navegador)
  let limparPendente = 0;
  function confirmarLimpeza() {
    const b = $("#limpar-sacola");
    if (Date.now() - limparPendente < 3000) { limparPendente = 0; return true; }
    limparPendente = Date.now();
    b.textContent = "Toque de novo para confirmar";
    setTimeout(() => { if (b.isConnected) b.textContent = "Esvaziar sacola"; }, 3000);
    return false;
  }

  function atualizarSacola() {
    const itens = Sacola.ler();
    const total = itens.reduce((s, i) => s + i.qtd, 0);
    const cont = $("#contador-sacola");
    if (cont) { cont.textContent = total; cont.classList.toggle("ativo", total > 0); }
    const lista = $("#sacola-itens"), rodape = $("#sacola-rodape"), qtd = $("#sacola-qtd");
    if (!lista) return;
    qtd.textContent = total ? `(${total} ${total === 1 ? "peça" : "peças"})` : "";

    if (!itens.length) {
      lista.innerHTML = `<div class="sacola-vazia">${I.sacola}<h3>Sua sacola está vazia</h3><p>Descubra peças pensadas para você.</p><a class="btn btn-escuro" href="catalogo.html">Explorar coleção</a></div>`;
      rodape.hidden = true;
      return;
    }
    rodape.hidden = false;
    let subtotal = 0, semPreco = 0;
    lista.innerHTML = itens.map(i => {
      const p = porId(i.id);
      if (temPreco(p)) subtotal += p.preco * i.qtd; else semPreco += 1;
      return `
      <div class="item" data-id="${esc(p.id)}">
        <a href="${urlProduto(p)}"><img src="${foto(p.fotos[0], true)}" alt="${esc(p.nome)}" loading="lazy"></a>
        <div>
          <a class="item-nome" href="${urlProduto(p)}">${esc(p.nome)}</a>
          ${temPreco(p) ? `<span class="preco">${moeda(p.preco)}${i.qtd > 1 ? ` <small style="color:var(--cinza);font-weight:400">· ${moeda(p.preco * i.qtd)}</small>` : ""}</span>` : `<span class="preco consulta">${esc(C.textoSemPreco)}</span>`}
          <div class="item-acoes">
            <div class="qtd" aria-label="Quantidade">
              <button type="button" data-acao="menos" aria-label="Diminuir quantidade">−</button>
              <input type="number" min="1" max="99" value="${i.qtd}" aria-label="Quantidade de ${esc(p.nome)}">
              <button type="button" data-acao="mais" aria-label="Aumentar quantidade">+</button>
            </div>
            <button type="button" class="remover" data-acao="remover">Remover</button>
          </div>
        </div>
      </div>`;
    }).join("");

    rodape.innerHTML = `
      <div class="linha-total"><span>Subtotal${semPreco && semPreco < itens.length ? " (valores confirmados)" : ""}</span><strong>${semPreco === itens.length ? "A consultar" : moeda(subtotal)}</strong></div>
      <p class="nota-sacola">${semPreco === itens.length ? "Os valores destas peças são informados pelo WhatsApp. " : semPreco ? `${semPreco} ${semPreco === 1 ? "peça está" : "peças estão"} com valor a consultar e não ${semPreco === 1 ? "entra" : "entram"} no subtotal. ` : ""}Tamanhos, disponibilidade e pagamento são combinados no atendimento pelo WhatsApp.</p>
      <a class="btn btn-ouro btn-bloco" href="${linkWhats(mensagemPedido())}" target="_blank" rel="noopener">${I.whats} Finalizar pelo WhatsApp</a>
      <a class="btn btn-contorno btn-bloco" href="catalogo.html">Continuar comprando</a>
      <button type="button" class="limpar" id="limpar-sacola">Esvaziar sacola</button>`;
  }

  /* ---------------- Aviso (toast) ---------------- */
  let toastTimer;
  function mostrarToast(texto) {
    const t = $("#toast");
    $("#toast-texto").textContent = texto;
    t.classList.add("visivel");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(esconderToast, 3200);
  }
  function esconderToast() { $("#toast").classList.remove("visivel"); }

  function adicionarComAviso(id, qtd) {
    const p = porId(id);
    if (!p) return;
    Sacola.adicionar(id, qtd);
    mostrarToast(`${qtd > 1 ? qtd + "× " : ""}${p.nome} na sacola`);
  }

  /* ---------------- Card de produto ---------------- */
  function cardHTML(p, i = 0) {
    const segunda = p.fotos[1];
    return `
    <article class="card" style="animation-delay:${Math.min(i, 12) * 45}ms">
      <a class="card-foto" href="${urlProduto(p)}" aria-label="${esc(p.nome)}">
        <img src="${foto(p.fotos[0], true)}" srcset="${foto(p.fotos[0], true)} 480w, ${foto(p.fotos[0])} 960w" sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw" alt="${esc(p.nome)}" loading="lazy" decoding="async">
        ${segunda ? `<img class="alt" src="${foto(segunda, true)}" alt="" loading="lazy" decoding="async">` : ""}
        ${p.fotos.length > 1 ? `<span class="card-selo">${p.fotos.length} fotos</span>` : ""}
      </a>
      <div class="card-info">
        <span class="card-cat">${esc(rotulo(p))}</span>
        <h3 class="card-nome"><a href="${urlProduto(p)}">${esc(p.nome)}</a></h3>
        ${precoHTML(p)}
        <div class="card-botoes">
          <a class="btn btn-escuro" href="${linkWhats(mensagemPeca(p))}" target="_blank" rel="noopener">Comprar</a>
          <button type="button" class="btn btn-contorno" data-adicionar="${esc(p.id)}">+ Sacola</button>
        </div>
      </div>
    </article>`;
  }

  /* ---------------- API pública para as páginas ---------------- */
  window.WK = { C, CAT, SUB, SUBS, PRINCIPAIS, rotulo, naCategoria, PRODUTOS, I, $, $$, esc, normal, temPreco, moeda, precoHTML, foto, porId, urlProduto, linkWhats, buscar, Sacola, cardHTML, mensagemPeca, adicionarComAviso, abrir };

  montarEstrutura();
  eventosGerais();
  atualizarSacola();
})();
