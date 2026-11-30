/* Construtora Senger — Portfólio Comercial v68 */
(() => {
  "use strict";

  const source = window.SENGER || {};
  const storage = {
    memory: new Map(),
    get(key, fallback = null) {
      try {
        const value = window.localStorage.getItem(key);
        return value === null ? fallback : value;
      } catch (_) {
        return this.memory.has(key) ? this.memory.get(key) : fallback;
      }
    },
    set(key, value) {
      const normalized = String(value);
      try { window.localStorage.setItem(key, normalized); } catch (_) { this.memory.set(key, normalized); }
    },
  };
  const META = source.META || {};
  const EMPREENDIMENTOS = (source.EMPREENDIMENTOS || []).filter((emp) => emp.confirmado !== false);
  const LOCAIS = source.LOCAIS || {};

  const APP_VERSION = (() => {
    const src = document.currentScript?.src || "";
    const match = src.match(/[?&]v=([^&]+)/);
    return match ? `v${match[1]}` : "—";
  })();

  // v105 — condicao de pagamento nao e mais texto solto por empreendimento. Sao duas,
  // e quem manda e a etapa da obra: na planta, o saldo e direto com a construtora;
  // pronto, o saldo e financiado no banco. "Outros Imoveis" fica de fora — la cada
  // imovel tem a sua propria negociacao.
  function condicoesDe(emp) {
    if (!emp || emp.id === "outros") return "";
    return emp.status === "pronto"
      ? "Entrada + financiamento bancário"
      : "Entrada + saldo direto com a construtora";
  }

  // v105 — assinatura do corretor. Fica salva no aparelho de quem usa e entra no fim
  // de toda mensagem e de todo PDF: o cliente que recebe sabe para quem ligar de volta.
  const CORRETOR_CAMPOS = ["nome", "fone", "creci"];

  function corretorDados() {
    const dados = {};
    CORRETOR_CAMPOS.forEach((campo) => { dados[campo] = storage.get(`senger-corretor-${campo}`, "").trim(); });
    return dados;
  }

  function assinaturaTexto() {
    const { nome, fone, creci } = corretorDados();
    if (!nome && !fone) return "";
    const quem = [nome, creci].filter(Boolean).join(" · ");
    return [quem, fone].filter(Boolean).join(" — ");
  }

  // v160 — quem manda o link vai DENTRO dele. Os dados do corretor ficam salvos
  // no aparelho dele; a pagina que o cliente abre e a mesma, so que rodando no
  // aparelho do CLIENTE, que nao sabe quem enviou. Entao nome, WhatsApp e CRECI
  // viajam no proprio endereco (c=, w=, cr=) e viram o botao "Falar com..." la
  // na ponta. Antes disso o unico telefone da pagina do cliente era o da
  // construtora, no rodape: quem trabalhou o atendimento ficava de fora.
  function corretorQuery() {
    const { nome, fone, creci } = corretorDados();
    const digitos = String(fone || "").replace(/\D/g, "");
    // Sem telefone nao ha para onde mandar o cliente — o link segue limpo.
    if (!digitos) return "";
    const partes = [`w=${digitos}`];
    if (nome) partes.push(`c=${encodeURIComponent(nome)}`);
    if (creci) partes.push(`cr=${encodeURIComponent(creci)}`);
    return partes.join("&");
  }

  const comCorretor = (query = "") => [query, corretorQuery()].filter(Boolean).join("&");

  // Link enviado sem o WhatsApp preenchido chega ao cliente sem o botao de
  // resposta. Avisa uma vez por uso do app, sem atrapalhar quem ja preencheu.
  let avisouSemContato = false;
  function avisarSemContato() {
    if (avisouSemContato || corretorQuery()) return;
    avisouSemContato = true;
    showToast("Preencha 'Meu contato' para o cliente conseguir te chamar.");
  }

  // v160 — os numeros de uso do aparelho. O site e um arquivo estatico no
  // GitHub Pages: nao ha servidor para onde mandar nada, e o que o cliente faz
  // no link dele acontece no aparelho DELE, longe daqui. Entao o que da para
  // saber com honestidade e o que ESTE aparelho fez: quais empreendimentos o
  // corretor abriu, quantas vezes enviou imovel ao cliente e quantos PDFs
  // gerou.
  //
  // v162 — a gravacao acontece aqui, mas quem MOSTRA e o painel administrativo.
  // O site nao tem tela nenhuma para isso: movimento e assunto do dono, e o
  // portfolio e uma pagina aberta, que qualquer um alcanca. Painel e site vivem
  // no mesmo endereco, entao o painel le esta mesma chave.
  const USO_CHAVE = "senger-uso";
  const USO_MESES = 6;

  const mesDe = (data = new Date()) => `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, "0")}`;

  function usoLer() {
    try {
      const bruto = JSON.parse(storage.get(USO_CHAVE, "{}")) || {};
      return {
        desde: bruto.desde || new Date().toISOString().slice(0, 10),
        emp: bruto.emp && typeof bruto.emp === "object" ? bruto.emp : {},
        meses: bruto.meses && typeof bruto.meses === "object" ? bruto.meses : {},
      };
    } catch (_) {
      return { desde: new Date().toISOString().slice(0, 10), emp: {}, meses: {} };
    }
  }

  function registrar(tipo, empId = "") {
    // No link do cliente nao se registra nada: quem esta ali nao e a equipe.
    if (CLIENT_MODE) return;
    const uso = usoLer();
    const mes = mesDe();
    if (empId) {
      uso.emp[empId] = uso.emp[empId] || {};
      uso.emp[empId][tipo] = (uso.emp[empId][tipo] || 0) + 1;
    }
    uso.meses[mes] = uso.meses[mes] || {};
    uso.meses[mes][tipo] = (uso.meses[mes][tipo] || 0) + 1;
    // Guarda so os ultimos meses: o registro serve para acompanhar o movimento,
    // nao para virar arquivo morto no aparelho.
    Object.keys(uso.meses).sort().slice(0, -USO_MESES).forEach((velho) => delete uso.meses[velho]);
    storage.set(USO_CHAVE, JSON.stringify(uso));
  }

  // Numero de WhatsApp com o codigo do pais. O corretor digita "(54) 99901-3331";
  // o wa.me precisa de 5554999013331.
  function waHref(fone, texto = "") {
    let n = String(fone || "").replace(/\D/g, "");
    if (!n) return "";
    if (n.length <= 11) n = `55${n}`;
    return `https://wa.me/${n}${texto ? `?text=${encodeURIComponent(texto)}` : ""}`;
  }

  // v105 — dormitorios da tipologia, para o filtro do portfolio. "2 dormitorios (1 suite)"
  // vale 2; quando o tipo so fala em suites ("3 suites + lavabo"), elas sao os dormitorios.
  // Sala comercial nao tem dormitorio.
  function dormitoriosDe(tipo = "") {
    const texto = String(tipo);
    const dormitorios = texto.match(/(\d+)\s*dormit/i);
    if (dormitorios) return Number(dormitorios[1]);
    const suites = texto.match(/(\d+)\s*su[ií]te/i);
    return suites ? Number(suites[1]) : null;
  }

  const CATEGORY_LABELS = {
    todos: "Todos",
    residencial: "Residencial",
    comercial: "Comercial",
    terreno: "Terrenos",
    outros: "Outros",
  };

  const STATUS_LABELS = {
    disponivel: "Disponível",
    alugado: "Alugado",
    vendido: "Vendido",
  };

  const state = {
    query: "",
    city: "todos",
    stage: "todos",
    rooms: "todos",
    price: "todos",
    sort: "destaque",
    // v160 — "predios" (a vitrine de sempre) ou "unidades" (a lista de
    // apartamentos de varios predios lado a lado). O cliente pergunta em
    // apartamento; ate agora a unica resposta possivel era em predio.
    // v405 — o alternador saiu a pedido do dono ("tem que entrar no
    // empreendimento pra ver as unidades"); a vitrine e sempre por predio,
    // mesmo para quem tinha deixado "Unidades" guardado no aparelho.
    view: "predios",
    // Unidade que o corretor abriu pela lista: a ficha do empreendimento rola
    // ate ela e a destaca, do mesmo jeito que o link ?u= faz para o cliente.
    foco: null,
    selected: new Set(JSON.parse(storage.get("senger-selection", "[]"))),
    // Empreendimentos marcados para a lista enviada ao cliente. Vazio = todos os filtrados.
    picks: new Set(JSON.parse(storage.get("senger-picks", "[]"))),
  };

  // Link enviado ao cliente (?cliente): a pagina fica travada no empreendimento
  // aberto, sem voltar ao portfolio nem botoes internos da equipe.
  const CLIENT_MODE = new URLSearchParams(location.search).has("cliente");
  const clientLockHash = CLIENT_MODE ? location.hash : "";
  // v90 — link de LISTA (?cliente&lista=id1,id2,...): a home vira a vitrine do cliente com SO
  // esses empreendimentos (cada um com a sua foto), navegando entre eles e mais nada. Substitui
  // o envio da lista como texto: o WhatsApp so mostra UMA imagem de previa por mensagem, entao
  // o texto antigo saia com a foto do primeiro empreendimento e os demais "pelados" — confuso.
  // v94 — link de SELECAO DE UNIDADES (?cliente&sel=emp~cod,emp~cod,...): o cliente ve so as
  // unidades escolhidas, de um ou de varios empreendimentos. Cada pedaco e "empId~codigo"
  // (o ~ separa, porque codigo pode ter hifen). E o mesmo tratamento do ?u= de uma unidade,
  // agora valendo pra selecao inteira do carrinho.
  const CLIENT_SEL = (() => {
    if (!CLIENT_MODE) return null;
    const raw = String(new URLSearchParams(location.search).get("sel") || "").trim();
    if (!raw) return null;
    const porEmp = new Map();
    raw.split(",").map((s) => s.trim()).filter(Boolean).forEach((par) => {
      const corte = par.indexOf("~");
      if (corte < 1) return;
      const empId = par.slice(0, corte);
      const code = par.slice(corte + 1);
      if (!code) return;
      if (!porEmp.has(empId)) porEmp.set(empId, new Set());
      // v382 — sem diferenca de maiuscula: o nome de um imovel avulso pode mudar
      // de caixa ("Terreno Bairro" -> "Terreno bairro") e o link ja enviado segue valendo.
      porEmp.get(empId).add(code.toLowerCase());
    });
    return porEmp.size ? porEmp : null;
  })();

  // O corretor que enviou o link, lido do endereco. So existe no modo cliente.
  const CORRETOR_DO_LINK = (() => {
    if (!CLIENT_MODE) return null;
    const params = new URLSearchParams(location.search);
    const fone = String(params.get("w") || "").replace(/\D/g, "");
    if (!fone) return null;
    return {
      fone,
      nome: String(params.get("c") || "").trim(),
      creci: String(params.get("cr") || "").trim(),
    };
  })();

  const CLIENT_LIST_IDS = (() => {
    if (!CLIENT_MODE) return null;
    const raw = String(new URLSearchParams(location.search).get("lista") || "").trim();
    // Sem lista= mas com sel=: a vitrine mostra os empreendimentos das unidades escolhidas.
    if (!raw) return CLIENT_SEL ? [...CLIENT_SEL.keys()] : null;
    const ids = raw.split(",").map((s) => s.trim()).filter(Boolean);
    return ids.length ? ids : null;
  })();

  const itemMap = new Map();
  const enterpriseItems = new Map();

  const money = (value) => {
    if (!Number.isFinite(Number(value)) || Number(value) <= 0) return "Sob consulta";
    return Number(value).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0,
    });
  };

  const escapeHtml = (text = "") => String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const normalizeText = (text = "") => String(text)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  const unique = (values) => [...new Set(values.filter(Boolean))];

  // v160 — o codigo da unidade vira pedaco de endereco: "701 B" -> "701-b".
  // Tem que dar exatamente o mesmo resultado do slug() do tools/gerar-pontes.js,
  // senao o link enviado aponta para uma ponte que nao existe.
  const codigoSlug = (texto) => String(texto || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  // A construtora nao reserva unidade: os status sao disponivel, alugado e vendido.
  // Alugado continua na oferta — e o produto pronto para o investidor, que compra
  // com o inquilino dentro. So o vendido sai da vitrine.
  const isMarketable = (status) => (status || "disponivel") !== "vendido";
  const safeUrl = (url) => /^https?:\/\//i.test(url || "") ? url : `https://${url}`;

  // v509 — foto NAO leva mais a versao do site no endereco. Com o "?v=508"
  // cada publicacao mudava o endereco de todas as fotos, e o navegador as
  // baixava de novo do zero (o dono: "pq demora pra carregar as imagens das
  // capas?"). Foto nova entra sempre com nome novo (galeria, planta e, desde
  // a v509, a capa levam carimbo de hora), entao o nome ja basta. Seguem com
  // a versao: PDF, video e as previas do link (assets/preview/), que o painel
  // regrava com o mesmo nome.
  const assetUrl = (path) => {
    if (!path) return path;
    if (/^(https?:|data:|blob:)/i.test(path)) return path;
    const semQuery = path.split(/[?#]/)[0];
    if (/\.(webp|jpe?g|png|gif|svg)$/i.test(semQuery) && !/^assets\/preview\//.test(semQuery)) return path;
    const sep = path.includes("?") ? "&" : "?";
    return `${path}${sep}v=${APP_VERSION.replace(/^v/, "")}`;
  };

  // v166 — cada empreendimento pode ter um video oficial. O cadastro aceita
  // YouTube, Vimeo e arquivo direto (MP4/WebM/Ogg). Link de outra plataforma
  // continua util: aparece como botao para abrir o video em uma nova aba.
  function videoDoEmp(valor) {
    const bruto = String(valor || "").trim();
    if (!bruto) return null;
    const completo = /^https?:\/\//i.test(bruto) ? bruto : (/^[\w.-]+\.[a-z]{2,}\//i.test(bruto) ? safeUrl(bruto) : bruto);
    try {
      const url = new URL(completo, location.href);
      const host = url.hostname.replace(/^www\./, "").toLowerCase();
      let id = "";
      if (host === "youtu.be") id = url.pathname.split("/").filter(Boolean)[0] || "";
      if (/^(youtube\.com|m\.youtube\.com|youtube-nocookie\.com)$/.test(host)) {
        id = url.searchParams.get("v") || (url.pathname.match(/\/(?:shorts|embed)\/([^/?#]+)/) || [])[1] || "";
      }
      if (id) return { tipo: "embed", src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` };
      if (host === "vimeo.com" || host.endsWith(".vimeo.com")) {
        const vimeoId = (url.pathname.match(/\/(?:video\/)?(\d+)/) || [])[1];
        if (vimeoId) return { tipo: "embed", src: `https://player.vimeo.com/video/${vimeoId}` };
      }
      if (/\.(mp4|webm|ogg)(?:$|[?#])/i.test(url.pathname + url.search)) return { tipo: "arquivo", src: assetUrl(completo) };
      return { tipo: "link", src: /^https?:\/\//i.test(completo) ? completo : assetUrl(completo) };
    } catch (e) {
      if (/\.(mp4|webm|ogg)(?:$|[?#])/i.test(bruto)) return { tipo: "arquivo", src: assetUrl(bruto) };
      return { tipo: "link", src: bruto };
    }
  }

  // v377 — até 3 vídeos por empreendimento (campos video, video2 e video3),
  // sempre centralizados: com 1, 2 ou 3 o grupo se centraliza, sem sobrar vão.
  function videosDoEmp(emp) {
    return ["video", "video2", "video3"].map((campo) => videoDoEmp(emp[campo])).filter(Boolean);
  }

  function renderVideoEmp(emp) {
    const videos = videosDoEmp(emp);
    if (!videos.length) return "";
    const midias = videos.map((video, i) => {
      const titulo = videos.length > 1 ? `Vídeo ${i + 1} · ${emp.nome}` : `Vídeo ${emp.nome}`;
      return video.tipo === "embed"
        ? `<div class="video-frame"><iframe src="${escapeHtml(video.src)}" title="${escapeHtml(titulo)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>`
        : video.tipo === "arquivo"
          ? `<div class="video-frame"><video controls preload="metadata" playsinline onloadedmetadata="this.parentNode.classList.toggle('vertical', this.videoHeight > this.videoWidth)" src="${escapeHtml(video.src)}">Seu navegador não conseguiu reproduzir este vídeo.</video></div>`
          : `<a class="button button-outline" href="${escapeHtml(video.src)}" target="_blank" rel="noopener">Abrir vídeo</a>`;
    }).join("");
    return `<section class="content-section video-section" data-video-section>
      <div class="section-title-row"><h2>${videos.length > 1 ? "Vídeos do empreendimento" : "Vídeo do empreendimento"}</h2><p>Apresentação oficial</p></div>
      <div class="video-lista" data-n="${videos.length}">${midias}</div>
    </section>`;
  }

  // Aviso obrigatorio nas fotos: o estoque cadastrado e o predio inteiro, entao
  // ha foto de unidade que ja foi vendida. Aparece na pagina, no PDF impresso e
  // dentro do visor em tela cheia.
  const AVISO_FOTOS = "As imagens são meramente ilustrativas e podem mostrar unidades já vendidas.";

  // ---------------- imagem em tela cheia ----------------
  // Mapa de loteamento e planta baixa nao se leem no tamanho do cartao. Aqui a
  // imagem abre inteira sobre fundo escuro, com um passo de zoom (o dobro, com
  // rolagem para percorrer) e o link do arquivo original, de onde o cliente
  // salva ou imprime em PDF.
  const visor = { itens: [], indice: 0, aberto: false, caixa: null };

  function montarVisor() {
    if (visor.caixa) return visor.caixa;
    const caixa = document.getElementById("lightbox");
    if (!caixa) return null;
    visor.caixa = caixa;
    visor.palco = document.getElementById("lightbox-stage");
    visor.imagem = document.getElementById("lightbox-image");
    visor.legenda = document.getElementById("lightbox-caption");
    visor.contador = document.getElementById("lightbox-counter");
    visor.arquivo = document.getElementById("lightbox-file");
    visor.recado = document.getElementById("lightbox-note");
    visor.botaoZoom = document.getElementById("lightbox-zoom");
    visor.anterior = document.getElementById("lightbox-prev");
    visor.proximo = document.getElementById("lightbox-next");
    return caixa;
  }

  function aproximarVisor(ligado, ponto) {
    const palco = visor.palco;
    palco.classList.toggle("zoom", ligado);
    visor.botaoZoom.textContent = ligado ? "Afastar" : "Aproximar";
    if (!ligado) { palco.scrollTo(0, 0); return; }
    // Deixa o ponto tocado no meio da tela, senao o zoom cai sempre no canto.
    requestAnimationFrame(() => {
      const x = ponto ? ponto.x : 0.5;
      const y = ponto ? ponto.y : 0.5;
      palco.scrollLeft = x * palco.scrollWidth - palco.clientWidth / 2;
      palco.scrollTop = y * palco.scrollHeight - palco.clientHeight / 2;
    });
  }

  function mostrarNoVisor(indice) {
    const item = visor.itens[indice];
    if (!item) return;
    visor.indice = indice;
    aproximarVisor(false);
    visor.imagem.src = item.pronta || assetUrl(item.src);
    visor.imagem.alt = item.legenda || "";
    visor.legenda.textContent = item.legenda || "";
    visor.arquivo.href = assetUrl(item.src);
    const varias = visor.itens.length > 1;
    visor.contador.textContent = varias ? `${indice + 1} / ${visor.itens.length}` : "";
    visor.anterior.hidden = !varias;
    visor.proximo.hidden = !varias;
  }

  function abrirVisor(itens, indice, recado, emPe) {
    if (!montarVisor()) return;
    // v477 — modelo C, escolha do dono: as fotos da galeria abrem todas em pe,
    // do mesmo tamanho (a deitada perde as laterais). Planta e mapa, nao.
    visor.palco.classList.toggle("em-pe", !!emPe);
    visor.itens = (itens || []).filter((item) => item && item.src);
    if (!visor.itens.length) return;
    visor.recado.textContent = recado || "";
    const inicio = Math.min(Math.max(Number(indice) || 0, 0), visor.itens.length - 1);
    mostrarNoVisor(inicio);
    visor.caixa.classList.add("open");
    visor.caixa.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    visor.aberto = true;
  }

  function fecharVisor() {
    if (!visor.aberto) return;
    aproximarVisor(false);
    visor.caixa.classList.remove("open");
    visor.caixa.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    visor.aberto = false;
  }

  function andarVisor(passo) {
    if (visor.itens.length < 2) return;
    mostrarNoVisor((visor.indice + passo + visor.itens.length) % visor.itens.length);
  }

  function bindVisor() {
    if (!montarVisor()) return;
    visor.caixa.querySelectorAll("[data-close-lightbox]").forEach((el) => el.addEventListener("click", fecharVisor));
    visor.anterior.addEventListener("click", () => andarVisor(-1));
    visor.proximo.addEventListener("click", () => andarVisor(1));
    visor.botaoZoom.addEventListener("click", () => aproximarVisor(!visor.palco.classList.contains("zoom")));
    visor.imagem.addEventListener("click", (event) => {
      const perto = visor.palco.classList.contains("zoom");
      const area = visor.imagem.getBoundingClientRect();
      aproximarVisor(!perto, { x: (event.clientX - area.left) / area.width, y: (event.clientY - area.top) / area.height });
    });
    document.addEventListener("keydown", (event) => {
      if (!visor.aberto) return;
      if (event.key === "Escape") fecharVisor();
      else if (event.key === "ArrowLeft") andarVisor(-1);
      else if (event.key === "ArrowRight") andarVisor(1);
    });
    // No celular, arrastar o dedo troca de imagem — menos quando esta
    // aproximado, que ai o arrasto serve para percorrer a imagem.
    let toqueX = null;
    visor.palco.addEventListener("touchstart", (event) => {
      toqueX = event.touches.length === 1 ? event.touches[0].clientX : null;
    }, { passive: true });
    visor.palco.addEventListener("touchend", (event) => {
      if (toqueX === null || visor.palco.classList.contains("zoom")) { toqueX = null; return; }
      const arrasto = (event.changedTouches[0] ? event.changedTouches[0].clientX : toqueX) - toqueX;
      if (Math.abs(arrasto) > 60) andarVisor(arrasto < 0 ? 1 : -1);
      toqueX = null;
    }, { passive: true });
  }

  // Abre o visor no clique e tambem pelo teclado (o alvo e uma div com role
  // de botao, entao Enter e espaco precisam funcionar na mao).
  function ligarAberturaDoVisor(alvo, pegarItens, pegarIndice, recado) {
    if (!alvo) return;
    const abrir = () => abrirVisor(pegarItens(), pegarIndice(), recado);
    alvo.addEventListener("click", abrir);
    alvo.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); abrir(); }
    });
  }

  function itemLabel(item) {
    if (item.kind === "unit") {
      const prefix = item.emp.categoria === "comercial" ? "Sala" : "Apto";
      return /^\d/.test(String(item.code)) ? `${prefix} ${item.code}` : String(item.code);
    }
    if (item.kind === "land") return `Quadra ${item.quadra} · Lote ${item.numero}`;
    return item.nome;
  }

  // v113 — unidade vendida sai da lista do site: o cliente nao ve, nao conta e nao
  // entra em PDF nem em mensagem. Ela continua no data.js para o painel
  // administrativo saber o tamanho real do estoque e para a venda poder ser
  // desfeita (basta voltar o status para "disponivel"). Decisao do dono, na mesma
  // linha da v107: o que sobrou do estoque nao se mostra para o cliente.
  const vendida = (status) => (status || "disponivel") === "vendido";

  // v251 — a garagem de cada unidade sai da MESMA regra que o painel usa para
  // conferir as vagas (emp.vagasPorTipologia): o rotulo de estoque diz quantos
  // box aquela tipologia leva. O site deixa de ter um texto solto por grupo,
  // que nao tinha como estar certo quando a tipologia mistura dois rotulos —
  // na Casa Suspensa de 3 suites o 401/402 leva 1 box duplo e o 1301/1302 leva
  // 1 box duplo + 1 box simples. O campo `garagem` do grupo continua valendo
  // como ultimo recurso, para quem nao tem regra cadastrada.
  function textoDeBox(duplo, simples) {
    return [duplo ? `${duplo} box duplo${duplo > 1 ? "s" : ""}` : "", simples ? `${simples} box simples` : ""]
      .filter(Boolean)
      .join(" + ");
  }

  function garagemDaUnidade(emp, group, unit) {
    // Uma unidade pode dizer a sua garagem por escrito; fora isso, manda a regra.
    if (unit && unit.garagem !== undefined) return textoDaGaragem(String(unit.garagem));
    const regra = (emp.vagasPorTipologia || {})[(unit && unit.estoque) || group.estoque || group.tipo];
    return textoDaGaragem((regra ? textoDeBox(regra.duplo || 0, regra.simples || 0) : "") || group.garagem || "");
  }

  // v450 — pedido do dono: o apartamento com um box simples so diz "1 box de
  // garagem", sem o "simples", em todo o site. "1 box duplo" e a garagem
  // composta ("1 box duplo + 1 box simples") ficam como estao.
  function textoDaGaragem(texto) {
    return /^1 box simples$/i.test(texto.trim()) ? "1 box de garagem" : texto;
  }

  // A garagem do quadro: so existe quando todas as unidades dele levam a mesma.
  // Misturou, cada linha mostra a sua.
  function garagemComum(units) {
    const escritas = [...new Set(units.map((it) => String(it.garage || "").trim()))];
    return escritas.length === 1 ? escritas[0] : "";
  }

  function buildInventory() {
    EMPREENDIMENTOS.forEach((emp) => {
      const items = [];

      (emp.grupos || []).forEach((group, groupIndex) => {
        (group.unidades || []).forEach((unit, unitIndex) => {
          if (vendida(unit.status)) return;
          const item = {
            key: `${emp.id}:unit:${groupIndex}:${unitIndex}`,
            kind: "unit",
            emp,
            group,
            code: unit.apto,
            price: Number(unit.preco) || 0,
            status: unit.status || "disponivel",
            area: unit.areaUnit || group.area || "",
            garage: garagemDaUnidade(emp, group, unit),
            tags: unit.tags || [],
            notes: unit.obs || group.obs || "",
            // v485 — forma de pagamento propria da unidade (so o Quality 802A
            // tem): vale so na mensagem do envio; o resto segue condicoesDe.
            pagamento: unit.pagamento || "",
            // v96 — planta propria da unidade (ex.: Casa Suspensa tem uma por apto);
            // sem ela, vale a planta da tipologia.
            planta: unit.planta || group.planta || "",
            // v163 — tipologia sem planta a mostrar: o recado entra no lugar
            // dela, em vez de o cliente ver as plantas das outras tipologias.
            plantaNota: unit.plantaNota || group.plantaNota || "",
          };
          items.push(item);
          itemMap.set(item.key, item);
        });
      });

      (emp.terrenos || []).forEach((land, index) => {
        if (vendida(land.status)) return;
        const item = {
          key: `${emp.id}:land:${index}`,
          kind: "land",
          emp,
          code: `${land.quadra}-${land.numero}`,
          quadra: land.quadra,
          numero: land.numero,
          lote: land.lote || emp.nome,
          rua: land.rua || "",
          price: Number(land.preco) || 0,
          status: land.status || "disponivel",
          area: land.area ? `${Number(land.area).toLocaleString("pt-BR")} m²` : "",
          garage: "",
          tags: [],
          notes: "",
        };
        items.push(item);
        itemMap.set(item.key, item);
      });

      (emp.outros || []).forEach((other, index) => {
        if (vendida(other.status)) return;
        const item = {
          key: `${emp.id}:other:${index}`,
          kind: "other",
          emp,
          code: other.nome,
          nome: other.nome,
          local: other.local || "",
          description: other.descricao || "",
          price: Number(other.preco) || 0,
          pricePrefix: other.precoPrefixo || "",
          status: other.status || "disponivel",
          area: other.area || "",
          garage: other.garagem || "",
          tags: [],
          notes: other.obs || "",
          // v500 — fotos do proprio imovel avulso (Outros): aparecem na ficha
          // dele, no lugar da galeria do grupo.
          fotos: Array.isArray(other.fotos) ? other.fotos.filter((f) => f && f.src) : [],
          capa: other.capa || "",
          // v504 — o link do Google Maps do proprio imovel avulso.
          mapsUrl: other.mapsUrl || "",
          // v507 — [latitude, longitude] do pino exato, para o mapa da ficha.
          coordenadas: Array.isArray(other.coordenadas) && other.coordenadas.length === 2 ? other.coordenadas.map(Number) : null,
        };
        items.push(item);
        itemMap.set(item.key, item);
      });

      enterpriseItems.set(emp.id, items);
    });

    empSearchCache.clear();
    itemSearchCache.clear();
    state.selected = new Set([...state.selected].filter((key) => itemMap.has(key)));
    saveSelection();
  }

  function itemsFor(emp) {
    return enterpriseItems.get(emp.id) || [];
  }

  function marketableItems(emp) {
    return itemsFor(emp).filter((item) => isMarketable(item.status));
  }

  // v495 — a cidade de "Outros imoveis" sai dos imoveis que ainda estao a
  // venda, nao do texto fixo do cadastro: o Residencial Gabro (Santa Maria)
  // foi vendido e o cartao seguia dizendo "Santa Maria/RS". Pedido do dono,
  // 12/11/2026. Cada item diz onde fica em `local` ("Centro de Santa
  // Maria/RS", "Nao-Me-Toque/RS"); daqui sai so "Cidade/UF", sem repetir, na
  // ordem dos itens. Os outros empreendimentos seguem com `emp.cidade`.
  function cidadeDoLocal(local) {
    const m = String(local || "").match(/([^\/,]+\/[A-Z]{2})\s*$/);
    return m ? m[1].replace(/^.*\bde\s+/i, "").trim() : "";
  }

  function cidadeDe(emp) {
    if (!emp) return "";
    if (emp.id !== "outros" || !(emp.outros || []).length) return emp.cidade || "";
    const cidades = unique(marketableItems(emp).map((item) => cidadeDoLocal(item.local)).filter(Boolean));
    return cidades.length ? cidades.join(" · ") : (emp.cidade || "");
  }

  function minPrice(emp) {
    const priced = marketableItems(emp).map((item) => item.price).filter((price) => price > 0);
    return priced.length ? Math.min(...priced) : 0;
  }

  function maxPrice(emp) {
    const priced = marketableItems(emp).map((item) => item.price).filter((price) => price > 0);
    return priced.length ? Math.max(...priced) : 0;
  }

  function mediaFor(emp) {
    const media = [];
    if (emp.hero) media.push({ src: emp.hero, legenda: emp.nome });
    (emp.galeria || []).forEach((item) => {
      if (item?.src && !media.some((current) => current.src === item.src)) media.push(item);
    });
    return media;
  }

  // v160 — a busca passa a ter dois niveis. O texto DO PREDIO responde
  // "Renaissance", "Carazinho", "piscina"; o texto DA UNIDADE responde "501",
  // "2 suites", "decorado". Antes era tudo um caco so, entao procurar pelo
  // apartamento 501 devolvia o predio inteiro sem dizer onde ele estava.
  const empSearchCache = new Map();
  const itemSearchCache = new Map();

  function empSearchText(emp) {
    if (!empSearchCache.has(emp.id)) {
      empSearchCache.set(emp.id, normalizeText([
        emp.nome, cidadeDe(emp), emp.categoria, emp.statusLabel, emp.entrega,
        emp.tagline, emp.localizacao, condicoesDe(emp),
        ...(emp.diferenciais || []).flatMap((d) => [d.titulo, d.desc]),
      ].join(" ")));
    }
    return empSearchCache.get(emp.id);
  }

  function itemSearchText(item) {
    if (!itemSearchCache.has(item.key)) {
      itemSearchCache.set(item.key, normalizeText([
        itemLabel(item), item.code, item.area, item.garage, item.rua, item.local,
        item.description, ...(item.tags || []), item.group?.tipo, item.notes,
      ].join(" ")));
    }
    return itemSearchCache.get(item.key);
  }

  function portfolioSearchText(emp) {
    return [empSearchText(emp), ...itemsFor(emp).map(itemSearchText)].join(" ");
  }

  // A unidade combina com o que o corretor pediu? Cidade e etapa sao do predio;
  // dormitorios, faixa de valor e busca livre sao conferidos aqui, unidade por
  // unidade. Terreno e "outros imoveis" nao tem tipologia: o filtro de
  // dormitorios simplesmente nao se aplica a eles.
  function itemMatches(item, query = normalizeText(state.query)) {
    if (state.rooms !== "todos" && dormitoriosDe(item.group?.tipo || "") !== Number(state.rooms)) return false;
    if (state.price !== "todos") {
      const [minRaw, maxRaw] = state.price.split("-");
      const min = Number(minRaw) || 0;
      const max = maxRaw === "inf" ? Infinity : Number(maxRaw);
      if (!(item.price > 0 && item.price >= min && item.price <= max)) return false;
    }
    if (query && !empSearchText(item.emp).includes(query) && !itemSearchText(item).includes(query)) return false;
    return true;
  }

  // As unidades de um empreendimento que sobrevivem aos filtros de unidade.
  function matchingItems(emp, query = normalizeText(state.query)) {
    return marketableItems(emp).filter((item) => itemMatches(item, query));
  }

  // Ha algum filtro que fale de unidade? E o que decide se o cartao mostra
  // "3 unidades combinam" no lugar do "a partir de" do predio inteiro.
  const filtroDeUnidade = () => Boolean(state.query) || state.rooms !== "todos" || state.price !== "todos";

  function renderMetadata() {
    setText("header-version", APP_VERSION);
    setText("header-month", META.mesTabela || "—");
    setText("header-incc", META.incc ? `${META.incc.valor} (${META.incc.variacao})` : "—");
    // v404 — no celular a busca divide a linha com o botao "Filtros", entao
    // o texto e mais curto, para caber inteiro.
    if (window.matchMedia("(max-width: 720px)").matches) {
      document.getElementById("search-input").placeholder = "Buscar nome, unidade";
    }

    // v107 — o tamanho do estoque NAO aparece em lugar nenhum deste site. v400 —
    // o banner com "10 empreendimentos · 4 categorias" saiu (modelo D), e a
    // faixa "Cidades" do topo tambem: repetia o filtro de cidade.

    const footer = document.getElementById("footer-contacts");
    footer.innerHTML = [
      ...(META.contato?.telefones || []).map((phone) => `<a href="tel:${phone.replace(/\D/g, "")}">${escapeHtml(phone)}</a>`),
      META.contato?.instagram ? `<a href="https://instagram.com/${META.contato.instagram.replace("@", "")}" target="_blank" rel="noopener">${escapeHtml(META.contato.instagram)}</a>` : "",
      META.contato?.site ? `<a href="${safeUrl(META.contato.site)}" target="_blank" rel="noopener">${escapeHtml(META.contato.site)}</a>` : "",
    ].join("");
    setText("footer-address", META.contato?.endereco || "");
  }

  function renderFilters() {
    const citySelect = document.getElementById("city-filter");
    const cities = unique(EMPREENDIMENTOS.flatMap((emp) => cidadeDe(emp).split(" · "))).sort((a, b) => a.localeCompare(b, "pt-BR"));
    citySelect.innerHTML = `<option value="todos">Todas as cidades</option>${cities.map((city) => `<option value="${escapeHtml(city)}">${escapeHtml(city)}</option>`).join("")}`;

    // v106 — o filtro tem duas opcoes fixas, 2 e 3 dormitorios. Decisao do dono: o
    // corretor pergunta "quantos dormitorios", nao "quantas suites".
    const roomsSelect = document.getElementById("rooms-filter");
    roomsSelect.innerHTML = `<option value="todos">Dormitórios</option><option value="2">2 dormitórios</option><option value="3">3 dormitórios</option>`;

    document.getElementById("search-input").addEventListener("input", (event) => {
      state.query = event.target.value.trim();
      renderPortfolio();
    });
    citySelect.addEventListener("change", (event) => { state.city = event.target.value; renderPortfolio(); });
    document.getElementById("stage-filter").addEventListener("change", (event) => { state.stage = event.target.value; renderPortfolio(); });
    roomsSelect.addEventListener("change", (event) => { state.rooms = event.target.value; renderPortfolio(); });
    document.getElementById("price-filter").addEventListener("change", (event) => { state.price = event.target.value; renderPortfolio(); });
    document.getElementById("sort-filter").addEventListener("change", (event) => { state.sort = event.target.value; renderPortfolio(); });
    document.getElementById("clear-filters").addEventListener("click", clearFilters);
    document.getElementById("empty-clear").addEventListener("click", clearFilters);

    document.querySelectorAll("#view-switch [data-view]").forEach((botao) => {
      botao.addEventListener("click", () => {
        state.view = botao.dataset.view === "unidades" ? "unidades" : "predios";
        storage.set("senger-view", state.view);
        renderPortfolio();
      });
    });
  }

  function clearFilters() {
    state.query = "";
    state.city = "todos";
    state.stage = "todos";
    state.rooms = "todos";
    state.price = "todos";
    state.sort = "destaque";
    document.getElementById("search-input").value = "";
    document.getElementById("city-filter").value = "todos";
    document.getElementById("stage-filter").value = "todos";
    document.getElementById("rooms-filter").value = "todos";
    document.getElementById("price-filter").value = "todos";
    document.getElementById("sort-filter").value = "destaque";
    renderPortfolio();
  }

  function filteredEnterprises() {
    const query = normalizeText(state.query);
    const result = EMPREENDIMENTOS.filter((emp) => {
      if (CLIENT_LIST_IDS && !CLIENT_LIST_IDS.includes(emp.id)) return false;
      if (state.city !== "todos" && !cidadeDe(emp).split(" · ").includes(state.city)) return false;
      if (state.stage !== "todos" && emp.status !== state.stage) return false;
      // Antes cada filtro era conferido por conta propria: bastava existir
      // ALGUMA unidade de 2 dormitorios e ALGUMA na faixa de preco, ainda que
      // fossem unidades diferentes. Agora tem que ser a mesma unidade.
      if (matchingItems(emp, query).length === 0) return false;
      return true;
    });

    return result.sort((a, b) => {
      if (state.sort === "menor-preco") return (minPrice(a) || Infinity) - (minPrice(b) || Infinity);
      if (state.sort === "maior-preco") return maxPrice(b) - maxPrice(a);
      if (state.sort === "nome") return a.nome.localeCompare(b.nome, "pt-BR");
      // v419 — a ordem de abertura (a vitrine e o PDF da home, que sai nesta
      // mesma ordem) e a que o dono pediu (13/10/2026): os predios do mais
      // barato para o mais caro, pelo "a partir de"; depois os loteamentos
      // (tambem pelo valor) e "Outros Imoveis" por ultimo. Antes era a ordem
      // do cadastro, com os marcados como `destaque` na frente.
      return blocoDaOrdem(a) - blocoDaOrdem(b)
        || (minPrice(a) || Infinity) - (minPrice(b) || Infinity)
        || EMPREENDIMENTOS.indexOf(a) - EMPREENDIMENTOS.indexOf(b);
    });
  }

  // 0 = predio, 1 = loteamento, 2 = "Outros Imoveis".
  function blocoDaOrdem(emp) {
    if (emp.categoria === "outros") return 2;
    return (emp.terrenos || []).length ? 1 : 0;
  }

  // v160 — as unidades de todos os empreendimentos que passam nos filtros,
  // numa lista so. E a resposta para "2 dormitorios em Carazinho ate 400 mil",
  // que antes obrigava o corretor a abrir predio por predio e caçar dentro.
  function unidadesFiltradas() {
    const query = normalizeText(state.query);
    const predios = filteredEnterprises();
    const itens = [];
    predios.forEach((emp) => itens.push(...matchingItems(emp, query)));

    // A ordem dos predios ja veio pronta de filteredEnterprises(): a lista de
    // unidades so respeita a mesma sequencia quando nao se ordena por valor.
    const ordemDoPredio = new Map(predios.map((emp, i) => [emp.id, i]));
    const semPreco = (item) => (item.price > 0 ? 0 : 1);
    return itens.sort((a, b) => {
      // Unidade sem preco vai para o fim das ordenacoes por valor: "Sob
      // consulta" no topo do "menor preco" nao ajuda ninguem.
      if (state.sort === "menor-preco") return semPreco(a) - semPreco(b) || a.price - b.price;
      if (state.sort === "maior-preco") return semPreco(a) - semPreco(b) || b.price - a.price;
      if (state.sort === "nome") {
        return a.emp.nome.localeCompare(b.emp.nome, "pt-BR")
          || String(a.code).localeCompare(String(b.code), "pt-BR", { numeric: true });
      }
      return (ordemDoPredio.get(a.emp.id) ?? 0) - (ordemDoPredio.get(b.emp.id) ?? 0)
        || String(a.code).localeCompare(String(b.code), "pt-BR", { numeric: true });
    });
  }

  function cardImage(emp) {
    return emp.hero || "assets/fachada.webp";
  }

  // v509 — a vitrine usa uma copia leve da capa (900 px, webp), feita ao lado
  // dela: "assets/x/capa.jpg" -> "assets/x/capa-vitrine.webp". A capa inteira
  // (1600 px, ate 2,6 MB) fica para o alto da pagina do empreendimento. Se a
  // copia leve faltar, o onerror do <img> volta para a capa inteira.
  function capaDaVitrine(emp) {
    const capa = cardImage(emp);
    return emp.hero ? capa.replace(/\.[a-z0-9]+$/i, "-vitrine.webp") : capa;
  }

  function imgDaVitrine(emp, alt) {
    const leve = assetUrl(capaDaVitrine(emp));
    const cheia = assetUrl(cardImage(emp));
    const reserva = leve === cheia ? "" : ` onerror="this.onerror=null;this.src='${escapeHtml(cheia)}'"`;
    return `<img src="${escapeHtml(leve)}" alt="${escapeHtml(alt)}" loading="lazy"${reserva}>`;
  }

  const plural = (n, um, muitos) => `${n} ${n === 1 ? um : muitos}`;

  // A visao de unidades e ferramenta do corretor: no link do cliente a vitrine
  // continua sendo a de empreendimentos, do jeito que ele recebeu.
  const visaoDeUnidades = () => state.view === "unidades" && !CLIENT_MODE;

  function renderPortfolio() {
    const enterprises = filteredEnterprises();
    const unidades = CLIENT_MODE ? [] : unidadesFiltradas();
    const porUnidade = visaoDeUnidades();
    const lista = porUnidade ? unidades : enterprises;
    document.getElementById("empty-state").hidden = lista.length > 0;
    // v400 — "Limpar filtros" so aparece quando ha o que limpar.
    document.getElementById("clear-filters").hidden = !(state.query || state.city !== "todos" || state.stage !== "todos"
      || state.rooms !== "todos" || state.price !== "todos" || state.sort !== "destaque");
    // v404 — com os filtros guardados no botao (celular), o botao diz quantos
    // estao ligados; sem isso a lista encolheria sem motivo aparente.
    const ligados = [state.city, state.stage, state.rooms, state.price].filter((v) => v !== "todos").length
      + (state.sort !== "destaque" ? 1 : 0);
    const conta = document.getElementById("filtros-conta");
    conta.hidden = !ligados;
    conta.textContent = ligados ? String(ligados) : "";

    // A contagem diz sempre as DUAS coisas: e o que faz o corretor descobrir
    // que existe a lista de unidades sem ter que adivinhar.
    setHtml("results-count", CLIENT_LIST_IDS
      ? `Seleção preparada para você — <strong>${enterprises.length}</strong> ${enterprises.length === 1 ? "empreendimento" : "empreendimentos"}. Toque em um deles para ver fotos, valores e disponibilidade.`
      : CLIENT_MODE
        ? `<strong>${enterprises.length}</strong> ${enterprises.length === 1 ? "empreendimento" : "empreendimentos"}`
        : `<strong>${plural(unidades.length, "unidade", "unidades")}</strong> em ${plural(enterprises.length, "empreendimento", "empreendimentos")}`);

    const alternador = document.getElementById("view-switch");
    if (alternador) {
      alternador.hidden = Boolean(CLIENT_MODE);
      alternador.querySelectorAll("[data-view]").forEach((botao) => {
        const ativo = botao.dataset.view === (porUnidade ? "unidades" : "predios");
        botao.classList.toggle("active", ativo);
        botao.setAttribute("aria-pressed", String(ativo));
      });
    }

    if (porUnidade) { renderUnitResults(unidades); return; }
    renderEnterpriseCards(enterprises);
  }

  // v160 — a lista de unidades de varios empreendimentos, lado a lado. Cada
  // linha ja traz de que predio e, para o corretor comparar sem abrir nada.
  function renderUnitResults(unidades) {
    const grid = document.getElementById("portfolio-grid");
    grid.classList.add("unit-results");
    grid.innerHTML = unidades.map((item) => {
      const selecionado = state.selected.has(item.key);
      const detalhes = [item.group?.tipo, item.area, item.rua || item.local].filter(Boolean);
      return `
        <article class="unit-result">
          <a class="unit-result-media" href="#emp-${item.emp.id}" data-open-unit="${escapeHtml(item.key)}" aria-hidden="true" tabindex="-1">
            ${imgDaVitrine(item.emp, "")}
          </a>
          <div class="unit-result-body">
            <span class="unit-result-emp">${escapeHtml(item.emp.nome)} · ${escapeHtml(cidadeDe(item.emp))}</span>
            <h3><a href="#emp-${item.emp.id}" data-open-unit="${escapeHtml(item.key)}">${escapeHtml(itemLabel(item))}</a>
              ${item.status !== "disponivel" ? `<span class="status-pill status-${item.status}">${escapeHtml(STATUS_LABELS[item.status] || item.status)}</span>` : ""}
            </h3>
            ${detalhes.length ? `<p>${escapeHtml(detalhes.join(" · "))}</p>` : ""}
            <div class="unit-result-foot">
              <strong class="price-value">${money(item.price)}</strong>
              <div class="unit-actions">
                <button class="unit-action" type="button" data-share-item="${escapeHtml(item.key)}">Compartilhar</button>
                <button class="selection-control ${selecionado ? "selected" : ""}" type="button" data-select-item="${escapeHtml(item.key)}">${selecionado ? "Selecionado" : "Selecionar"}</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-open-unit]").forEach((link) => link.addEventListener("click", () => {
      // Guarda qual unidade foi aberta: a ficha do empreendimento rola ate ela.
      state.foco = link.dataset.openUnit;
    }));
    bindInventoryEvents(grid);
    updatePicksUi();
  }

  // v400 — o "↗" virou "Enviar", com o aviaozinho: a seta parecia "abrir".
  const ICONE_ENVIAR = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/></svg>`;

  function renderEnterpriseCards(enterprises) {
    const grid = document.getElementById("portfolio-grid");
    grid.classList.remove("unit-results");
    const query = normalizeText(state.query);
    const porUnidade = filtroDeUnidade();
    const filtrando = state.picks.size > 0;
    // v400 — "Outros imoveis" nao e um predio: vira uma faixa larga no fim da
    // lista, com cada imovel e o seu valor (modelo D, escolhido pelo dono).
    const ehOutros = (emp) => emp.categoria === "outros";
    const ordem = [...enterprises.filter((emp) => !ehOutros(emp)), ...enterprises.filter(ehOutros)];
    grid.innerHTML = ordem.map((emp) => {
      // v160 — com filtro de unidade ligado, o cartao fala das unidades que
      // COMBINAM: quantas sao e a partir de quanto. Antes anunciava o menor
      // preco do predio inteiro, que podia ser de uma unidade fora do filtro —
      // o cliente ouvia um valor que a busca dele nao devolvia.
      const combinam = porUnidade ? matchingItems(emp, query) : null;
      const precos = (combinam || marketableItems(emp)).map((it) => it.price).filter((p) => p > 0);
      const valorDoCartao = precos.length ? Math.min(...precos) : 0;
      const rotuloDoPreco = combinam
        ? `${plural(combinam.length, "unidade combina", "unidades combinam")} · a partir de`
        : "a partir de";
      const statusClass = emp.status === "pronto" ? "pronto" : "obra";
      const typeLabel = CATEGORY_LABELS[emp.categoria] || emp.categoria;
      const napista = state.picks.has(emp.id);
      // v95 — link de selecao (?sel=): o cartao da vitrine mostra AS UNIDADES escolhidas com o
      // valor de cada uma, no lugar dos numeros do predio inteiro ("43 opcoes ativas / a partir
      // de...") — senao parece que a escolha do corretor se perdeu no caminho.
      const selCodes = CLIENT_SEL ? CLIENT_SEL.get(emp.id) : null;
      const selUnits = selCodes ? itemsFor(emp).filter((it) => selCodes.has(String(it.code).toLowerCase())) : null;
      const escolhidas = selUnits && selUnits.length ? `
            <div class="card-units-sel">
              <span>${selUnits.length === 1 ? "Unidade escolhida para você" : "Unidades escolhidas para você"}</span>
              ${selUnits.slice(0, 4).map((it) => `<div class="card-unit-line"><strong>${escapeHtml(itemLabel(it))}</strong><strong class="price-value">${money(it.price)}</strong></div>`).join("")}
              ${selUnits.length > 4 ? `<div class="card-unit-line"><strong>e mais ${selUnits.length - 4} no detalhe…</strong></div>` : ""}
            </div>` : "";
      const lista = `<button class="card-pick${napista ? " picked" : ""}" type="button" data-pick-emp="${emp.id}" aria-pressed="${napista}">${napista ? "✓ Na lista" : "+ Lista"}</button>`;
      const enviar = `<button class="card-share" type="button" data-share-emp="${emp.id}" aria-label="Enviar ${escapeHtml(emp.nome)}">${ICONE_ENVIAR}<span>Enviar</span></button>`;
      const abrir = `<a class="card-open-overlay" href="#emp-${emp.id}" aria-label="Abrir detalhes do empreendimento ${escapeHtml(emp.nome)}"></a>`;

      if (ehOutros(emp)) {
        const itens = (selUnits && selUnits.length ? selUnits : (combinam || marketableItems(emp)));
        return `
        <article class="portfolio-card card-outros${filtrando && !napista ? " is-unpicked" : ""}">
          <div class="card-media">
            ${imgDaVitrine(emp, emp.nome)}
            ${lista}
          </div>
          <div class="card-outros-corpo">
            <div class="card-outros-topo">
              <div>
                <span class="card-kicker">${escapeHtml(cidadeDe(emp))}</span>
                <h3 class="card-title">${escapeHtml(emp.nome)}</h3>
              </div>
              ${enviar}
            </div>
            <ul class="card-outros-lista">
              ${itens.map((it) => {
                // v496 — modelo C, escolhido pelo dono (12/11/2026): cada
                // imovel num quadrinho proprio, um embaixo do outro, com o
                // lugar e a metragem em letra miuda e a setinha de abrir.
                // Antes eram duas colunas, e o da direita passava batido.
                const sub = [it.local, it.area].filter(Boolean).join(" · ");
                // v498 — o toque no quadrinho abre a pagina de Outros ja
                // descendo ate aquele imovel, destacado, com a descricao
                // completa (mesmo caminho do data-open-unit da lista de
                // unidades: state.foco + renderDetail). Pedido do dono.
                return `<li><a class="card-outros-item" href="#emp-${emp.id}&u=${encodeURIComponent(String(it.code))}" data-open-unit="${escapeHtml(it.key)}"><span class="card-outros-nome">${escapeHtml(itemLabel(it))}${sub ? `<small>${escapeHtml(sub)}</small>` : ""}</span><span class="card-outros-fim"><strong class="price-value">${money(it.price)}</strong><span class="card-outros-seta" aria-hidden="true">›</span></span></a></li>`;
              }).join("")}
            </ul>
          </div>
          ${abrir}
        </article>
      `;
      }

      return `
        <article class="portfolio-card${filtrando && !napista ? " is-unpicked" : ""}">
          <div class="card-media">
            ${imgDaVitrine(emp, emp.nome)}
            ${lista}
            <div class="card-sobre-foto">
              <span class="card-kicker">${escapeHtml(cidadeDe(emp))}</span>
              <h3 class="card-title">${escapeHtml(emp.nome)}</h3>
              ${escolhidas ? "" : `<p class="card-preco"><span>${escapeHtml(rotuloDoPreco)}</span> <strong class="price-value">${valorDoCartao ? money(valorDoCartao) : "Sob consulta"}</strong></p>`}
            </div>
          </div>
          ${escolhidas ? `<div class="card-body">${escolhidas}</div>` : ""}
          <div class="card-footer">
            <div class="card-badges">
              <span class="badge badge-stage ${statusClass}">${escapeHtml(emp.statusLabel || emp.entrega || "")}</span>
              <span class="badge">${escapeHtml(typeLabel)}</span>
            </div>
            ${enviar}
          </div>
          ${abrir}
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-share-emp]").forEach((button) => button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      shareEnterprise(findEnterprise(button.dataset.shareEmp), false);
    }));

    grid.querySelectorAll("[data-pick-emp]").forEach((button) => button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      togglePick(button.dataset.pickEmp);
    }));

    // v498 — o imovel tocado no cartao de Outros vira o foco: a pagina rola
    // ate a linha dele e a destaca (como a lista de unidades, v160).
    grid.querySelectorAll("[data-open-unit]").forEach((link) => link.addEventListener("click", () => {
      state.foco = link.dataset.openUnit;
    }));

    updatePicksUi();
  }

  function togglePick(id) {
    if (state.picks.has(id)) state.picks.delete(id);
    else state.picks.add(id);
    storage.set("senger-picks", JSON.stringify([...state.picks]));
    renderPortfolio();
  }

  function clearPicks() {
    state.picks.clear();
    storage.set("senger-picks", JSON.stringify([]));
    renderPortfolio();
  }

  // Lista que vai para o cliente: os marcados ou, se nenhum estiver marcado, os filtrados.
  function portfolioList() {
    const enterprises = filteredEnterprises();
    if (!state.picks.size) return enterprises;
    return enterprises.filter((emp) => state.picks.has(emp.id));
  }

  function updatePicksUi() {
    const total = portfolioList().length;
    const marcados = state.picks.size;
    document.getElementById("clear-picks").hidden = marcados === 0;
    const button = document.getElementById("share-portfolio");
    button.disabled = total === 0;
    button.textContent = marcados ? `Enviar lista (${total})` : "Enviar lista";
    document.getElementById("print-list").disabled = total === 0;
  }

  function findEnterprise(id) {
    return EMPREENDIMENTOS.find((emp) => emp.id === id);
  }

  // v301 — ONDE O CORRETOR ESTAVA NA LISTA.
  //
  // A vitrine tem dez empreendimentos e a lista de unidades passa de duzentas
  // linhas. Abrir o Quality, conferir uma metragem e voltar jogava o corretor
  // de volta ao TOPO — com o cliente no telefone, ele tinha de rolar tudo de
  // novo para chegar ao proximo imovel. Os filtros ja sobreviviam (moram no
  // `state`); o que faltava era a posicao.
  let rolagemDaLista = 0;

  // A altura e guardada AQUI, e nao em navigateToEnterprise: o cartao da
  // vitrine abre o empreendimento por um link de endereco
  // (<a href="#emp-...">), sem passar por funcao nenhuma. Guardando no momento
  // em que a lista sai da tela, todo caminho de abertura fica coberto — o
  // cartao, a lista de unidades e o endereco colado direto no navegador.
  function lembrarRolagemDaLista() {
    const catalogo = document.getElementById("catalogo");
    if (catalogo && !catalogo.hidden) rolagemDaLista = window.scrollY;
  }

  function navigateToEnterprise(id) {
    lembrarRolagemDaLista();
    if (location.hash === `#emp-${id}`) renderRoute();
    else location.hash = `emp-${id}`;
  }

  function navigateHome() {
    // No link de LISTA a home e a vitrine do cliente — voltar pra ela e permitido.
    if (CLIENT_MODE && !CLIENT_LIST_IDS) return;
    history.pushState(null, "", `${location.pathname}${location.search}`);
    renderRoute();
  }

  // v160 — o botao fixo "Falar com o corretor" na pagina do cliente. O texto ja
  // vai escrito com o imovel que ele esta olhando, entao o cliente so aperta
  // enviar — e o corretor recebe sabendo do que a conversa se trata.
  function renderCorretorCta(assunto = "") {
    const cta = document.getElementById("corretor-cta");
    if (!cta) return;
    if (!CORRETOR_DO_LINK) { cta.hidden = true; return; }
    const { nome, fone, creci } = CORRETOR_DO_LINK;
    const primeiro = nome ? nome.trim().split(/\s+/)[0] : "";
    const saudacao = primeiro ? `Olá, ${primeiro}! ` : "Olá! ";
    const sobre = assunto ? `Vi ${assunto} no site da Construtora Senger` : "Vi o site da Construtora Senger";
    cta.href = waHref(fone, `${saudacao}${sobre} e gostaria de mais informações.`);
    setText("corretor-cta-nome", nome || "Falar com o corretor");
    setText("corretor-cta-sub", [creci, "Chamar no WhatsApp"].filter(Boolean).join(" · "));
    cta.setAttribute("aria-label", nome ? `Falar com ${nome} no WhatsApp` : "Falar com o corretor no WhatsApp");
    cta.hidden = false;
  }

  // v301 — A FICHA DA UNIDADE (so no link do cliente, e so quando ele recebeu
  // UMA unidade). Quem abre esse link nao esta pesquisando o mercado: recebeu
  // aquele imovel porque ja ha interesse nele. Entao a pagina responde, de
  // cima para baixo, as perguntas que ele faz nessa ordem — o que e, qual
  // unidade, que tamanho, quantos dormitorios, qual garagem, quanto custa,
  // quando entrega — em vez de repetir o resumo generico do predio.
  //
  // Nada aqui e inventado: cada linha so aparece quando o campo existe no
  // cadastro. Sem area global, nao ha linha de area global.

  // "3 suites + lavabo" -> "3 suites"; "2 dormitorios (1 suite)" -> "2 dormitorios · 1 suite".
  // E leitura do que o dono escreveu na tipologia, nunca conta nova.
  function dormitoriosTexto(tipo = "") {
    const texto = String(tipo);
    const dorm = texto.match(/(\d+)\s*dormit/i);
    const suite = texto.match(/(\d+)\s*su[ií]te/i);
    const partes = [];
    if (dorm) partes.push(`${dorm[1]} ${Number(dorm[1]) === 1 ? "dormitório" : "dormitórios"}`);
    if (suite) partes.push(`${suite[1]} ${Number(suite[1]) === 1 ? "suíte" : "suítes"}`);
    return partes.join(" · ");
  }

  // "212 m² global · 149 m² privativo" -> { global: "212 m²", privativa: "149 m²" }
  function areasDe(area = "") {
    const g = String(area).match(/([\d.,]+)\s*m²\s*global/i);
    const p = String(area).match(/([\d.,]+)\s*m²\s*privativ/i);
    // Area escrita sem rotulo ("325 m²", dos lotes) conta como a area do imovel.
    const solta = (!g && !p) ? String(area).trim() : "";
    return { global: g ? `${g[1]} m²` : "", privativa: p ? `${p[1]} m²` : "", solta };
  }

  // As caracteristicas que mudam a unidade, nao o predio: Casa Suspensa,
  // decorado, mobiliado, e o "alugado" (que continua na oferta — e o produto
  // pronto para o investidor, que compra com o inquilino dentro).
  function caracteristicasDe(item) {
    const lista = (item.tags || []).map((t) => (isCasaSuspensa(t) ? CASA_SUSPENSA : t));
    if (item.status === "alugado") lista.push("Alugado — com inquilino");
    return lista;
  }

  function fichaDaUnidade(emp, item) {
    const linhas = [];
    const linha = (rotulo, valor) => { if (valor) linhas.push({ rotulo, valor }); };

    if (item.kind === "unit") {
      const tipo = [item.group?.tipo, item.group?.sufixo].filter(Boolean).join(" · ");
      linha("Tipologia", tipo);
      linha("Dormitórios", dormitoriosTexto(item.group?.tipo || ""));
    }
    if (item.kind === "land") {
      linha("Quadra e lote", `Quadra ${item.quadra} · Lote ${item.numero}`);
      linha("Rua", item.rua);
      linha("Loteamento", item.lote);
    }
    const areas = areasDe(item.area || "");
    linha("Área privativa", areas.privativa);
    linha("Área global", areas.global);
    linha("Área", areas.solta);
    // "Box opcional (consultar)" nao e garagem incluida: fica de fora da ficha
    // para o cliente nao contar com o que ainda depende de negociacao.
    if (item.garage && !/opcional|consultar/i.test(item.garage)) linha("Garagem", item.garage);
    const andar = item.kind === "unit" ? andarDe(item.code) : null;
    if (andar) linha("Andar", `${andar}º`);
    // v499 — o avulso diz onde fica (o Campos Elisios no Centro, o terreno
    // em Nao-Me-Toque): e a linha "Local" da lista, que a ficha nao tinha.
    if (item.kind === "other") linha("Local", item.local);
    linha("Entrega", emp.id === "outros" ? "" : (emp.entrega || emp.statusLabel || ""));
    linha("Pagamento", condicoesDe(emp));
    linha("Registro", (emp.ri || []).join(" · "));

    const caracteristicas = caracteristicasDe(item);
    // v500 — descritivo E observacao, um embaixo do outro: antes a obs
    // ("Alugado por R$ 2.400,00") escondia o descritivo inteiro do avulso.
    const textos = [item.description, item.notes].filter(Boolean);

    // v507 — modelo B, escolhido pelo dono (12/11/2026): o mapa do Google com
    // o pino exato dentro do cartao da ficha, ao lado dos dados, e o botao
    // "Abrir no Google Maps". So no imovel que tem `coordenadas` no cadastro
    // (hoje os avulsos de Outros); sem elas a ficha fica como era.
    const mapa = mapaDaFicha(item);

    return `
      <article class="info-card ficha-unidade${mapa ? " ficha-com-mapa" : ""}">
        <div class="ficha-texto">
        <p class="eyebrow dark">${emp.id === "outros" ? "Seu imóvel" : "Sua unidade"}</p>
        <h2>${escapeHtml(emp.id === "outros" ? itemLabel(item) : `${emp.nome} — ${itemLabel(item)}`)}</h2>
        ${caracteristicas.length ? `<p class="ficha-marcas">${caracteristicas.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}</p>` : ""}
        <div class="ficha-valor">
          <span>Valor</span>
          <strong class="price-value">${item.pricePrefix ? `${escapeHtml(item.pricePrefix)} ` : ""}${money(item.price)}</strong>
        </div>
        <dl class="ficha-dados">
          ${linhas.map(({ rotulo, valor }) => `<div><dt>${escapeHtml(rotulo)}</dt><dd>${escapeHtml(valor)}</dd></div>`).join("")}
        </dl>
        ${textos.map((t) => `<p class="ficha-obs">${escapeHtml(t)}</p>`).join("")}
        ${CLIENT_MODE ? "" : `<div class="unit-actions ficha-acoes">${botaoCompartilharDaLinha(item)}${botaoSelecionarDaLinha(item, state.selected.has(item.key), isMarketable(item.status))}</div>`}
        </div>
        ${mapa}
      </article>
    `;
  }

  // v507 — o mapa do Google embutido (sem chave), centrado no pino do imovel.
  // Volta "" quando o cadastro nao tem coordenadas.
  function mapaDaFicha(item) {
    const c = item && item.coordenadas;
    if (!c || c.some((n) => !Number.isFinite(n))) return "";
    const [lat, lng] = c;
    const ponto = `${lat.toFixed(6)},${lng.toFixed(6)}`;
    const embed = `https://www.google.com/maps?q=${ponto}&z=15&hl=pt-BR&output=embed`;
    const abrir = item.mapsUrl || `https://www.google.com/maps?q=${ponto}`;
    return `
        <div class="ficha-mapa">
          <iframe src="${escapeHtml(embed)}" title="Mapa — ${escapeHtml(itemLabel(item))}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
          <a class="button button-outline ficha-mapa-abrir" href="${escapeHtml(abrir)}" target="_blank" rel="noopener">Abrir no Google Maps →</a>
        </div>`;
  }

  let ultimoAberto = null;

  function renderRoute() {
    if (CLIENT_MODE && CLIENT_LIST_IDS) {
      // Lista do cliente: pode ficar na home (vitrine) ou abrir um empreendimento DA lista.
      const m = location.hash.match(/^#emp-([\w-]+)/);
      const permitido = !location.hash || location.hash === "#" || (m && CLIENT_LIST_IDS.includes(m[1]));
      if (!permitido) { location.hash = ""; return; }
    } else if (CLIENT_MODE && location.hash !== clientLockHash) {
      location.hash = clientLockHash;
      return;
    }
    const match = location.hash.match(/^#emp-([\w-]+)/);
    const emp = match ? findEnterprise(match[1]) : null;
    if (emp) { lembrarRolagemDaLista(); renderDetail(emp); }
    else renderHome();
  }

  function renderHome() {
    // Lista do cliente: esconde os filtros do corretor e deixa so a vitrine
    // com os empreendimentos escolhidos.
    const vitrineCliente = Boolean(CLIENT_LIST_IDS);
    const filtros = document.getElementById("filters-panel");
    if (filtros) filtros.hidden = vitrineCliente;
    document.getElementById("catalogo").hidden = false;
    document.getElementById("detail-view").hidden = true;
    document.getElementById("detail-view").innerHTML = "";
    const voltarDoTopo = document.getElementById("voltar-empreendimentos");
    if (voltarDoTopo) voltarDoTopo.hidden = true;
    document.title = "Construtora Senger — Portfólio Comercial";
    // De volta a lista: o proximo empreendimento aberto comeca do topo.
    state.foco = null;
    ultimoAberto = null;
    renderCorretorCta(vitrineCliente ? "os imóveis que você me enviou" : "");
    // De volta a lista, na altura em que ele estava. No modo cliente a vitrine
    // e sempre curta e recem-aberta: ali o topo e o certo.
    //
    // A altura NAO se zera aqui: renderRoute roda duas vezes no mesmo clique
    // (hashchange e popstate), e zerar na primeira faria a segunda passada
    // jogar a pagina para o topo de novo — exatamente o que este conserto
    // veio evitar. O valor e reescrito toda vez que um empreendimento e
    // aberto, entao nunca fica velho.
    window.scrollTo({ top: CLIENT_MODE ? 0 : rolagemDaLista, behavior: "auto" });
  }

  function renderDetail(emp) {
    document.getElementById("catalogo").hidden = true;

    const detail = document.getElementById("detail-view");
    detail.hidden = false;
    const voltarDoTopo = document.getElementById("voltar-empreendimentos");
    if (voltarDoTopo) voltarDoTopo.hidden = false;
    document.title = `${emp.nome} — Construtora Senger`;

    const media = mediaFor(emp);
    const local = LOCAIS[emp.id] || {};
    const statusClass = emp.status === "pronto" ? "pronto" : "obra";
    // Link do cliente com unidade (?cliente&u=501): a pagina mostra so essa
    // unidade — sem os precos das demais nem as plantas das outras tipologias.
    const unitParam = new URLSearchParams(location.search).get("u");
    // v94 — o foco pode ser UMA unidade (?u=) ou a SELECAO (?sel=): sempre uma lista.
    const focusItems = (() => {
      // v499 — no modo corretor, o imovel de "Outros" tocado no cartao da
      // vitrine abre sozinho, na ficha dele (a mesma do link do cliente), e
      // nao a lista com todos. Pedido do dono (12/11/2026): "eu clico num
      // desses outros e vai pra uma lista com todos eles". So vale para os
      // avulsos: apartamento e lote continuam abrindo a lista, na linha.
      if (!CLIENT_MODE) {
        // v502 — o imovel vai no endereco (#emp-outros&u=<nome>): recarregar
        // a pagina, ou abrir o link copiado, cai na ficha dele e nao na
        // lista. O dono recarregou com Ctrl+Shift+R e voltou para a lista.
        const uDoHash = (location.hash.match(/[&?]u=([^&]+)/) || [])[1];
        const tocado = state.foco
          ? itemMap.get(state.foco)
          : (uDoHash ? itemsFor(emp).find((it) => String(it.code).toLowerCase() === decodeURIComponent(uDoHash).toLowerCase()) : null);
        return tocado && tocado.kind === "other" && tocado.emp.id === emp.id ? [tocado] : null;
      }
      if (unitParam) {
        const unico = itemsFor(emp).find((it) => String(it.code).toLowerCase() === unitParam.toLowerCase());
        return unico ? [unico] : null;
      }
      const codes = CLIENT_SEL ? CLIENT_SEL.get(emp.id) : null;
      if (!codes) return null;
      const escolhidos = itemsFor(emp).filter((it) => codes.has(String(it.code).toLowerCase()));
      return escolhidos.length ? escolhidos : null;
    })();
    const focusItem = focusItems && focusItems.length === 1 ? focusItems[0] : null;
    // v500 — o imovel avulso com fotos proprias: a ficha dele usa essas fotos
    // (capa e grade), nao a capa do grupo "Outros imoveis".
    const fotosDoFoco = focusItem && focusItem.fotos && focusItem.fotos.length ? focusItem.fotos : null;
    // v98 — com 2+ unidades escolhidas o resumo fala DA SELECAO, nao do predio:
    // antes sobravam ali "opcoes ativas" e "preco inicial" do empreendimento
    // inteiro, contradizendo as unidades que o corretor tinha escolhido mandar.
    const focusRange = (() => {
      if (!focusItems || focusItems.length < 2) return null;
      const precos = focusItems.map((it) => Number(it.price) || 0).filter((p) => p > 0);
      if (!precos.length) return "Sob consulta";
      const menor = Math.min(...precos);
      const maior = Math.max(...precos);
      return menor === maior ? money(menor) : `${money(menor)} a ${money(maior)}`;
    })();
    const inventory = renderInventory(emp, focusItems);
    // renderDetail roda duas vezes no mesmo clique (hashchange + popstate):
    // so conta quando o empreendimento realmente muda.
    if (ultimoAberto !== emp.id) { ultimoAberto = emp.id; registrar("abriu", emp.id); }
    renderCorretorCta(focusItem
      ? `o ${emp.nome} — ${itemLabel(focusItem)}`
      : `o ${emp.nome}`);

    const isPlantMedia = (item) => /planta/i.test(`${item?.src || ""} ${item?.legenda || ""}`);
    const isPlantFile = (item) => /\.pdf(?:$|\?)/i.test(item?.src || "");
    // O apelido pelo qual a tipologia chama a planta e o nome do arquivo, sem
    // a pasta e sem a extensao: "assets/po-planta.webp" -> "po-planta".
    const nomeDaPlanta = (item) => (item?.src || "").split("/").pop().replace(/\.[a-z0-9]+$/i, "");
    // v408 — ate 50 fotos na galeria (pedido do dono); eram 12.
    // v462 — a capa fica so no alto da pagina: ela entrava tambem como a
    // primeira foto da grade, e no Nova Vila Rica III (capa igual a uma foto
    // da galeria) a mesma foto saia duas vezes. A grade mostra exatamente as
    // fotos da galeria do painel, cada uma uma vez.
    const photoMedia = (fotosDoFoco || media).filter((item) => !isPlantMedia(item) && item.src !== emp.hero).slice(0, 50);
    // Planta que abre no visor (imagem) e planta que so se baixa (PDF). A
    // planta marcada como tecnica no data.js abre no visor do mesmo jeito, mas
    // fica sob o titulo certo: planta baixa de obra nao e planta humanizada.
    let plantImages = media.filter((item) => isPlantMedia(item) && !isPlantFile(item));
    let plantFiles = media.filter((item) => isPlantMedia(item) && isPlantFile(item));
    let plantaNota = "";
    if (focusItems) {
      const plantas = unique(focusItems.map((f) => f.planta || f.group?.planta).filter(Boolean));
      // v163 — a tipologia pode dizer que nao ha planta a mostrar (cobertura
      // vendida, planta que o comprador vai desenhar). O recado dela entra no
      // lugar das plantas.
      plantaNota = unique(focusItems.map((f) => f.plantaNota || f.group?.plantaNota).filter(Boolean)).join(" · ");
      // v101 — so filtra quando as unidades escolhidas APONTAM pra uma planta.
      // Antes, se nao apontassem, a pagina do cliente ficava SEM PLANTA NENHUMA:
      // um link de selecao do Evolutti nao mostrava planta alguma, porque nenhum
      // grupo de la tinha a ligacao preenchida. Ficar sem planta e pior do que
      // mostrar as do empreendimento, entao agora esse e o piso.
      if (plantas.length) {
        // v165 — o apelido da planta tem de bater COM O NOME DO ARQUIVO INTEIRO.
        // Comparando por pedaco, "po-planta" casava tambem com
        // "po-planta-2pav" e "po-planta-3pav", e a sala de um andar mostrava a
        // planta dos outros dois junto.
        plantImages = plantImages.filter((item) => plantas.includes(nomeDaPlanta(item)));
        plantFiles = plantFiles.filter((item) => plantas.includes(nomeDaPlanta(item)));
      } else if (plantaNota) {
        // Sem isto, o piso da v101 mostraria as plantas do predio inteiro para
        // quem abriu o link de uma unidade que nao tem planta.
        plantImages = [];
        plantFiles = [];
      }
    }
    // v301 — a planta ganhou secao. Antes havia so "humanizada" e "tecnica", e
    // a planta da area de lazer do Boulevard caia junto das plantas de
    // apartamento, como se fosse a planta da unidade enviada. Agora o cadastro
    // diz de que a planta e (`secao` no item da galeria) e cada grupo tem
    // titulo proprio.
    const SECOES_DE_PLANTA = [
      ["unidade", "Planta da unidade"],
      ["humanizada", "Planta humanizada"],
      ["pavimento", "Planta do pavimento"],
      ["lazer", "Área de lazer"],
      ["tecnica", "Planta técnica"],
    ];
    const secaoDaPlanta = (item) => item.secao || (item.tecnica ? "tecnica" : "humanizada");
    // Sem foco a ordem e a das secoes acima; com foco, sobrou so a planta da
    // unidade, entao a ordem nao muda nada.
    const plantasPorSecao = SECOES_DE_PLANTA
      .map(([chave, titulo]) => ({ titulo, itens: plantImages.filter((item) => secaoDaPlanta(item) === chave) }))
      .filter(({ itens }) => itens.length);

    // v385 — modelo E (escolhido pelo dono em 8/10/2026): as fotos viram uma
    // grade de miniaturas, cada uma abre o visor em tela cheia. A foto grande
    // com a faixa de miniaturas embaixo saiu.
    const gradeDeFotos = photoMedia.length ? `
        <div class="galeria-grade">
          ${photoMedia.map((item, index) => `
            <button class="galeria-foto" type="button" data-gallery-index="${index}" aria-label="Ver ${escapeHtml(item.legenda || emp.nome)} em tela cheia">
              <img src="${escapeHtml(assetUrl(item.src))}" alt="${escapeHtml(item.legenda || emp.nome)}" loading="lazy">
            </button>
          `).join("")}
        </div>` : "";
    const gallery = photoMedia.length ? `
      <section class="content-section">
        <div class="section-title-row"><h2>Imagens</h2></div>
        <p class="section-note">Toque numa foto para ver maior. ${AVISO_FOTOS}</p>
        ${gradeDeFotos}
      </section>
    ` : "";

    const videoSection = renderVideoEmp(emp);

    // O botao de cada planta aponta para a posicao dela na lista do visor, e nao
    // para a posicao dentro do proprio grupo: humanizada e tecnica dividem o
    // mesmo visor.
    const plantButton = (item, rotulo) => `<button class="plant-link ${plantImages.indexOf(item) === 0 ? "active" : ""}" type="button" data-plant-preview="${plantImages.indexOf(item)}">${escapeHtml(item.legenda || rotulo)}</button>`;
    // v391 — o folder em PDF tambem fica embaixo das plantas, a pedido do dono.
    // So aparece quando o empreendimento tem folder cadastrado.
    const folderNasPlantas = emp.folder ? `
              <div class="plant-link-group">
                <h3>Folder</h3>
                <div class="plant-link-list">
                  <a class="plant-link" href="${escapeHtml(assetUrl(emp.folder))}" target="_blank" rel="noopener" download>${CLIENT_MODE ? "Ver apresentação completa" : "Baixar folder em PDF"}</a>
                </div>
              </div>` : "";
    const visorDePlantas = (plantImages.length || plantFiles.length) ? `
        <div class="plant-viewer${plantImages.length === 1 && !plantFiles.length && !folderNasPlantas ? " planta-unica" : ""}">
          <div class="plant-viewer-list">
            ${plantFiles.length ? `
              <div class="plant-link-group">
                <h3>Arquivo da planta</h3>
                <div class="plant-link-list">
                  ${plantFiles.map((item) => `<a class="plant-link" href="${escapeHtml(assetUrl(item.src))}" target="_blank" rel="noopener">${escapeHtml(item.legenda || "Planta técnica")}</a>`).join("")}
                </div>
              </div>
            ` : ""}
            ${plantasPorSecao.map(({ titulo, itens }) => `
              <div class="plant-link-group">
                <h3>${escapeHtml(titulo)}</h3>
                <div class="plant-link-list">
                  ${itens.map((item) => plantButton(item, titulo)).join("")}
                </div>
              </div>
            `).join("")}
            ${folderNasPlantas}
          </div>
          ${plantImages.length ? `
            <div class="plant-viewer-preview" data-plant-open role="button" tabindex="0" aria-label="Abrir a planta em tela cheia">
              <img src="${escapeHtml(assetUrl(plantImages[0].src))}" alt="${escapeHtml(plantImages[0].legenda || emp.nome)}" data-plant-preview-image>
              <span class="image-zoom-hint">Toque para ver maior</span>
            </div>
          ` : ""}
        </div>
    ` : "";
    const temPlanta = Boolean(visorDePlantas || plantaNota);
    const plantSection = temPlanta ? `
      <section class="content-section plant-section">
        <div class="section-title-row"><h2>Plantas</h2></div>
        ${plantaNota ? `<p class="section-note">${escapeHtml(plantaNota)}</p>` : ""}
        ${visorDePlantas}
      </section>
    ` : "";
    // Pagina do empreendimento: fotos e planta numa secao so, a planta ao lado
    // das fotos no computador e embaixo delas no celular.
    const imagensEPlanta = (photoMedia.length || temPlanta) ? `
      <section class="content-section plant-section imagens-e-planta">
        <div class="section-title-row"><h2>${photoMedia.length && temPlanta ? "Imagens e planta" : photoMedia.length ? "Imagens" : "Plantas"}</h2></div>
        ${photoMedia.length ? `<p class="section-note">Toque numa foto para ver maior. ${AVISO_FOTOS}</p>` : ""}
        ${plantaNota ? `<p class="section-note">${escapeHtml(plantaNota)}</p>` : ""}
        <div class="imagens-e-planta-grade${photoMedia.length && visorDePlantas ? " lado-a-lado" : ""}">
          ${gradeDeFotos}
          ${visorDePlantas}
        </div>
      </section>
    ` : "";

    // v301 — os botoes da equipe nao vao mais para o HTML do cliente. Ate aqui
    // eles eram escritos sempre e escondidos pelo CSS (.client-mode): o botao
    // continuava no documento, alcancavel por teclado e por leitor de tela, e
    // uma folha de estilo que nao carregasse deixava a ferramenta interna a
    // vista de quem recebeu o link.
    // v401 — modelo C, escolhido pelo dono: os quatro botoes iguais, do mesmo
    // tamanho, escuros com contorno e um icone em cada um. Antes o primeiro
    // era cheio e com brilho, e os outros tres, escuros.
    // v406 — o "WhatsApp sem preços" saiu, a pedido do dono: ficam tres.
    const ICONES_DA_EQUIPE = {
      whatsapp: '<path d="M20.5 3.5A11 11 0 0 0 3.6 17.2L2 22l4.9-1.5A11 11 0 1 0 20.5 3.5z"/><path d="M8.5 8.5c.5 2.5 2.5 5 5 6l1.5-1.5 2 1-.5 2c-4 0-8-4-8-8l2-.5 1 2z"/>',
      link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
      pdf: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
    };
    const botaoDaEquipe = (id, icone, texto) =>
      `<button class="button button-outline" type="button" id="${id}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONES_DA_EQUIPE[icone]}</svg>${texto}</button>`;
    const acoesDaEquipe = CLIENT_MODE ? "" : `
                ${botaoDaEquipe("share-emp-prices", "whatsapp", "WhatsApp com preços")}
                ${botaoDaEquipe("share-emp-link", "link", "Enviar link")}
                ${botaoDaEquipe("print-detail", "pdf", "Gerar PDF")}`;
    // Material comercial: so aparece quando existe mesmo. Sem folder nao ha
    // link de folder — nada de "em breve" ocupando lugar. v385: viraram links
    // discretos na faixa escura, como no modelo E.
    // v504 — na ficha do imovel avulso, o "Ver localizacao" e o do proprio
    // imovel (cada um fica num lugar); o grupo "Outros" nao tem um so.
    const mapsUrl = (focusItem && focusItem.kind === "other") ? focusItem.mapsUrl : local.mapsUrl;
    const acoesDeMaterial = [
      mapsUrl ? `<a class="faixa-link" href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener">Ver localização →</a>` : "",
      videosDoEmp(emp).length ? `<button class="faixa-link" type="button" id="watch-video">${videosDoEmp(emp).length > 1 ? "Assistir vídeos" : "Assistir vídeo"} →</button>` : "",
      emp.folder ? `<a class="faixa-link" href="${escapeHtml(assetUrl(emp.folder))}" target="_blank" rel="noopener">${CLIENT_MODE ? "Ver apresentação completa" : "Baixar folder"} →</a>` : "",
    ].filter(Boolean).join("");
    // O "voltar" so faz sentido para quem tem para onde voltar: a equipe, e o
    // cliente que recebeu uma LISTA de empreendimentos.
    const podeVoltar = !CLIENT_MODE || Boolean(CLIENT_LIST_IDS);

    // v385 — modelo E: os tres quadradinhos da faixa escura (etapa, pagamento
    // e cidade). Substituem o "Resumo comercial" e a nota de pagamento que
    // ficava dentro do "Sobre". Na ficha de UMA unidade eles nao aparecem: a
    // propria ficha ja diz entrega, pagamento e registro.
    const ICONES_DA_FAIXA = {
      etapa: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
      pagamento: '<rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M2.5 10h19M6.5 15h4"/>',
      local: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    };
    // Cada linha do texto vira uma linha no quadradinho ("Centro" em cima,
    // "Carazinho/RS" embaixo).
    const fato = (icone, ...linhas) => linhas.filter(Boolean).length ? `
              <div class="detail-fato">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES_DA_FAIXA[icone]}</svg>
                <span>${linhas.filter(Boolean).map(escapeHtml).join("<br>")}</span>
              </div>` : "";
    // v386 — o bairro (`bairro` no data.js) vem antes da cidade. Pedido do
    // dono: Renaissance, Evolutti, Personalite, Prime e Quality sao Centro.
    const fatos = focusItem ? "" : [
      fato("etapa", emp.statusLabel || emp.entrega || ""),
      fato("pagamento", condicoesDe(emp)),
      fato("local", emp.bairro || "", cidadeDe(emp) || ""),
    ].join("");

    const marcaCheck = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
    const apresentacao = `
      <section class="content-section sobre-secao">
        <div class="section-title-row"><h2>Sobre o empreendimento</h2></div>
        <p class="sobre-texto">${escapeHtml(emp.localizacao || emp.tagline || "Consulte a equipe comercial para mais informações.")}</p>
        ${(emp.diferenciais || []).length ? `
          <ul class="sobre-lista">
            ${emp.diferenciais.map((item) => `
              <li>${marcaCheck}<p><strong>${escapeHtml(item.titulo)}:</strong> ${escapeHtml(item.desc)}</p></li>
            `).join("")}
          </ul>
        ` : ""}
      </section>`;

    // O registro de incorporacao desce para o rodape, em letra pequena: e
    // informacao legal, nao o assunto da pagina. Na ficha da unidade ele ja
    // esta dentro da ficha. O aviso de "valores sujeitos a alteracao" nao se
    // repete aqui: o rodape do site ja o traz logo abaixo.
    const rodapeLegal = (emp.ri || []).length ? `
        <p class="detail-legal">${escapeHtml(emp.ri.join(" · "))}</p>` : "";

    // UMA unidade enviada ao cliente: a pagina e a ficha dela. A ordem muda —
    // identificacao e resumo, planta DAQUELA unidade, fotos, diferenciais,
    // video e folder — e a tabela de unidades sai, porque com uma linha so ela
    // repetia o que a ficha ja diz melhor. O link do empreendimento inteiro
    // continua exploratorio. v385 — ordem do modelo E: unidades e valores logo
    // depois da faixa, depois imagens e planta, o "Sobre", o video e o RI.
    // v502 — na ficha do imovel avulso (Outros) o "Sobre o empreendimento"
    // so repetia uma frase generica: o descritivo ja esta na ficha. Sai.
    const miolo = focusItem ? `
        <div class="detail-summary-grid ficha-grid">
          ${fichaDaUnidade(emp, focusItem)}
        </div>
        ${plantSection}
        ${gallery}
        ${focusItem.kind === "other" ? "" : apresentacao}
        ${videoSection}
    ` : `
        ${inventory}
        ${imagensEPlanta}
        ${apresentacao}
        ${videoSection}
        ${rodapeLegal}
    `;

    detail.innerHTML = `
      <section class="detail-hero">
        <img class="detail-hero-image" src="${escapeHtml(assetUrl(fotosDoFoco ? (focusItem.capa || fotosDoFoco[0].src) : cardImage(emp)))}" alt="${escapeHtml(emp.nome)}">
        ${podeVoltar ? `<div class="shell detail-hero-content"><button class="button detail-back" type="button" id="detail-back">← ${CLIENT_MODE ? "Voltar aos imóveis" : "Voltar ao portfólio"}</button></div>` : ""}
      </section>
      <section class="detail-faixa">
        <div class="shell detail-faixa-grid${fatos ? "" : " sem-fatos"}">
          <div class="detail-faixa-texto">
            <p class="detail-faixa-eyebrow">${escapeHtml(CATEGORY_LABELS[emp.categoria] || emp.categoria || "")}</p>
            <h1>${escapeHtml(emp.nome)}${focusItem ? ` — ${escapeHtml(itemLabel(focusItem))}` : ""}</h1>
            <p>${escapeHtml(emp.tagline || emp.entrega || "Consulte informações e disponibilidade.")}</p>
            ${focusRange ? `<p class="detail-faixa-selecao">${focusItems.length} unidades selecionadas · <strong class="price-value">${focusRange}</strong></p>` : ""}
            ${acoesDeMaterial ? `<div class="detail-faixa-links">${acoesDeMaterial}</div>` : ""}
          </div>
          ${fatos ? `<div class="detail-fatos">${fatos}</div>` : ""}
        </div>
        ${acoesDaEquipe ? `<div class="shell detail-actions">${acoesDaEquipe}
        </div>` : ""}
      </section>

      <div class="shell detail-content">${miolo}</div>
    `;

    // Cada botao so existe no modo a que pertence: liga o que estiver na tela.
    const aoClicar = (id, acao) => {
      const alvo = document.getElementById(id);
      if (alvo) alvo.addEventListener("click", acao);
    };
    aoClicar("detail-back", navigateHome);
    aoClicar("share-emp-prices", () => shareEnterprise(emp, true));
    aoClicar("share-emp-link", () => shareClientLink(emp));
    aoClicar("print-detail", (event) => printEnterprise(emp, event));
    const watchVideo = document.getElementById("watch-video");
    if (watchVideo) watchVideo.addEventListener("click", () => {
      const section = detail.querySelector("[data-video-section]");
      if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    // Cada miniatura abre o visor em tela cheia, ja na foto tocada.
    detail.querySelectorAll("[data-gallery-index]").forEach((botao) => {
      const indice = Number(botao.dataset.galleryIndex);
      // v476 — pedido do dono: foto da galeria sem legenda, em todo produto.
      // v486 — a foto em pé (9:16, modelo C da v477) é só no Quality; os
      // demais abrem a foto no formato em que foi enviada.
      botao.addEventListener("click", () => abrirVisor(photoMedia.map(({ legenda, ...foto }) => foto), indice, AVISO_FOTOS, emp.id === "quality"));
    });
    const plantPreviewImage = detail.querySelector("[data-plant-preview-image]");
    let plantIndex = 0;
    ligarAberturaDoVisor(detail.querySelector("[data-plant-open]"), () => plantImages, () => plantIndex);
    detail.querySelectorAll("[data-plant-preview]").forEach((button) => {
      button.addEventListener("click", () => {
        const item = plantImages[Number(button.dataset.plantPreview)];
        if (!item || !plantPreviewImage) return;
        plantIndex = Number(button.dataset.plantPreview);
        plantPreviewImage.src = assetUrl(item.src);
        plantPreviewImage.alt = item.legenda || emp.nome;
        detail.querySelectorAll("[data-plant-preview]").forEach((thumb) => thumb.classList.remove("active"));
        button.classList.add("active");
      });
    });
    bindInventoryEvents(detail);
    montarPredio3d(detail, emp);

    // Link de unidade (?u=501): so destaca a linha. A pagina abre no topo,
    // para o cliente ver o empreendimento e os diferenciais antes do preco.
    const unitCode = new URLSearchParams(location.search).get("u");
    if (unitCode) {
      [...detail.querySelectorAll("[data-unit-code]")].filter((el) => el.dataset.unitCode.toLowerCase() === unitCode.toLowerCase()).forEach((el) => {
        el.classList.add("unit-highlight");
        abrirGaveta(el);
      });
    }

    // v160 — unidade aberta pela lista de unidades: aqui o corretor JA sabe qual
    // apartamento quer, entao a pagina desce ate ele em vez de abrir no topo.
    // O foco NAO se apaga aqui: o navegador dispara hashchange e popstate no
    // mesmo clique, entao esta funcao roda duas vezes e a segunda passada
    // reescreve a ficha. Apagar o foco na primeira deixava o destaque sumir
    // sozinho. Quem limpa e a volta para a lista (renderHome).
    const foco = state.foco ? itemMap.get(state.foco) : null;
    if (foco && foco.emp.id !== emp.id) state.foco = null;
    if (foco && foco.emp.id === emp.id) {
      const alvos = detail.querySelectorAll(`[data-unit-code="${CSS.escape(String(foco.code))}"]`);
      // A gaveta da tipologia precisa estar aberta antes de rolar ate a linha,
      // senao ela nao tem posicao na tela.
      alvos.forEach((el) => { el.classList.add("unit-highlight"); abrirGaveta(el); });
      // O primeiro alvo visivel: a tabela e os cartoes do celular convivem no
      // HTML, e so um dos dois esta na tela.
      const visivel = [...alvos].find((el) => el.getClientRects().length);
      if (visivel) {
        visivel.scrollIntoView({ block: "center", behavior: "auto" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  // Abre a gaveta (tipologia ou quadra) que contem esta linha.
  function abrirGaveta(el) {
    // v429 — a linha pode estar na lista escondida atras do "Ver no prédio".
    const lista = el.closest(".vista-lista");
    if (lista && lista.hidden) mostrarVistaDeUnidades(lista.closest("#unidades"), "lista");
    // v407 — a linha pode estar numa aba escondida: ativa a aba dela antes.
    const painel = el.closest(".painel-tipologia");
    if (painel && painel.hidden) ativarAbaDeTipologia(painel.parentElement, painel.id.replace("painel-tipologia-", ""));
    const gaveta = el.closest("details.unit-group");
    if (gaveta) gaveta.open = true;
  }

  function renderInventory(emp, focusItems = null) {
    if ((emp.grupos || []).length) return renderUnitGroups(emp, focusItems);
    if ((emp.terrenos || []).length) return renderLandInventory(emp, focusItems);
    if ((emp.outros || []).length) return renderOtherInventory(emp, focusItems);
    return "";
  }

  // v213 — duas tipologias iguais viravam dois quadros. No Evolutti a coluna do
  // final 3 e a do final 4 estao em grupos separados no data.js, mas tem o mesmo
  // tipo, a mesma metragem e a mesma garagem: o cliente via "2 dormitorios
  // (1 suite)" duas vezes seguidas, com "a partir de" diferente, como se fossem
  // produtos distintos. E a mesma planta — o que muda e so o numero do
  // apartamento. Entao a vitrine junta as iguais num quadro so, e o "a partir
  // de" passa a ser o menor preco entre todas elas.
  //
  // O data.js continua com os grupos separados de proposito: e por eles que o
  // painel confere a garagem de cada coluna, e cada unidade guarda a sua propria
  // planta e a sua propria area.
  function assinaturaDeTipologia(group) {
    return [group.tipo, group.sufixo, group.area, group.garagem, group.obs]
      .map((parte) => normalizeText(parte || "")).join("|");
  }

  function numeroDoApto(item) {
    const n = parseInt(String(item.code || "").replace(/\D+/g, ""), 10);
    return Number.isFinite(n) ? n : Number.MAX_SAFE_INTEGER;
  }

  // filter(Boolean) tira as vendidas: elas ficam no data.js mas fora do itemMap.
  function blocosDeTipologia(emp, focusKeys = null) {
    const blocos = [];
    const porAssinatura = new Map();
    (emp.grupos || []).forEach((group, groupIndex) => {
      let units = (group.unidades || [])
        .map((unit, unitIndex) => itemMap.get(`${emp.id}:unit:${groupIndex}:${unitIndex}`))
        .filter(Boolean);
      if (focusKeys) units = units.filter((it) => focusKeys.has(it.key));
      if (!units.length) return;
      const assinatura = assinaturaDeTipologia(group);
      const igual = porAssinatura.get(assinatura);
      if (igual) {
        igual.units = igual.units.concat(units);
        igual.juntou = true;
        return;
      }
      const bloco = { group, groupIndex, units, juntou: false };
      porAssinatura.set(assinatura, bloco);
      blocos.push(bloco);
    });
    // Só o quadro que juntou muda de ordem: nele o cliente lê 503, 504, 603, 604…
    // em vez de uma coluna inteira depois da outra.
    blocos.forEach((bloco) => {
      if (bloco.juntou) bloco.units.sort((a, b) => numeroDoApto(a) - numeroDoApto(b));
    });
    // v381 — UM QUADRO POR FINAL, EM TODO EMPREENDIMENTO. Pedido do dono: todos
    // seguem a regra do Boulevard, onde cada final tem o seu quadro. No
    // Renaissance o "2 suites" misturava os finais 03 e 04, e o "3 suites —
    // frente" os finais 01 e 02. Vale na vitrine e no PDF. Só conta como final
    // o numero de apartamento com andar (3 digitos ou mais): a "Sala 04" do
    // terreo nao e final 04 de nada.
    const finalDoApto = (item) => {
      const digitos = String(item.code || "").match(/\d+/)?.[0] || "";
      return digitos.length >= 3 ? digitos.slice(-2) : "";
    };
    const porFinal = [];
    blocos.forEach((bloco) => {
      const finais = new Map();
      bloco.units.forEach((it) => {
        const f = finalDoApto(it);
        if (!finais.has(f)) finais.set(f, []);
        finais.get(f).push(it);
      });
      const jaTemFinal = /\bfinal\b/i.test(bloco.group.sufixo || "");
      if (jaTemFinal || (finais.size === 1 && finais.has(""))) {
        porFinal.push(bloco);
        return;
      }
      [...finais.keys()].sort().forEach((f) => {
        const sufixo = f ? [bloco.group.sufixo, `final ${f}`].filter(Boolean).join(" · ") : bloco.group.sufixo;
        porFinal.push({ ...bloco, group: { ...bloco.group, sufixo }, units: finais.get(f) });
      });
    });
    blocos.length = 0;
    blocos.push(...porFinal);
    // v321 — OS QUADROS SAEM DO MAIS BARATO PARA O MAIS CARO, pelo mesmo
    // "a partir de" que o cliente le no cabecalho de cada um. Pedido do dono:
    // "na ordem de apresentacao dentro de cada empreendimento, coloque pela
    // ordem de valores crescente".
    //
    // A v261 ordenava pelo menor numero de apartamento e so usava o preco para
    // desempatar — no Quality isso fazia a lista sair 550, 470, 580, 510, 430.
    // Agora e o contrario: manda o preco, e o numero do apartamento so decide
    // quando dois quadros comecam no mesmo valor.
    //
    // Quadro sem preco nenhum ("Sob consulta") vai para o FIM: sem valor ele
    // nao tem lugar na escada de precos, e jogar no comeco esconderia o imovel
    // mais barato que tem preco.
    const menorNumero = (bloco) => Math.min(...bloco.units.map(numeroDoApto));
    const menorPreco = (bloco) => Math.min(...bloco.units.map((it) => it.price || Number.MAX_SAFE_INTEGER));
    blocos.sort((a, b) => menorPreco(a) - menorPreco(b) || menorNumero(a) - menorNumero(b));
    return blocos;
  }

  function renderUnitGroups(emp, focusItems = null) {
    const focusKeys = focusItems ? new Set(focusItems.map((f) => f.key)) : null;

    const blocos = blocosDeTipologia(emp, focusKeys);

    // v161 — cada tipologia vira uma gaveta que abre. O Renaissance tem sete
    // tipologias e 49 apartamentos: numa lista so, achar o que o cliente pediu
    // era rolar a tela sem fim. Fechadas, as tipologias cabem todas numa tela e
    // o corretor abre a que interessa. Com uma tipologia so nao ha o que
    // escolher, e no link do cliente ele recebeu unidades escolhidas, nao um
    // catalogo: nos dois casos ja abre aberta.
    const abertoDeSaida = blocos.length <= 1 || Boolean(focusKeys);
    const abas = abasDeTipologia(blocos);

    const renderBloco = ({ group, units }) => {
      // v103 — a area da tipologia fica so no cabecalho. A coluna Area da tabela
      // aparece apenas quando alguma unidade tem area diferente da do grupo.
      const showArea = true;
      // v251 — a coluna Garagem so aparece quando as unidades do quadro
      // levam garagens diferentes; senao ela ja esta na etiqueta do topo.
      const garagem = garagemComum(units);
      const showGarage = !garagem && units.some((it) => it.garage);
      return `
        <details class="unit-group"${abertoDeSaida ? " open" : ""}>
          ${renderGroupHeader(group, units, garagem)}
          <table class="units-table${showGarage ? " com-garagem" : ""}">
            <thead><tr><th>Unidade</th>${showArea ? "<th>Área</th>" : ""}${showGarage ? "<th>Garagem</th>" : ""}<th>Status</th><th>Valor</th><th></th></tr></thead>
            <tbody>${units.map((item) => renderUnitRow(item, showArea, showGarage)).join("")}</tbody>
          </table>
          <div class="mobile-units">${units.map((item) => renderMobileUnit(item, showGarage)).join("")}</div>
        </details>
      `;
    };

    // v407 — modelo B: uma aba por grupo e so o grupo escolhido na tela.
    const corpo = abas
      ? `
        <div class="abas-tipologia" role="tablist" aria-label="Tipologias">
          ${abas.map((aba, i) => `<button type="button" role="tab" class="aba-tipologia" id="aba-tipologia-${i}" aria-controls="painel-tipologia-${i}" aria-selected="${i === 0}" data-aba-tipologia="${i}">${escapeHtml(aba.nome)}</button>`).join("")}
        </div>
        ${abas.map((aba, i) => `<div class="painel-tipologia" role="tabpanel" id="painel-tipologia-${i}" aria-labelledby="aba-tipologia-${i}"${i === 0 ? "" : " hidden"}>${aba.blocos.map(renderBloco).join("")}</div>`).join("")}
      `
      : blocos.map(renderBloco).join("");

    // v429 — com mapa do predio, a pagina abre no desenho ("Ver no prédio") e a
    // lista de sempre fica a um toque, em "Ver em lista".
    const mapa = focusItems ? "" : renderMapaDoPredio(emp);
    const vistas = mapa
      ? `
        <div class="vistas-unidades" role="tablist" aria-label="Como ver as unidades">
          <button type="button" role="tab" data-vista-unidades="predio" aria-selected="true">Ver no prédio</button>
          <button type="button" role="tab" data-vista-unidades="lista" aria-selected="false">Ver em lista</button>
        </div>
        ${mapa}
        <div class="vista-lista" hidden>${corpo}</div>
      `
      : corpo;

    return `
      <section class="content-section" id="unidades">
        <div class="section-title-row"><h2>${focusItems ? (focusItems.length > 1 ? "Suas unidades" : "Sua unidade") : "Unidades e valores"}</h2><p>${mapa ? (emp.mapaPredio.maquete ? DICA_DO_PREDIO_3D : DICA_DO_PREDIO) : DICA_DA_LISTA}</p></div>
        ${vistas}
      </section>
    `;
  }

  // v429 — O MAPA DO PREDIO ("Ver no prédio"). Pedido do dono (16/10/2026),
  // depois de ver o mapa antigo de disponibilidade do Renaissance: tocar no
  // apartamento, no desenho do predio, e abrir a ficha dele ao lado. Entre os
  // desenhos mostrados ele escolheu o do predio inteiro com a ficha a direita
  // (embaixo, no celular), com os apartamentos dos fundos num cinza mais claro.
  // Preco, situacao, area, garagem e planta saem do cadastro — o mapa antigo
  // esta com a tabela de agosto e nao vale.
  //
  // v432 — O CLIENTE TAMBEM VE O MAPA, igual ao do corretor, com as vendidas
  // escritas "Vendido". Ordem do dono (19/10/2026): "claro que o cliente tem
  // que ver o mapa, na verdade ele tem que ver tudo que eu vejo (com excecao
  // do painel administrativo)". Na ficha do cliente nao vao o Compartilhar e o
  // Selecionar, que sao ferramentas da equipe e nao existem na tela dele. So
  // para quem tem `mapaPredio` no data.js (hoje, o Renaissance).
  const DICA_DO_PREDIO = "Toque no apartamento para ver a ficha";
  const DICA_DO_PREDIO_3D = "Gire o prédio e toque no apartamento para ver a ficha";
  const DICA_DA_LISTA = "Toque na tipologia para ver as unidades";

  // Os dois ultimos digitos do apartamento com andar; a "Sala 04" nao tem final.
  function finalDoCodigo(codigo) {
    const digitos = String(codigo || "").match(/\d+/)?.[0] || "";
    return digitos.length >= 3 ? digitos.slice(-2) : "";
  }

  // Todas as unidades do cadastro, inclusive as vendidas: elas ficam fora do
  // itemMap (v113), e por isso o desenho as mostra como "Vendido", sem ficha.
  function unidadesDoPredio(emp) {
    return (emp.grupos || []).flatMap((group, gi) => (group.unidades || []).map((unit, ui) => (
      { code: String(unit.apto), item: itemMap.get(`${emp.id}:unit:${gi}:${ui}`) || null })));
  }

  function renderMapaDoPredio(emp) {
    const mapa = emp.mapaPredio;
    if (!mapa || !(emp.grupos || []).length) return "";
    // v431 — DUAS ABAS, COMO NO MAPA ANTIGO. O predio inteiro numa grade so,
    // com os fundos em cinza (v429), ficou confuso para o dono: "prefiro
    // assim, veja a diferenca na aba para ver os de frente e os de fundos,
    // porem no Renaissance vamos falar em 2 suites os de fundos". Cada aba
    // mostra so os finais dela; o andar que nao tem apartamento daquela aba
    // fica com o quadradinho vazio, para o predio manter o desenho.
    const abas = (mapa.abas || []).filter((aba) => (aba.finais || []).length);
    const terreo = mapa.terreo || [];

    const andares = new Map();
    const doTerreo = [];
    unidadesDoPredio(emp).forEach((u) => {
      const andar = andarDe(u.code);
      if (andar === null) { doTerreo.push(u); return; }
      if (!andares.has(andar)) andares.set(andar, []);
      andares.get(andar).push(u);
    });
    if (!abas.length) return "";

    const celula = (u, larga = false) => {
      const classes = larga ? "predio-u predio-larga" : "predio-u";
      if (!u) return `<span class="${classes} predio-fantasma" aria-hidden="true"></span>`;
      if (!u.item) return `<span class="${classes} predio-vendido" title="${escapeHtml(u.code)} — vendido">Vendido</span>`;
      return `<button type="button" class="${classes} predio-disp" data-predio-item="${u.item.key}" aria-pressed="false" aria-label="${escapeHtml(itemLabel(u.item))}">${escapeHtml(u.code)}<i aria-hidden="true"></i></button>`;
    };
    const linha = (rotulo, conteudo, colunas, classe = "") => `<div class="predio-andar${classe}"><span class="predio-n">${rotulo}</span><div class="predio-us" style="--colunas: ${colunas}">${conteudo}</div></div>`;

    if (doTerreo.length) {
      const ordem = (u) => { const i = terreo.indexOf(u.code); return i < 0 ? terreo.length : i; };
      doTerreo.sort((a, b) => ordem(a) - ordem(b));
    }
    const todosOsFinais = new Set(abas.flatMap((aba) => aba.finais));
    const pisos = [...andares.keys()].sort((a, b) => b - a);

    // v442 — predio de dois blocos (o Quality, "802A" e "802B"): a aba que diz
    // `bloco` mostra so as unidades daquele bloco, senao as duas caem na mesma
    // casinha e uma some.
    const doBloco = (aba) => (u) => !aba.bloco || String(u.code).toUpperCase().endsWith(aba.bloco.toUpperCase());
    const painel = (aba, indice) => {
      const linhas = pisos.map((andar) => {
        const us = andares.get(andar).filter(doBloco(aba));
        if (!us.length) return linha(`${andar}º`, aba.finais.map(() => celula(null)).join(""), aba.finais.length);
        const n = aba.finais.length;
        // Andar de uma unidade so (o 18º) ocupa a largura do predio.
        if (us.length === 1) {
          const daAba = aba.finais.includes(finalDoCodigo(us[0].code)) || (indice === 0 && !todosOsFinais.has(finalDoCodigo(us[0].code)));
          return linha(`${andar}º`, celula(daAba ? us[0] : null, true), n);
        }
        const porFinal = new Map(us.map((u) => [finalDoCodigo(u.code), u]));
        // Final que nenhuma aba lista vai para a primeira, para nao sumir.
        const fora = indice === 0 ? us.filter((u) => !todosOsFinais.has(finalDoCodigo(u.code))) : [];
        return linha(`${andar}º`, aba.finais.map((f) => celula(porFinal.get(f))).join("") + fora.map((u) => celula(u)).join(""), n + fora.length);
      });
      const terreoDaAba = doTerreo.filter(doBloco(aba));
      if (terreoDaAba.length) linhas.push(linha("Térreo", terreoDaAba.map((u) => celula(u)).join(""), terreoDaAba.length, " predio-terreo"));
      return `<div class="predio-painel" data-painel-predio="${indice}"${indice === 0 ? "" : " hidden"}><div class="predio-andares">${linhas.join("")}</div></div>`;
    };

    // v434 — com `maquete` no data.js o predio abre em 3D, e as abas ficam
    // guardadas para o aparelho que nao consegue desenhar o 3D.
    const temAlugado = unidadesDoPredio(emp).some((u) => u.item?.status === "alugado");
    const tresD = mapa.maquete ? `
        <div class="predio-3d" data-predio-3d>
          <p class="predio-3d-carregando">Carregando o prédio…</p>
          <p class="predio-legenda predio-3d-legenda">
            <span class="lg-disp">Disponível</span>
            <span class="lg-vend">Vendido</span>
            ${temAlugado ? `<span class="lg-alug">Alugado · venda para investidor</span>` : ""}
            <span class="lg-sel">Escolhido</span>
          </p>
          <p class="predio-3d-giro">${ICONE_GIRO}<span>Arraste para girar</span></p>
        </div>` : "";

    return `
      <div class="vista-predio">
        ${tresD}
        <div class="predio-desenho"${tresD ? " hidden" : ""}>
          <p class="predio-tit">Escolha a tipologia</p>
          ${abas.length > 1 ? `
          <div class="abas-predio" role="tablist" aria-label="Tipologias do prédio">
            ${abas.map((aba, i) => `<button type="button" role="tab" class="aba-predio" data-aba-predio="${i}" aria-selected="${i === 0}">${escapeHtml(aba.nome)}</button>`).join("")}
          </div>` : ""}
          ${abas.map(painel).join("")}
          <p class="predio-legenda">
            <span class="lg-disp">Disponível</span>
            <span class="lg-vend">Vendido</span>
            <span class="lg-sel">Escolhido</span>
          </p>
        </div>
        <div class="predio-ficha" aria-live="polite">${fichaDoPredio(null)}</div>
      </div>
    `;
  }

  function mostrarAbaDoPredio(vista, indice) {
    if (!vista) return;
    vista.querySelectorAll("[data-aba-predio]").forEach((aba) => aba.setAttribute("aria-selected", String(aba.dataset.abaPredio === String(indice))));
    vista.querySelectorAll("[data-painel-predio]").forEach((painel) => { painel.hidden = painel.dataset.painelPredio !== String(indice); });
  }

  // v449 — o mesmo carrinho da etiqueta de garagem do painel (v357).
  const ICONE_CARRO = '<svg viewBox="0 0 24 16" focusable="false"><path d="M5 6l2-4.2C7.3 1.3 7.8 1 8.4 1h7.2c.6 0 1.1.3 1.4.8L19 6h1.5c1.4 0 2.5 1.1 2.5 2.5V12c0 .6-.4 1-1 1h-1.2a2.5 2.5 0 01-4.9 0H8.1a2.5 2.5 0 01-4.9 0H2c-.6 0-1-.4-1-1V8.5C1 7.1 2.1 6 3.5 6H5zm2.2 0h9.6l-1.5-3.2H8.7L7.2 6z"/></svg>';

  // Vagas de carro do texto de garagem ("1 box duplo + 1 box simples" = 3).
  // Texto fora do padrao ("1 box de garagem", da v450) fica com um carrinho so.
  function vagasDaGaragem(texto) {
    let vagas = 0;
    String(texto).replace(/(\d+)\s*box\s*(duplos?|simples)/gi, (_, n, tipo) => { vagas += Number(n) * (/duplo/i.test(tipo) ? 2 : 1); });
    return vagas || 1;
  }

  // Os textos de cima da ficha: a ficha da tela e a imagem do "Enviar tela"
  // (v468) escrevem os mesmos.
  function textosDaFicha(item) {
    const sufixoDoGrupo = item.group?.sufixo || "";
    const final = finalDoCodigo(item.code);
    const sufixo = /\bfinal\b/i.test(sufixoDoGrupo) || !final ? sufixoDoGrupo : [sufixoDoGrupo, `final ${final}`].filter(Boolean).join(" · ");
    const tipo = [item.group?.tipo, sufixo].filter(Boolean).join(" · ");
    const areas = areasDe(item.area || "");
    // v441 — o tamanho embaixo do nome, como nas listas ("115 m² global ·
    // 65 m² privativo"), na cor da marca e sem negrito: opcao 4 que o dono
    // escolheu, "so nao precisa ser negrito".
    const tamanho = [areas.global && `${areas.global} global`, areas.privativa && `${areas.privativa} privativo`]
      .filter(Boolean).join(" · ") || areas.solta || "";
    // "Box opcional (consultar)" nao e garagem incluida (mesma regra da ficha).
    const garagem = item.garage && !/opcional|consultar/i.test(item.garage) ? item.garage : "";
    return { tipo, tamanho, garagem };
  }

  function fichaDoPredio(item) {
    if (!item) {
      return `
        <p class="predio-ficha-tag">Ficha da unidade</p>
        <p class="predio-ficha-vazia">Toque num apartamento do desenho para ver o valor, as áreas, a garagem e a planta.</p>
      `;
    }
    const { tipo, tamanho, garagem } = textosDaFicha(item);
    // v449 — a garagem embaixo do tamanho, na etiqueta do painel, com um
    // carrinho por vaga (box simples = 1, box duplo = 2): modelo B que o dono
    // escolheu. A linha "Garagem" da lista saiu na v450, a pedido dele ("ja
    // tem ali em cima essa info").
    const carros = garagem ? `<span class="carros" aria-hidden="true">${ICONE_CARRO.repeat(vagasDaGaragem(garagem))}</span>` : "";
    // v451 — sem a lista de baixo (Andar, Area global, Area privativa e
    // Situacao): o dono riscou as quatro, "as infos ja constam ali em cima".
    // v452 — a planta e a planta tecnica lado a lado, em dois quadros
    // pequenos (opcao 4 do modelo C, escolhida pelo dono).
    const plantas = [miniaturaDaPlanta(item, true), botaoDaPlantaTecnica(item)].filter(Boolean);
    // v514 — as etiquetas da unidade (Semimobiliado e afins) na ficha do
    // predio em 3D. Pedido do dono (24/11/2026): o 401A e "semimobiliado" e a
    // ficha do mapa nao dizia.
    const etiquetas = otherTags(item);
    return `
      <p class="predio-ficha-tag">Ficha da unidade</p>
      <h3>${escapeHtml(itemLabel(item))}</h3>
      ${tipo ? `<p class="predio-ficha-tipo">${escapeHtml(tipo)}</p>` : ""}
      ${tamanho ? `<p class="predio-ficha-areas">${escapeHtml(tamanho)}</p>` : ""}
      ${garagem ? `<p class="predio-ficha-garagem">${carros}${escapeHtml(garagem)}</p>` : ""}
      ${etiquetas.length ? `<p class="predio-ficha-tags">${escapeHtml(etiquetas.join(" · "))}</p>` : ""}
      <div class="predio-ficha-valor"><span>Valor</span><strong class="price-value">${money(item.price)}</strong></div>
      ${plantas.length ? `<div class="predio-ficha-plantas">${plantas.join("")}</div>` : ""}
      ${CLIENT_MODE ? "" : `<div class="predio-ficha-botoes">${botaoCompartilharDaLinha(item)}${botaoSelecionarDaLinha(item, state.selected.has(item.key), isMarketable(item.status))}${item.emp?.mapaPredio?.maquete ? botaoEnviarTela(item) : ""}</div>`}
    `;
  }

  // v430 — a planta tecnica do andar, em PDF, como no mapa antigo ("Abrir
  // planta tecnica em PDF"). Pedido do dono (18/10/2026). Cada prancha vale
  // para os andares do carimbo dela (`mapaPredio.plantasTecnicas`).
  const ICONE_PDF = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>';

  function plantaTecnicaDoAndar(item) {
    const andar = andarDe(item?.code);
    if (!andar) return null;
    return (item.emp?.mapaPredio?.plantasTecnicas || []).find((p) => andar >= p.de && andar <= p.ate) || null;
  }

  function botaoDaPlantaTecnica(item) {
    const tecnica = plantaTecnicaDoAndar(item);
    if (!tecnica) return "";
    // v452 — a miniatura da propria prancha, em preto e branco, no lugar do
    // icone de PDF (opcao 4 do modelo C, escolhida pelo dono). Sem miniatura
    // cadastrada, volta o icone.
    const imagem = tecnica.miniatura
      ? `<img class="planta-tecnica-mini" src="${escapeHtml(assetUrl(tecnica.miniatura))}" alt="" loading="lazy">`
      : `<span class="planta-tecnica-icone">${ICONE_PDF}<b>PDF</b></span>`;
    return `<a class="planta-tecnica" href="${escapeHtml(assetUrl(tecnica.pdf))}" target="_blank" rel="noopener">${imagem}<span class="planta-tecnica-texto"><strong>Planta técnica em PDF</strong><small>${escapeHtml(tecnica.legenda)}</small></span></a>`;
  }

  // v468 — "ENVIAR TELA". Pedido do dono (29/10/2026), com o print do 201A do
  // Quality: um botao na ficha do predio que manda ao cliente a IMAGEM da tela
  // — o predio do jeito que esta girado, com o apartamento escolhido pintado,
  // e a ficha dele ao lado. So a imagem: sem texto e sem link ("nao precisa
  // link, somente a imagem printada"). O Compartilhar da unidade e o do
  // empreendimento nao mudaram.
  const ICONE_TELA = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>';
  const CARRO_PATH = "M5 6l2-4.2C7.3 1.3 7.8 1 8.4 1h7.2c.6 0 1.1.3 1.4.8L19 6h1.5c1.4 0 2.5 1.1 2.5 2.5V12c0 .6-.4 1-1 1h-1.2a2.5 2.5 0 01-4.9 0H8.1a2.5 2.5 0 01-4.9 0H2c-.6 0-1-.4-1-1V8.5C1 7.1 2.1 6 3.5 6H5zm2.2 0h9.6l-1.5-3.2H8.7L7.2 6z";

  function botaoEnviarTela(item) {
    return `<button class="unit-action botao-linha botao-enviar-tela" type="button" data-enviar-tela="${item.key}">${ICONE_TELA}<span>Enviar tela</span></button>`;
  }

  const TELA = { marca: "#178fa0", marcaEscura: "#107687", marcaClara: "#e6f2f4", tinta: "#202a32", apagado: "#66727b", linha: "#d9e1e4", fundo: "#eef5f7", garagem: "#e3f1f3" };

  function retanguloRedondo(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }

  // O predio recortado para caber em w x h, sem deformar (cobre a area toda).
  function desenharPredio(g, foto, x, y, w, h, raio = 20) {
    g.save();
    retanguloRedondo(g, x, y, w, h, raio); g.clip();
    g.fillStyle = TELA.fundo; g.fillRect(x, y, w, h);
    const esc = Math.max(w / foto.width, h / foto.height);
    const fw = foto.width * esc, fh = foto.height * esc;
    g.drawImage(foto, x + (w - fw) / 2, y + (h - fh) / 2, fw, fh);
    g.restore();
    g.lineWidth = 2; g.strokeStyle = TELA.linha;
    retanguloRedondo(g, x, y, w, h, raio); g.stroke();
    return { esc, ox: x + (w - fw) / 2, oy: y + (h - fh) / 2 };
  }

  function desenharLegenda(g, x, y, itens, fonte, s = 1) {
    g.font = `400 ${22 * s}px ${fonte}`;
    const larg = Math.max(...itens.map((i) => g.measureText(i.nome).width)) + 70 * s;
    const alt = itens.length * 38 * s + 22 * s;
    const x0 = x - larg;
    g.fillStyle = "rgba(255,255,255,.94)"; retanguloRedondo(g, x0, y, larg, alt, 14 * s); g.fill();
    itens.forEach((i, n) => {
      const cy = y + 30 * s + n * 38 * s;
      g.fillStyle = i.cor; retanguloRedondo(g, x0 + 18 * s, cy - 9 * s, 18 * s, 18 * s, 4 * s); g.fill();
      if (i.borda) { g.strokeStyle = i.borda; g.lineWidth = 2 * s; g.stroke(); }
      g.fillStyle = TELA.tinta; g.textBaseline = "middle"; g.fillText(i.nome, x0 + 48 * s, cy + 1);
    });
  }

  function itensDaLegenda(item) {
    const temAlugado = unidadesDoPredio(item.emp).some((u) => u.item?.status === "alugado");
    return [
      { nome: "Disponível", cor: "#ffffff", borda: "#1f9e7a" },
      { nome: "Vendido", cor: "#5d6870" },
      ...(temAlugado ? [{ nome: "Alugado · venda para investidor", cor: "#cfe3f6", borda: "#2f6fb0" }] : []),
      { nome: "Escolhido", cor: TELA.marca },
    ];
  }

  // Texto que nao cabe na largura diminui ate caber.
  function escrever(g, texto, x, y, larg, peso, tamanho, fonte, cor) {
    g.fillStyle = cor; g.textBaseline = "alphabetic";
    let t = tamanho;
    g.font = `${peso} ${t}px ${fonte}`;
    while (t > 12 && g.measureText(texto).width > larg) { t -= 1; g.font = `${peso} ${t}px ${fonte}`; }
    g.fillText(texto, x, y);
    return t;
  }

  // Os dados da ficha, de cima para baixo, a partir de (x, y).
  function desenharFicha(g, item, x, y, larg, fonte, s = 1) {
    const { tipo, tamanho, garagem } = textosDaFicha(item);
    g.font = `700 ${17 * s}px ${fonte}`;
    const tag = "FICHA DA UNIDADE";
    const tagW = g.measureText(tag).width + 30 * s;
    g.fillStyle = TELA.marcaClara; retanguloRedondo(g, x, y, tagW, 38 * s, 19 * s); g.fill();
    g.fillStyle = TELA.marca; g.textBaseline = "middle"; g.fillText(tag, x + 15 * s, y + 20 * s);
    y += 38 * s;
    // v469 — o nome do empreendimento logo acima do apartamento, a pedido
    // do dono ("faltou nome do empreendimento e prazo de entrega").
    y += 48 * s; escrever(g, item.emp.nome, x, y, larg, 600, 30 * s, fonte, TELA.marcaEscura);
    y += 54 * s; escrever(g, itemLabel(item), x, y, larg, 700, 46 * s, fonte, TELA.tinta);
    if (tipo) { y += 38 * s; escrever(g, tipo, x, y, larg, 400, 26 * s, fonte, TELA.apagado); }
    if (tamanho) { y += 40 * s; escrever(g, tamanho, x, y, larg, 400, 28 * s, fonte, TELA.marcaEscura); }
    if (garagem) {
      y += 22 * s;
      const vagas = vagasDaGaragem(garagem);
      g.font = `600 ${25 * s}px ${fonte}`;
      const carroW = 36 * s, tw = g.measureText(garagem).width;
      const w = 28 * s + vagas * (carroW + 4 * s) + 8 * s + tw;
      g.fillStyle = TELA.garagem; retanguloRedondo(g, x, y, w, 46 * s, 23 * s); g.fill();
      const carro = new Path2D(CARRO_PATH);
      g.fillStyle = TELA.marcaEscura;
      for (let i = 0; i < vagas; i++) {
        g.save(); g.translate(x + 16 * s + i * (carroW + 4 * s), y + 11 * s); g.scale(carroW / 24, carroW / 24); g.fill(carro); g.restore();
      }
      g.textBaseline = "middle"; g.font = `600 ${25 * s}px ${fonte}`;
      g.fillText(garagem, x + 16 * s + vagas * (carroW + 4 * s) + 8 * s, y + 24 * s);
      y += 46 * s;
    }
    // v469 — o prazo de entrega, no mesmo feitio do valor.
    const prazo = semPonto(item.emp.entrega || item.emp.statusLabel || "");
    if (prazo) {
      y += 52 * s; escrever(g, "PRAZO DE ENTREGA", x, y, larg, 600, 20 * s, fonte, TELA.apagado);
      y += 40 * s; escrever(g, prazo, x, y, larg, 600, 30 * s, fonte, TELA.tinta);
    }
    y += 52 * s; escrever(g, "VALOR", x, y, larg, 600, 20 * s, fonte, TELA.apagado);
    y += 56 * s; escrever(g, money(item.price), x, y, larg, 700, 52 * s, fonte, TELA.tinta);
  }

  const LOGO_SENGER = "assets/senger-logo.webp";

  // Modelo B, escolhido pelo dono entre quatro: em pe, do tamanho da tela do
  // celular — o predio em cima, com a legenda, e a ficha embaixo.
  async function montarImagemDaTela(item) {
    if (!predio3dNaTela?.palco?.isConnected) return null;
    const foto = predio3dNaTela.foto(1008, 900);
    const fonte = getComputedStyle(document.body).fontFamily || "system-ui, sans-serif";
    const logo = await carregarImagem(assetUrl(LOGO_SENGER)).catch(() => null);
    const c = document.createElement("canvas");
    c.width = 1080; c.height = 1600;
    const g = c.getContext("2d");
    g.fillStyle = "#f4f7f8"; g.fillRect(0, 0, c.width, c.height);
    desenharPredio(g, foto, 36, 36, 1008, 900);
    desenharLegenda(g, 1024, 56, itensDaLegenda(item), fonte, 0.9);
    g.fillStyle = "#fff"; retanguloRedondo(g, 36, 966, 1008, 598, 20); g.fill();
    g.strokeStyle = TELA.linha; g.lineWidth = 2; g.stroke();
    desenharFicha(g, item, 84, 1006, 900, fonte, 0.95);
    if (logo) { const h = 80, w = logo.naturalWidth * h / logo.naturalHeight; g.drawImage(logo, 1044 - w - 40, 1564 - h - 30, w, h); }
    return new Promise((resolve) => c.toBlob(resolve, "image/jpeg", 0.9));
  }
  // Para os testes: a imagem que o botao monta.
  window.__montarImagemDaTela = (key) => montarImagemDaTela(itemMap.get(key));

  // No celular, a imagem vai sozinha pelo compartilhar do aparelho (escolhe o
  // WhatsApp e o contato). No computador, a imagem e copiada para colar no
  // WhatsApp; sem como copiar, ela e baixada.
  async function enviarTela(item, botao) {
    if (!item) return;
    const rotulo = botao.querySelector("span");
    const antes = rotulo.textContent;
    rotulo.textContent = "Preparando…";
    try {
      const blob = await montarImagemDaTela(item);
      if (!blob) throw new Error("sem imagem");
      const nome = `${item.emp.id}-${codigoSlug(item.code) || "unidade"}.jpg`;
      const arquivo = new File([blob], nome, { type: "image/jpeg" });
      if (aparelhoMovel() && navigator.canShare?.({ files: [arquivo] })) {
        try { await navigator.share({ files: [arquivo] }); } catch (e) { if (e?.name !== "AbortError") throw e; }
      } else if (canCopyImage()) {
        const png = await new Promise((resolve) => { const img = new Image(); img.onload = () => { const c = document.createElement("canvas"); c.width = img.naturalWidth; c.height = img.naturalHeight; c.getContext("2d").drawImage(img, 0, 0); URL.revokeObjectURL(img.src); c.toBlob(resolve, "image/png"); }; img.src = URL.createObjectURL(blob); });
        await navigator.clipboard.write([new ClipboardItem({ "image/png": png })]);
        showToast("Imagem da tela copiada. Cole no WhatsApp.");
      } else {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url; link.download = nome;
        document.body.appendChild(link); link.click(); link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
        showToast("Imagem da tela baixada. Anexe no WhatsApp.");
      }
      registrar("enviou", item.emp.id);
    } catch (_) {
      showToast("Não foi possível montar a imagem da tela.");
    } finally {
      rotulo.textContent = antes;
    }
  }

  function escolherNoPredio(botao) {
    const item = itemMap.get(botao.dataset.predioItem);
    const vista = botao.closest(".vista-predio");
    if (!item || !vista) return;
    vista.querySelectorAll("[data-predio-item]").forEach((b) => {
      b.classList.toggle("predio-sel", b === botao);
      b.setAttribute("aria-pressed", String(b === botao));
    });
    mostrarFichaDoPredio(vista, item);
  }

  function mostrarFichaDoPredio(vista, item) {
    const ficha = vista.querySelector(".predio-ficha");
    ficha.innerHTML = fichaDoPredio(item);
    bindInventoryEvents(ficha);
    // No celular a ficha fica embaixo do desenho: a tela desce ate ela.
    if (window.matchMedia("(max-width: 720px)").matches) {
      // v444 — com o "Voltar empreendimentos" o topo do celular ganhou uma
      // linha; a ficha para logo abaixo dele, seja qual for a altura.
      const topo = document.getElementById("site-header")?.getBoundingClientRect().height || 0;
      ficha.style.scrollMarginTop = `${Math.round(topo) + 12}px`;
      ficha.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }

  function mostrarVistaDeUnidades(secao, vista) {
    if (!secao) return;
    secao.querySelectorAll("[data-vista-unidades]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.vistaUnidades === vista)));
    const predio = secao.querySelector(".vista-predio");
    const lista = secao.querySelector(".vista-lista");
    if (predio) predio.hidden = vista !== "predio";
    if (lista) lista.hidden = vista !== "lista";
    const dica = secao.querySelector(".section-title-row p");
    const tresD = secao.querySelector("[data-predio-3d]");
    if (dica) dica.textContent = vista === "predio" ? (tresD ? DICA_DO_PREDIO_3D : DICA_DO_PREDIO) : DICA_DA_LISTA;
  }

  // v434 — O PREDIO EM 3D, QUE GIRA. Pedido do dono (20/10/2026), depois do
  // mapa em abas: "queria que fosse imagem do predio, e eu pudesse ir girando
  // ele para ver os lados e ver os aptos e salas vendidas e a disposicao".
  // Entre os desenhos mostrados ele escolheu a maquete branca, o vendido em
  // cinza escuro com "Vendido" escrito e o numero de cada apartamento na
  // frente, nos fundos e nas laterais do predio (opcao 3). O desenho sai de
  // `mapaPredio.maquete` (medidas em metros, a rua no lado +z); preco,
  // situacao e planta continuam saindo do cadastro, na mesma ficha do mapa.
  //
  // O three.js (r180, licenca MIT) mora em assets/vendor/three/ e so e baixado
  // quando a pagina tem predio em 3D. Aparelho sem WebGL 2 — ou que perca o
  // desenho no meio — volta para as abas do mapa (v431), que ficam guardadas.
  // v453 — no lugar dos botoes Frente/Lateral/Fundos/De cima, so o aviso de
  // que o predio gira: a seta em circulo e "Arraste para girar", no canto de
  // baixo a esquerda (modelo B, escolhido pelo dono).
  const ICONE_GIRO = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>';
  const TRES = "assets/vendor/three/";
  const COR_3D = {
    livre: 0xffffff, livreBorda: 0x1f9e7a, vendido: 0x5d6870, vendidoBorda: 0x3a434a,
    // v444 — alugado (segue a venda, para investidor): azul claro, modelo 2 do dono.
    alugado: 0xcfe3f6, alugadoBorda: 0x2f6fb0,
    escolhido: 0x178fa0, massa: 0xdfe4e7, massaBorda: 0x5b666e, chao: 0xe5eaec, rua: 0x9aa4aa, fundo: 0xeef5f7,
  };
  let predio3dNaTela = null;

  function webgl2Disponivel() {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      if (!gl) return false;
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      return true;
    } catch (e) { return false; }
  }

  // [y de baixo, y de cima] do andar; 25 cm de folga entre um andar e outro.
  function alturaDoAndar(maquete, andar) {
    const p = (maquete.pavimentos || []).find((pv) => andar >= pv.de && andar <= pv.ate);
    if (!p) return null;
    const y = p.y + (andar - p.de) * p.altura;
    return [y, y + p.altura - 0.25];
  }

  // Uma unidade pode ter mais de uma caixa (a 101 do Premium, em L em volta
  // do hall de entrada): o valor vira uma lista.
  function caixasDaUnidade(maquete, code) {
    const avulsa = maquete.avulsas?.[code];
    if (avulsa) return [].concat(avulsa);
    const andar = andarDe(code);
    const y = andar === null ? null : alturaDoAndar(maquete, andar);
    const regra = y && (maquete.finais || []).find((f) => andar >= f.de && andar <= f.ate);
    const c = regra?.caixas?.[finalDoCodigo(code)];
    return c ? [].concat(c).map((cx) => ({ x: cx.x, z: cx.z, y })) : [];
  }

  function caixasDasMassas(maquete) {
    return (maquete.massas || []).flatMap((m) => {
      if (!m.andares) return [m];
      const lista = [];
      for (let andar = m.andares[0]; andar <= m.andares[1]; andar++) {
        const y = alturaDoAndar(maquete, andar);
        if (y) lista.push({ ...m, y });
      }
      return lista;
    });
  }

  function montarPredio3d(root, emp) {
    if (predio3dNaTela && !predio3dNaTela.palco.isConnected) { predio3dNaTela.desmontar(); predio3dNaTela = null; }
    const palco = root.querySelector("[data-predio-3d]");
    const maquete = emp?.mapaPredio?.maquete;
    if (!palco || !maquete) return;
    const vista = palco.closest(".vista-predio");
    const voltarParaAsAbas = () => {
      if (predio3dNaTela?.palco === palco) { predio3dNaTela.desmontar(); predio3dNaTela = null; }
      palco.remove();
      const desenho = vista.querySelector(".predio-desenho");
      if (desenho) desenho.hidden = false;
      const dica = vista.closest("#unidades")?.querySelector(".section-title-row p");
      if (dica && !vista.hidden) dica.textContent = DICA_DO_PREDIO;
    };
    if (!webgl2Disponivel()) { voltarParaAsAbas(); return; }
    const unidades = unidadesDoPredio(emp);
    const caminho = (arquivo) => new URL(TRES + arquivo, document.baseURI).href;
    Promise.all([import(caminho("three.module.min.js")), import(caminho("OrbitControls.js")), document.fonts?.ready])
      .then(([THREE, { OrbitControls }]) => {
        if (!palco.isConnected) return;
        predio3dNaTela = criarPredio3d(THREE, OrbitControls, palco, maquete, unidades, {
          escolher: (item) => mostrarFichaDoPredio(vista, item),
          falhou: voltarParaAsAbas,
        });
      })
      .catch(voltarParaAsAbas);
  }

  function criarPredio3d(THREE, OrbitControls, palco, maquete, unidades, avisos) {
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(COR_3D.fundo, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    palco.prepend(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 1, 2000);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xc9d2d6, 2.4));
    const sol = new THREE.DirectionalLight(0xffffff, 1.5); sol.position.set(60, 120, 140); scene.add(sol);
    const contra = new THREE.DirectionalLight(0xffffff, 0.8); contra.position.set(-80, 90, -60); scene.add(contra);

    const fonte = getComputedStyle(document.body).fontFamily || "system-ui, sans-serif";
    const meio = (b) => new THREE.Vector3((b.x[0] + b.x[1]) / 2, (b.y[0] + b.y[1]) / 2, (b.z[0] + b.z[1]) / 2);
    // v440 — o contorno de uma unidade feita de varias caixas nao risca a
    // emenda entre elas: o dono viu as linhas verdes no meio do 1302 do
    // Evolutti ("pq essas linhas verdes na vertical?"). Cada aresta perde o
    // pedaco que encosta numa caixa irma; sobra so o contorno de fora.
    const arestasSemEmenda = (b, irmas) => {
      const eixos = ["x", "y", "z"], pts = [], eps = 0.01;
      const dentroDe = (v, f) => v >= f[0] - eps && v <= f[1] + eps;
      eixos.forEach((ax) => {
        const [o1, o2] = eixos.filter((e) => e !== ax);
        [0, 1].forEach((i) => [0, 1].forEach((j) => {
          const fixo = { [o1]: b[o1][i], [o2]: b[o2][j] };
          const cobertos = irmas
            .filter((s) => dentroDe(fixo[o1], s[o1]) && dentroDe(fixo[o2], s[o2]))
            .map((s) => [Math.max(b[ax][0], s[ax][0]), Math.min(b[ax][1], s[ax][1])])
            .filter(([a, z]) => z - a > eps)
            .sort((p, q) => p[0] - q[0]);
          let ini = b[ax][0];
          const pedacos = [];
          cobertos.forEach(([a, z]) => { if (a > ini + eps) pedacos.push([ini, a]); ini = Math.max(ini, z); });
          if (b[ax][1] > ini + eps) pedacos.push([ini, b[ax][1]]);
          pedacos.forEach(([a, z]) => [a, z].forEach((v) => {
            const ponto = { ...fixo, [ax]: v };
            pts.push(ponto.x, ponto.y, ponto.z);
          }));
        }));
      });
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
      return geo;
    };
    const bloco = (b, cor, borda, opacidadeBorda, vidro = false, irmas = []) => {
      const geo = new THREE.BoxGeometry(b.x[1] - b.x[0], b.y[1] - b.y[0], b.z[1] - b.z[0]);
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial(vidro
        ? { color: 0xa9d8e4, roughness: 0.2, metalness: 0, transparent: true, opacity: 0.38, depthWrite: false }
        : { color: cor, roughness: 0.8, metalness: 0 }));
      m.position.copy(meio(b));
      const linhas = new THREE.LineBasicMaterial({ color: borda, transparent: true, opacity: opacidadeBorda });
      const e = irmas.length
        ? new THREE.LineSegments(arestasSemEmenda(b, irmas), linhas)
        : new THREE.LineSegments(new THREE.EdgesGeometry(geo), linhas);
      if (!irmas.length) e.position.copy(m.position);
      scene.add(m, e);
      return m;
    };

    // A placa: o numero no disponivel, "VENDIDO" (espacado) no vendido e o
    // nome do espaco (o salao de festas no lugar do 303 do Boulevard).
    const placa = (texto, estilo) => {
      const c = document.createElement("canvas"); c.width = 512; c.height = 160;
      const g = c.getContext("2d");
      g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = estilo.cor;
      let tamanho = estilo.tamanho;
      g.font = `${estilo.peso} ${tamanho}px ${fonte}`;
      while (tamanho > 30 && g.measureText(texto).width > 480) { tamanho -= 4; g.font = `${estilo.peso} ${tamanho}px ${fonte}`; }
      g.fillText(texto, 256, 86);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      return new THREE.MeshBasicMaterial({ map: t, transparent: true });
    };
    // v444 — o alugado leva o numero e "ALUGADO" embaixo, em azul (modelo 2).
    const placaAlugada = (u) => {
      const c = document.createElement("canvas"); c.width = 512; c.height = 160;
      const g = c.getContext("2d");
      g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#123a63";
      let tamanho = 92;
      g.font = `800 ${tamanho}px ${fonte}`;
      while (tamanho > 30 && g.measureText(u.code).width > 480) { tamanho -= 4; g.font = `800 ${tamanho}px ${fonte}`; }
      g.fillText(u.code, 256, 62);
      g.font = `700 34px ${fonte}`;
      g.fillText("ALUGADO".split("").join("\u200a"), 256, 140);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      return new THREE.MeshBasicMaterial({ map: t, transparent: true });
    };
    const alugada = (u) => u.item?.status === "alugado";
    const placaDaUnidade = (u) => (alugada(u) ? placaAlugada(u) : u.item
      ? placa(u.code, { cor: "#202a32", peso: 800, tamanho: andarDe(u.code) === null ? 80 : 110 })
      : placa("VENDIDO".split("").join("\u200a"), { cor: "#c7ced3", peso: 700, tamanho: 72 }));

    const caixasDeMassa = caixasDasMassas(maquete);
    const comCaixa = unidades.flatMap((u) => caixasDaUnidade(maquete, u.code).map((b) => ({ u, b })));
    const todas = [...caixasDeMassa, ...comCaixa.map((x) => x.b)];
    const dentro = (p) => todas.some((b) => p.x > b.x[0] && p.x < b.x[1] && p.y > b.y[0] && p.y < b.y[1] && p.z > b.z[0] && p.z < b.z[1]);
    // A placa vai em toda parede de fora: frente, fundos e laterais.
    const lados = (b) => [[0, 1, 0, b.z[1], b.x], [0, -1, Math.PI, b.z[0], b.x], [1, 0, Math.PI / 2, b.x[1], b.z], [-1, 0, -Math.PI / 2, b.x[0], b.z]];
    const deFora = (b, [dx, dz, , plano]) => {
      const c = meio(b);
      return !dentro(new THREE.Vector3(dx ? plano + dx * 0.4 : c.x, c.y, dz ? plano + dz * 0.4 : c.z));
    };
    const placas = (b, material, faixa = (dx, dz, largo) => largo) => {
      const c = meio(b);
      const alto = b.y[1] - b.y[0];
      lados(b).forEach((lado) => {
        const [dx, dz, giro, plano] = lado;
        if (!deFora(b, lado)) return;
        const largo = faixa(dx, dz, lado[4]);
        if (!largo) return;
        const centro = (largo[0] + largo[1]) / 2;
        let h = Math.min(2.1, alto * 0.66), w = h * 512 / 160;
        if (w > (largo[1] - largo[0]) * 0.9) { w = (largo[1] - largo[0]) * 0.9; h = w * 160 / 512; }
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
        pl.position.set(dx ? plano + dx * 0.06 : centro, c.y, dz ? plano + dz * 0.06 : centro);
        pl.rotation.y = giro;
        scene.add(pl);
      });
    };
    // O desenho de escada (degraus pintados) na parede de fora do nucleo, para
    // ninguem procurar sala ali: pedido do dono no Premium Office, que escolheu
    // a opcao 2 entre quatro (20/10/2026).
    const pintarEscada = (g, W, H) => {
      const m = Math.round(H * 0.08), n = 7;
      const passoX = (W - 2 * m) / n, passoY = (H - 2 * m) / n;
      g.lineJoin = "round"; g.lineCap = "round";
      g.beginPath(); g.moveTo(m, H - m);
      for (let i = 0; i < n; i++) { g.lineTo(m + i * passoX, H - m - (i + 1) * passoY); g.lineTo(m + (i + 1) * passoX, H - m - (i + 1) * passoY); }
      g.lineTo(W - m, H - m); g.closePath();
      g.fillStyle = "#b4bdc2"; g.fill(); g.strokeStyle = "#7d878e"; g.lineWidth = Math.max(3, H * 0.02); g.stroke();
    };
    const escadas = (b) => {
      const c = meio(b);
      const alto = b.y[1] - b.y[0];
      [[0, 1, 0, b.z[1], b.x], [0, -1, Math.PI, b.z[0], b.x], [1, 0, Math.PI / 2, b.x[1], b.z], [-1, 0, -Math.PI / 2, b.x[0], b.z]].forEach(([dx, dz, giro, plano, largo]) => {
        const fora = new THREE.Vector3(dx ? plano + dx * 0.4 : c.x, c.y, dz ? plano + dz * 0.4 : c.z);
        if (dentro(fora)) return;
        const w = (largo[1] - largo[0]) * 0.86, h = alto * 0.8;
        const cv = document.createElement("canvas"); cv.width = 512; cv.height = Math.max(64, Math.round(512 * h / w));
        pintarEscada(cv.getContext("2d"), cv.width, cv.height);
        const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
        pl.position.set(dx ? plano + dx * 0.06 : c.x, c.y, dz ? plano + dz * 0.06 : c.z);
        pl.rotation.y = giro;
        scene.add(pl);
      });
    };
    const massas = caixasDeMassa.map((b) => {
      // v445 — `vendido: true`: parte vendida que nao tem numero no cadastro
      // (o lugar do 03 no 12o e no 13o do Personalite) sai cinza escuro com
      // "VENDIDO", como as unidades vendidas. Pedido do dono: "tem um ai branco
      // em cima, e se ta vendido tem que ficar cinza como os demais".
      if (b.vendido) {
        const v = bloco(b, COR_3D.vendido, COR_3D.vendidoBorda, 0.8, false);
        placas(b, placa("VENDIDO".split("").join("\u200a"), { cor: "#c7ced3", peso: 700, tamanho: 72 }));
        return v;
      }
      const m = bloco(b, b.cor ? new THREE.Color(b.cor) : COR_3D.massa, b.vidro ? 0x5f9fb0 : COR_3D.massaBorda, b.vidro ? 0.9 : 0.5, b.vidro);
      if (b.rotulo) placas(b, placa(b.rotulo.toUpperCase(), { cor: b.vidro ? "#2f6f80" : "#7d878e", peso: 700, tamanho: 64 }));
      if (b.escada) escadas(b);
      return m;
    });
    // v438 — unidade feita de varias caixas (o Evolutti contorna a escada)
    // escrevia o numero em cada pedaco da mesma parede, e os pedacos sem
    // numero pareciam andar vazio (o dono: "pq nao estao preenchidos andares
    // inteiros conforme planta?"). Cada lado da unidade leva um numero so, no
    // meio da parede inteira dela — os pedacos no mesmo plano somados.
    const paredes = new Map();
    comCaixa.forEach(({ u, b }) => lados(b).forEach((lado) => {
      if (!deFora(b, lado)) return;
      const [dx, dz, , plano, largo] = lado;
      const chave = `${u.code}|${dx},${dz}|${plano.toFixed(2)}`;
      const p = paredes.get(chave);
      if (!p) paredes.set(chave, { lado: `${u.code}|${dx},${dz}`, b, de: largo[0], ate: largo[1] });
      else { p.de = Math.min(p.de, largo[0]); p.ate = Math.max(p.ate, largo[1]); }
    }));
    const maisLargo = new Map();
    paredes.forEach((p) => {
      const atual = maisLargo.get(p.lado);
      if (!atual || atual.ate - atual.de < p.ate - p.de) maisLargo.set(p.lado, p);
    });
    const clicaveis = comCaixa.map(({ u, b }) => {
      const irmas = comCaixa.filter((x) => x.u.code === u.code && x.b !== b).map((x) => x.b);
      const cor = alugada(u) ? COR_3D.alugado : u.item ? COR_3D.livre : COR_3D.vendido;
      const borda = alugada(u) ? COR_3D.alugadoBorda : u.item ? COR_3D.livreBorda : COR_3D.vendidoBorda;
      const m = bloco(b, cor, borda, u.item ? 0.9 : 0.8, false, irmas);
      m.userData = u;
      m.corDaUnidade = cor;
      placas(b, placaDaUnidade(u), (dx, dz) => {
        const p = maisLargo.get(`${u.code}|${dx},${dz}`);
        return p && p.b === b ? [p.de, p.ate] : null;
      });
      return m;
    });

    // Chao e rua, e a camera olhando para o meio da torre.
    const caixa = new THREE.Box3();
    todas.forEach((b) => caixa.expandByPoint(new THREE.Vector3(b.x[0], b.y[0], b.z[0])).expandByPoint(new THREE.Vector3(b.x[1], b.y[1], b.z[1])));
    const torre = new THREE.Box3();
    comCaixa.filter((x) => andarDe(x.u.code) !== null).forEach(({ b }) => torre.expandByPoint(new THREE.Vector3(b.x[0], 0, b.z[0])).expandByPoint(new THREE.Vector3(b.x[1], 0, b.z[1])));
    if (torre.isEmpty()) torre.copy(caixa);
    const chao = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: COR_3D.chao, roughness: 1 }));
    chao.rotation.x = -Math.PI / 2; chao.position.set((caixa.min.x + caixa.max.x) / 2, caixa.min.y - 0.1, (caixa.min.z + caixa.max.z) / 2);
    const rua = new THREE.Mesh(new THREE.PlaneGeometry(400, 14), new THREE.MeshStandardMaterial({ color: COR_3D.rua, roughness: 1 }));
    rua.rotation.x = -Math.PI / 2; rua.position.set(chao.position.x, caixa.min.y - 0.05, caixa.max.z + 9);
    scene.add(chao, rua);
    // v445 — predio de esquina: a segunda rua, do lado que `ruaLateral` diz
    // ("esquerda" ou "direita"). Pedido do dono no Prime, no Evolutti e no
    // Personalite: "falta a rua cinza... pois ambos sao de esquina".
    if (maquete.ruaLateral === "esquerda" || maquete.ruaLateral === "direita") {
      const lateral = new THREE.Mesh(new THREE.PlaneGeometry(14, 400), new THREE.MeshStandardMaterial({ color: COR_3D.rua, roughness: 1 }));
      lateral.rotation.x = -Math.PI / 2;
      lateral.position.set(maquete.ruaLateral === "direita" ? caixa.max.x + 9 : caixa.min.x - 9, caixa.min.y - 0.04, chao.position.z);
      scene.add(lateral);
    }

    const altura = caixa.max.y - caixa.min.y;
    // `distancia` afasta a camera no predio largo e baixo (o Premium Office).
    const raio = 2.2 * altura * (maquete.distancia || 1);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set((torre.min.x + torre.max.x) / 2, caixa.min.y + altura * 0.47, (torre.min.z + torre.max.z) / 2);
    controls.enableDamping = true; controls.enablePan = false; controls.maxPolarAngle = Math.PI * 0.49;
    controls.minDistance = raio * 0.27; controls.maxDistance = raio * 1.75;
    // No celular o dedo de cima para baixo continua rolando a pagina; de lado, gira.
    renderer.domElement.style.touchAction = "pan-y";

    let pedido = 0;
    const desenhar = () => { if (pedido) return; pedido = requestAnimationFrame(() => { pedido = 0; if (controls.update()) desenhar(); renderer.render(scene, camera); }); };
    controls.addEventListener("change", desenhar);

    // O predio abre de frente; daqui para a frente quem gira e o arrastar.
    const FRENTE = [0.42, 0.18];
    const raioAgora = () => raio * Math.max(1, 0.95 / camera.aspect);
    const girar = (az, el) => {
      const r = raioAgora(), t = controls.target;
      camera.position.set(t.x + Math.sin(az) * Math.cos(el) * r, t.y + Math.sin(el) * r, t.z + Math.cos(az) * Math.cos(el) * r);
      controls.update();
      desenhar();
    };
    // A rodinha do mouse continua rolando a pagina; aproxima com Ctrl (ou o pinça do touchpad).
    palco.addEventListener("wheel", (e) => { if (!e.ctrlKey && !e.metaKey) e.stopPropagation(); }, { capture: true });

    // Toque: so vale o toque parado (arrastar e girar). Vendido nao tem ficha.
    let escolhida = [];
    const escolher = (m) => {
      escolhida.forEach((x) => x.material.color.setHex(x.corDaUnidade));
      escolhida = clicaveis.filter((x) => x.userData.code === m.userData.code);
      escolhida.forEach((x) => x.material.color.setHex(COR_3D.escolhido));
      desenhar();
      avisos.escolher(m.userData.item);
    };
    const ray = new THREE.Raycaster(), ponto = new THREE.Vector2();
    const alvoEm = (e) => {
      const r = renderer.domElement.getBoundingClientRect();
      ponto.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ponto, camera);
      const hit = ray.intersectObjects([...clicaveis, ...massas])[0];
      return hit && hit.object.userData.item ? hit.object : null;
    };
    let inicio = null;
    renderer.domElement.addEventListener("pointerdown", (e) => { inicio = [e.clientX, e.clientY]; });
    renderer.domElement.addEventListener("pointerup", (e) => {
      if (!inicio || Math.hypot(e.clientX - inicio[0], e.clientY - inicio[1]) > 6) return;
      inicio = null;
      const m = alvoEm(e);
      if (m) escolher(m);
    });
    renderer.domElement.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" && !e.buttons) renderer.domElement.style.cursor = alvoEm(e) ? "pointer" : ""; });
    renderer.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); avisos.falhou(); });

    const medir = () => {
      const w = palco.clientWidth, h = palco.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); desenhar();
    };
    const observador = new ResizeObserver(medir);
    observador.observe(palco);
    medir(); girar(...FRENTE);
    palco.querySelector(".predio-3d-carregando")?.remove();
    palco.classList.add("pronto");

    // Para os testes: onde o apartamento aparece na tela, e girar sem animacao.
    palco.predio3d = {
      pontoDe: (code) => {
        // Unidade de varias caixas: vale o pedaco que se ve dali (o primeiro
        // pode estar escondido atras do resto do predio).
        const pedacos = clicaveis.filter((x) => x.userData.code === code);
        if (!pedacos.length) return null;
        const r = renderer.domElement.getBoundingClientRect();
        const visto = pedacos.find((m) => {
          const p = m.position.clone().project(camera);
          ray.setFromCamera(new THREE.Vector2(p.x, p.y), camera);
          return ray.intersectObjects([...clicaveis, ...massas])[0]?.object.userData.code === code;
        }) || pedacos[0];
        const p = visto.position.clone().project(camera);
        return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height };
      },
      girar: (graus, el = 0.2) => { girar(graus * Math.PI / 180, el); renderer.render(scene, camera); },
    };

    return {
      palco,
      // v468 — o "Enviar tela": o predio do jeito que esta na tela agora. O
      // desenho e copiado logo depois de desenhar, antes de o navegador
      // limpar o quadro.
      // Com largura e altura, desenha nesse formato (o predio inteiro, sem
      // recorte) e depois volta ao tamanho da tela.
      foto: (largura, altura) => {
        const antes = camera.aspect, pr = renderer.getPixelRatio();
        if (largura && altura) {
          renderer.setPixelRatio(1); renderer.setSize(largura, altura, false);
          camera.aspect = largura / altura; camera.updateProjectionMatrix();
        }
        controls.update();
        renderer.render(scene, camera);
        const c = document.createElement("canvas");
        c.width = renderer.domElement.width; c.height = renderer.domElement.height;
        c.getContext("2d").drawImage(renderer.domElement, 0, 0);
        if (largura && altura) {
          renderer.setPixelRatio(pr);
          camera.aspect = antes; camera.updateProjectionMatrix();
          medir();
        }
        return c;
      },
      // Onde o apartamento aparece nessa foto, em pixels dela.
      desmontar: () => {
        observador.disconnect(); controls.dispose(); cancelAnimationFrame(pedido);
        scene.traverse((o) => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } });
        renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove();
      },
    };
  }

  // v407 — AS ABAS DA PAGINA DO EMPREENDIMENTO. Pedido do dono (9/10/2026),
  // com o print do Renaissance: a lista de tipologias uma embaixo da outra
  // ficava ruim de achar. Ele escolheu o modelo B (abas) e mandou valer em
  // todos. Cada grupo do data.js diz a sua aba no campo `aba`; a tipologia sem
  // `aba` num empreendimento que tem abas cai numa aba com o proprio nome.
  //
  // Ordem das abas: da mais barata para a mais cara (o mesmo menor valor da
  // v321), e sala e loja sempre por ultimo — no Renaissance isso da 2 suites,
  // 3 suites frente, 3 suites superiores e Salas comerciais, como ele pediu.
  // Dentro da aba os quadros seguem do mais barato para o mais caro.
  //
  // Sem abas quando nenhum grupo tem `aba` (Personalite, Prime) ou quando sobra
  // uma aba so — no link do cliente com unidades de um grupo so, por exemplo.
  function abasDeTipologia(blocos) {
    if (!blocos.some((bloco) => bloco.group.aba)) return null;
    const porNome = new Map();
    blocos.forEach((bloco) => {
      const nome = bloco.group.aba || bloco.group.tipo;
      if (!porNome.has(nome)) porNome.set(nome, { nome, blocos: [] });
      porNome.get(nome).blocos.push(bloco);
    });
    if (porNome.size < 2) return null;
    const comercial = (aba) => (/\b(salas?|lojas?)\b/i.test(aba.nome) ? 1 : 0);
    const menorPreco = (aba) => Math.min(...aba.blocos.flatMap((b) => b.units.map((it) => it.price || Number.MAX_SAFE_INTEGER)));
    return [...porNome.values()].sort((a, b) => comercial(a) - comercial(b) || menorPreco(a) - menorPreco(b));
  }

  function ativarAbaDeTipologia(root, indice) {
    root.querySelectorAll("[data-aba-tipologia]").forEach((aba) => {
      aba.setAttribute("aria-selected", String(aba.dataset.abaTipologia === String(indice)));
    });
    root.querySelectorAll(".painel-tipologia").forEach((painel) => {
      painel.hidden = painel.id !== `painel-tipologia-${indice}`;
    });
  }

  // v103 — a unidade so tem area propria quando ela existe e e diferente da tipologia.
  function hasOwnArea(item) {
    if (!item || !item.area) return false;
    const groupArea = item.group?.area || "";
    return normalizeText(item.area) !== normalizeText(groupArea);
  }

  // v103 — "Casa Suspensa" nao e uma etiqueta comum: e a unidade da mesma tipologia
  // com area aberta maior (antes chamada de terraco). Fica no grupo dos iguais, so
  // apresentada de forma diferente.
  const CASA_SUSPENSA = "Casa suspensa";
  const isCasaSuspensa = (tag) => normalizeText(tag) === normalizeText(CASA_SUSPENSA);
  const casaSuspensaTag = (item) => (item.tags || []).some(isCasaSuspensa);
  const otherTags = (item) => (item.tags || []).filter((tag) => !isCasaSuspensa(tag));

  // v103 — modelo A: faixa colorida com o tipo em destaque e a area/garagem em etiquetas.
  function renderGroupHeader(group, units = [], garagem = null) {
    const chips = String(group.area || "")
      .split("·")
      .map((part) => part.trim())
      .filter(Boolean);
    const box = String(garagem === null ? group.garagem || "" : garagem).trim();
    if (box) chips.push(box);
    return `
      <summary class="unit-group-header">
        <div class="unit-group-main">
          <h3>${escapeHtml(group.tipo)}${group.sufixo ? ` <span class="unit-group-sufixo">${escapeHtml(group.sufixo)}</span>` : ""}</h3>
          ${chips.length ? `<div class="unit-group-chips">${chips.map((chip) => `<span>${escapeHtml(chip)}</span>`).join("")}</div>` : ""}
          ${group.obs ? `<p class="unit-group-obs">${escapeHtml(group.obs)}</p>` : ""}
        </div>
        ${cantoDaGaveta(units)}
      </summary>
    `;
  }

  // O canto direito do cabecalho: o "a partir de" e a setinha. v383/v384
  // tinham tirado o valor da tipologia e da quadra; v407 — o dono pediu de
  // volta, so ali, ao lado do "Ver unidades" (print de 9/10/2026). O PDF e o
  // resumo continuam sem. Quantas ha continua fora (v107).
  function cantoDaGaveta(units = []) {
    const precos = units.map((it) => it.price).filter((preco) => preco > 0);
    const desde = precos.length ? Math.min(...precos) : 0;
    return `
      <div class="unit-group-aside">
        ${desde ? `<span class="unit-group-preco"><span class="unit-group-desde">a partir de</span> <strong class="price-value">${money(desde)}</strong></span>` : ""}
        <span class="unit-group-toggle"></span>
      </div>
    `;
  }

  // v420 — a planta na linha da unidade (modelo D, escolhido pelo dono em
  // 13/10/2026 entre quatro desenhados): uma miniatura da planta DAQUELA
  // unidade, que abre em tela cheia no toque. Antes as plantas ficavam todas
  // juntas em "Imagens e planta", e era ruim de achar a de cada apartamento.
  // Fica fora da caixa dos botoes da equipe (.unit-actions), que o cliente nao
  // ve: a planta o cliente tambem ve. So aparece quando a unidade aponta para
  // uma planta em imagem que existe na galeria.
  function plantaDaUnidade(item) {
    if (!item || item.kind !== "unit" || !item.planta) return null;
    const nome = (src) => String(src || "").split("/").pop().replace(/\.[a-z0-9]+$/i, "");
    return mediaFor(item.emp).find((m) => nome(m.src) === item.planta && !/\.pdf(?:$|\?)/i.test(m.src)) || null;
  }

  function miniaturaDaPlanta(item, comTipo = false) {
    const planta = plantaDaUnidade(item);
    if (!planta) return "";
    // v452 — na ficha do mapa, o tipo da planta embaixo do "Ver planta"
    // ("Planta humanizada"), tirado da legenda dela. Legenda que diz so
    // "Planta" fica sem a segunda linha.
    const tipo = comTipo ? String(planta.legenda || "").split(" — ")[0].trim() : "";
    const texto = tipo && !/^planta$/i.test(tipo)
      ? `<span class="planta-mini-texto"><strong>Ver planta</strong><small>${escapeHtml(tipo)}</small></span>`
      : "<span>Ver planta</span>";
    return `<button class="planta-mini" type="button" data-planta-item="${escapeHtml(item.key)}" aria-label="Ver a planta do ${escapeHtml(itemLabel(item))}"><img src="${escapeHtml(assetUrl(planta.src))}" alt="" loading="lazy">${texto}</button>`;
  }

  function abrirPlantaDaUnidade(item) {
    const planta = plantaDaUnidade(item);
    if (!planta) return;
    abrirVisor([{ src: planta.src, legenda: `${itemLabel(item)} — ${planta.legenda || "Planta"}` }], 0);
  }

  // v421 — os botoes da linha no modelo C (escolhido pelo dono em 13/10/2026
  // entre quatro desenhados): deitados, da mesma altura da planta, com o
  // simbolo do WhatsApp no Compartilhar e uma caixinha de marcar no
  // Selecionar. O que cada um faz nao mudou: o WhatsApp abre a mesma escolha de
  // envio, e a caixinha marca a unidade para a selecao.
  const ICONE_WHATSAPP_LINHA = '<svg class="ic-wa" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#25D366" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/><path fill="#fff" d="M8.6 7.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.3-.1.6.5.9 1.2 1.7 2 2.3.6.4 1 .6 1.3.7.2.1.4 0 .5-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.4 0 .6-.2 1.3-.7 1.7-.6.5-1.4.7-2.2.5-1.6-.4-3.1-1.3-4.3-2.5-1.1-1.1-2-2.4-2.5-3.8-.3-.9 0-1.9.6-2.6z"/></svg>';
  const CAIXA_DE_MARCAR = '<span class="caixa-marcar" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>';

  function botaoCompartilharDaLinha(item) {
    return `<button class="unit-action botao-linha" type="button" data-share-item="${item.key}">${ICONE_WHATSAPP_LINHA}<span>Compartilhar</span></button>`;
  }

  function botaoSelecionarDaLinha(item, selected, selectable) {
    return `<button class="selection-control botao-linha ${selected ? "selected" : ""}" type="button" data-select-item="${item.key}" ${selectable ? "" : "disabled"}>${CAIXA_DE_MARCAR}<span class="rotulo-selecao">${selected ? "Selecionado" : "Selecionar"}</span></button>`;
  }

  function renderUnitRow(item, showArea = true, showGarage = true) {
    const selectable = isMarketable(item.status);
    const selected = state.selected.has(item.key);
    return `
      <tr data-unit-code="${escapeHtml(String(item.code))}">
        <td>
          <strong>${escapeHtml(itemLabel(item))}</strong>
          ${casaSuspensaTag(item) ? `<br><span class="casa-suspensa-tag">${CASA_SUSPENSA}</span>` : ""}
          ${otherTags(item).length ? `<br><small>${escapeHtml(otherTags(item).join(" · "))}</small>` : ""}
        </td>
        ${showArea ? `<td${hasOwnArea(item) ? ` class="unit-own-area"` : ""}>${escapeHtml(item.area || "—")}</td>` : ""}
        ${showGarage ? `<td>${escapeHtml(item.garage || "—")}</td>` : ""}
        <td><span class="status-pill status-${item.status}">${escapeHtml(STATUS_LABELS[item.status] || item.status)}</span></td>
        <td><strong class="price-value">${money(item.price)}</strong></td>
        <td><div class="unit-linha-fim">${miniaturaDaPlanta(item)}<div class="unit-actions">${botaoCompartilharDaLinha(item)}${botaoSelecionarDaLinha(item, selected, selectable)}</div></div></td>
      </tr>
    `;
  }

  function renderMobileUnit(item, showGarage = false) {
    const selectable = isMarketable(item.status);
    const selected = state.selected.has(item.key);
    return `
      <article class="mobile-unit-card${plantaDaUnidade(item) ? " com-planta" : ""}" data-unit-code="${escapeHtml(String(item.code))}">
        ${miniaturaDaPlanta(item)}
        <div class="mobile-unit-line">
          <div class="mobile-unit-id">
            <strong>${escapeHtml(itemLabel(item))}</strong>
            <span class="status-pill status-${item.status}">${escapeHtml(STATUS_LABELS[item.status] || item.status)}</span>
          </div>
          <strong class="price-value mobile-unit-price">${money(item.price)}</strong>
        </div>
        ${casaSuspensaTag(item)
          ? `<p class="mobile-unit-casa"><span>${CASA_SUSPENSA}</span>${hasOwnArea(item) ? escapeHtml(item.area) : ""}</p>`
          : hasOwnArea(item) ? `<p class="mobile-unit-area">Esta unidade: ${escapeHtml(item.area)}</p>` : ""}
        ${showGarage && item.garage ? `<p class="mobile-unit-area">Garagem: ${escapeHtml(item.garage)}</p>` : ""}
        ${otherTags(item).length ? `<p class="mobile-unit-tags">${escapeHtml(otherTags(item).join(" · "))}</p>` : ""}
        <div class="mobile-unit-actions">${botaoCompartilharDaLinha(item)}${botaoSelecionarDaLinha(item, selected, selectable)}</div>
      </article>
    `;
  }

  function renderLandInventory(emp, focusItems = null) {
    const focusKeys = focusItems ? new Set(focusItems.map((f) => f.key)) : null;
    const items = focusKeys ? itemsFor(emp).filter((it) => focusKeys.has(it.key)) : itemsFor(emp);

    // v161 — a quadra faz aqui o papel da tipologia: o Nova Vila Rica III tem 83
    // lotes, e numa tabela unica achar o da quadra certa era rolar sem fim.
    const quadras = new Map();
    items.forEach((item) => {
      const chave = String(item.quadra || "");
      if (!quadras.has(chave)) quadras.set(chave, []);
      quadras.get(chave).push(item);
    });
    const abertoDeSaida = quadras.size <= 1 || Boolean(focusKeys);

    return `
      <section class="content-section" id="unidades">
        <div class="section-title-row"><h2>Lotes e valores</h2><p>Toque na quadra para ver os lotes</p></div>
        ${[...quadras.entries()].map(([quadra, lotes]) => `
          <details class="unit-group" data-abre="lotes"${abertoDeSaida ? " open" : ""}>
            <summary class="unit-group-header">
              <div class="unit-group-main">
                <h3>${quadra ? `Quadra ${escapeHtml(quadra)}` : "Lotes"}</h3>
                ${(() => {
                  const ruas = unique(lotes.map((lote) => lote.rua));
                  return ruas.length ? `<div class="unit-group-chips">${ruas.map((rua) => `<span>${escapeHtml(rua)}</span>`).join("")}</div>` : "";
                })()}
              </div>
              ${cantoDaGaveta(lotes)}
            </summary>
            <table class="units-table">
              <thead><tr><th>Lote</th><th>Área</th><th>Rua</th><th>Status</th><th>Valor</th><th></th></tr></thead>
              <tbody>${lotes.map((item) => renderOpportunityRow(item, item.rua)).join("")}</tbody>
            </table>
            <div class="mobile-units">${lotes.map((item) => renderMobileOpportunity(item, item.rua)).join("")}</div>
          </details>
        `).join("")}
      </section>
    `;
  }

  function renderOtherInventory(emp, focusItems = null) {
    const focusKeys = focusItems ? new Set(focusItems.map((f) => f.key)) : null;
    const items = focusKeys ? itemsFor(emp).filter((it) => focusKeys.has(it.key)) : itemsFor(emp);
    return `
      <section class="content-section" id="unidades">
        <div class="section-title-row"><h2>Imóveis disponíveis</h2><p>Oportunidades complementares</p></div>
        <table class="units-table">
          <thead><tr><th>Imóvel</th><th>Área</th><th>Local</th><th>Status</th><th>Valor</th><th></th></tr></thead>
          <tbody>${items.map((item) => renderOpportunityRow(item, item.local, item.description)).join("")}</tbody>
        </table>
        <div class="mobile-units">${items.map((item) => renderMobileOpportunity(item, item.local, item.description)).join("")}</div>
      </section>
    `;
  }

  function renderOpportunityRow(item, secondary, description = "") {
    const selectable = isMarketable(item.status);
    const selected = state.selected.has(item.key);
    return `
      <tr data-unit-code="${escapeHtml(String(item.code))}">
        <td><strong>${escapeHtml(itemLabel(item))}</strong>${description ? `<br><small>${escapeHtml(description)}</small>` : ""}${botaoDoMapa(item)}</td>
        <td>${escapeHtml(item.area || "—")}</td>
        <td>${escapeHtml(secondary || "—")}</td>
        <td><span class="status-pill status-${item.status}">${escapeHtml(STATUS_LABELS[item.status] || item.status)}</span></td>
        <td><strong class="price-value">${item.pricePrefix ? `${escapeHtml(item.pricePrefix)} ` : ""}${money(item.price)}</strong></td>
        <td><div class="unit-actions">${botaoCompartilharDaLinha(item)}${botaoSelecionarDaLinha(item, selected, selectable)}</div></td>
      </tr>
    `;
  }

  function renderMobileOpportunity(item, secondary, description = "") {
    const selectable = isMarketable(item.status);
    const selected = state.selected.has(item.key);
    return `
      <article class="mobile-unit-card" data-unit-code="${escapeHtml(String(item.code))}">
        <div class="mobile-unit-head"><strong>${escapeHtml(itemLabel(item))}</strong><span class="status-pill status-${item.status}">${escapeHtml(STATUS_LABELS[item.status] || item.status)}</span></div>
        ${description ? `<p class="mobile-unit-note">${escapeHtml(description)}</p>` : ""}
        ${botaoDoMapa(item)}
        <div class="mobile-unit-meta">
          <div><span>Área</span><strong>${escapeHtml(item.area || "—")}</strong></div>
          <div><span>Valor</span><strong class="price-value">${item.pricePrefix ? `${escapeHtml(item.pricePrefix)} ` : ""}${money(item.price)}</strong></div>
        </div>
        <div class="mobile-unit-actions">${botaoCompartilharDaLinha(item)}${botaoSelecionarDaLinha(item, selected, selectable)}</div>
      </article>
    `;
  }

  function bindInventoryEvents(root) {
    root.querySelectorAll("[data-aba-tipologia]").forEach((aba) => aba.addEventListener("click", () => ativarAbaDeTipologia(aba.closest("#unidades"), aba.dataset.abaTipologia)));
    root.querySelectorAll("[data-share-item]").forEach((button) => button.addEventListener("click", () => openSendChoice(itemMap.get(button.dataset.shareItem))));
    root.querySelectorAll("[data-select-item]").forEach((button) => button.addEventListener("click", () => toggleSelection(button.dataset.selectItem)));
    root.querySelectorAll("[data-map-item]").forEach((button) => button.addEventListener("click", () => abrirMapaDoLote(itemMap.get(button.dataset.mapItem))));
    root.querySelectorAll("[data-planta-item]").forEach((button) => button.addEventListener("click", () => abrirPlantaDaUnidade(itemMap.get(button.dataset.plantaItem))));
    root.querySelectorAll("[data-vista-unidades]").forEach((button) => button.addEventListener("click", () => mostrarVistaDeUnidades(button.closest("#unidades"), button.dataset.vistaUnidades)));
    root.querySelectorAll("[data-enviar-tela]").forEach((button) => button.addEventListener("click", () => enviarTela(itemMap.get(button.dataset.enviarTela), button)));
    root.querySelectorAll("[data-predio-item]").forEach((button) => button.addEventListener("click", () => escolherNoPredio(button)));
    root.querySelectorAll("[data-aba-predio]").forEach((button) => button.addEventListener("click", () => mostrarAbaDoPredio(button.closest(".vista-predio"), button.dataset.abaPredio)));
  }

  // "Ver no mapa" — o loteamento traz o mapa e a posicao de cada lote
  // (emp.mapaLotes). O ponto e desenhado na propria imagem, num canvas, para
  // acompanhar o zoom do visor sem precisar de camada por cima.
  function pontoDoLote(item) {
    const mapa = item && item.emp && item.emp.mapaLotes;
    const ponto = mapa && mapa.pontos && mapa.pontos[`${item.quadra}-${item.numero}`];
    return mapa && ponto ? { mapa, ponto } : null;
  }

  function botaoDoMapa(item) {
    if (item.kind !== "land" || !pontoDoLote(item)) return "";
    return `<button class="map-link" type="button" data-map-item="${item.key}">📍 Ver no mapa</button>`;
  }

  function marcarLoteNaImagem(img, ponto) {
    const W = img.naturalWidth, H = img.naturalHeight;
    const canvas = document.createElement("canvas");
    canvas.width = W; canvas.height = H;
    const c = canvas.getContext("2d");
    c.drawImage(img, 0, 0, W, H);
    const x = ponto[0] * W, y = ponto[1] * H;
    const r = W * 0.03;
    const vermelho = "#e11d2e";
    // Aro em volta do lote.
    c.lineWidth = r * 0.5; c.strokeStyle = "#fff"; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
    c.lineWidth = r * 0.26; c.strokeStyle = vermelho; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
    // Seta apontando para o aro (por cima; por baixo quando o lote esta no topo).
    const abaixo = y - r * 4.4 < 0;
    const sinal = abaixo ? 1 : -1;
    const ponta = y + sinal * r * 1.35, base = y + sinal * r * 3.1, topo = y + sinal * r * 4.6, larg = r * 0.85, haste = r * 0.32;
    c.beginPath();
    c.moveTo(x, ponta); c.lineTo(x - larg, base); c.lineTo(x - haste, base); c.lineTo(x - haste, topo);
    c.lineTo(x + haste, topo); c.lineTo(x + haste, base); c.lineTo(x + larg, base); c.closePath();
    c.lineJoin = "round"; c.lineWidth = r * 0.28; c.strokeStyle = "#fff"; c.stroke();
    c.fillStyle = vermelho; c.fill();
    return canvas.toDataURL("image/jpeg", 0.92);
  }

  function abrirMapaDoLote(item) {
    const achado = pontoDoLote(item);
    if (!achado) return;
    const base = { src: achado.mapa.src, legenda: itemLabel(item) };
    const img = new Image();
    img.onload = () => {
      try { base.pronta = marcarLoteNaImagem(img, achado.ponto); } catch (_) { /* abre sem a marca */ }
      abrirVisor([base], 0, "O lote está marcado com a seta e o círculo vermelho. Toque na imagem para aproximar.");
    };
    img.onerror = () => abrirVisor([base], 0);
    img.src = assetUrl(achado.mapa.src);
  }

  function enterpriseMessage(emp, includePrices) {
    // v464 — a descricao da mensagem e o TEXTO DO "SOBRE O EMPREENDIMENTO"
    // (emp.localizacao, editado no painel desde a v459), o mesmo que a pagina
    // mostra; sem ele, a tagline, como a pagina faz. Pedido do dono (27/10/2026):
    // "quero q a msg do whats use o texto do sobre".
    const lines = [
      `*${emp.nome} — Construtora Senger*`,
      cidadeDe(emp),
      emp.localizacao || emp.tagline || emp.entrega || "",
      "",
    ];
    // v99 — a mensagem NAO diz mais quantas opcoes existem na tabela. Anunciar
    // "43 opcoes comercializaveis" tirava a urgencia da venda: passava a ideia de
    // que sobra escolha e da pra decidir depois. Decisao do dono, vale para todos
    // os empreendimentos. A contagem segue na tela do corretor, que precisa dela.
    if (includePrices) {
      lines.push(`Valores a partir de: *${minPrice(emp) ? money(minPrice(emp)) : "sob consulta"}*`);
    } else {
      lines.push("Consulte valores e condições.");
    }
    if (emp.entrega) lines.push(`Entrega: ${semPonto(emp.entrega)}`);
    if (condicoesDe(emp)) lines.push(`Pagamento: ${condicoesDe(emp)}`);
    lines.push("", `Tabela ${META.mesTabela || ""}. Valores e disponibilidade sujeitos a alteração.`);
    return lines.filter((line, index, array) => line !== "" || array[index - 1] !== "").join("\n");
  }

  // Resumo do portfolio para o cliente que ainda nao sabe o que quer:
  // nome, cidade, prazo de entrega e valor inicial de cada empreendimento.
  // v90 — a lista vai como LINK, no mesmo molde dos links de empreendimento e de unidade.
  // O texto antigo (um bloco com todos os empreendimentos) saia no WhatsApp com a foto SO do
  // primeiro e os demais sem imagem — o proprio dono vetou ("nao da pra mandar isso nunca").
  // Agora: mensagem curta + link; o cliente abre a vitrine com todos, cada um com a sua foto.
  function listClientLink(enterprises) {
    const ids = enterprises.map((emp) => emp.id).join(",");
    if (enterprises.length === 1) return pontePara(enterprises[0].id, `lista=${ids}`);
    return ponteDaMontagem(enterprises, `lista=${ids}`) || linkCliente(`lista=${ids}`);
  }

  function carregarImagem(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  // v92 — a imagem da mensagem e um BANNER DE FAIXAS DIAGONAIS (estilo escolhido pelo dono a
  // partir de um exemplo real de material de lancamento): as fachadas dividem a faixa em
  // diagonais separadas por filetes bronze, com o cabecalho da marca em serifada e o nome de
  // cada empreendimento discreto na base da faixa. SEM preco (decisao dele: valor fica pro
  // link e pra conversa). Qualquer quantidade fecha a linha sem sobrar espaco; ate 6 fotos —
  // com 7+, a ultima faixa vira "+N veja no link". Historico: a v90 mandava so a capa do
  // primeiro (vetado), a v91 usou cartoes claros (vetado como simples demais pra imovel de
  // R$ 1 milhao+).
  // v174 — o `rodape` muda conforme o envio: no link, "veja no link"; na mensagem
  // com descricao nao ha link nenhum, entao a linha aponta para o proprio texto.
  async function montarMosaicoLista(enterprises, rodape = "Fotos, valores e disponibilidade no link") {
    if (enterprises.length < 2) return null; // 1 so: a capa dele e a imagem certa
    const MAX = 6;
    const visiveis = enterprises.length > MAX ? enterprises.slice(0, MAX - 1) : enterprises.slice(0, MAX);
    const extras = enterprises.length - visiveis.length;
    const imgs = await Promise.all(visiveis.map((emp) => carregarImagem(assetUrl(cardImage(emp)))));
    const blocos = visiveis.map((emp, i) => ({ emp, img: imgs[i] })).filter((b) => b.img);
    if (blocos.length < 2) return null;
    const total = blocos.length + (extras > 0 ? 1 : 0);
    const SERIF = "Georgia, 'Times New Roman', serif";
    const SANS = "system-ui, -apple-system, sans-serif";
    const BRONZE = "#b08d57";
    const W = 1500, BANNER = 680, HEAD = 120, FOOT = 110, SKEW = 110, LINHA = 7;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = HEAD + BANNER + FOOT;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#14181c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#f4efe8";
    ctx.font = `600 44px ${SERIF}`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.fillText("Construtora Senger", W / 2, 52);
    ctx.font = `500 24px ${SANS}`;
    ctx.fillStyle = BRONZE;
    ctx.fillText("SELEÇÃO EXCLUSIVA DE EMPREENDIMENTOS", W / 2, 96);
    const y0 = HEAD, y1 = HEAD + BANNER;
    const passo = (W + SKEW) / total;
    const cover = (img, x, y, w, h) => {
      const s = Math.max(w / img.width, h / img.height);
      const iw = img.width * s, ih = img.height * s;
      ctx.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
    };
    const faixa = (i, pintar) => {
      const xTopo = -SKEW + i * passo, xBase = xTopo + SKEW;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(xTopo + (i === 0 ? -SKEW : 0), y0);
      ctx.lineTo(xTopo + passo, y0);
      ctx.lineTo(xBase + passo, y1);
      ctx.lineTo(xBase + (i === 0 ? -SKEW : 0), y1);
      ctx.closePath();
      ctx.clip();
      pintar(xTopo, xBase);
      ctx.restore();
      if (i > 0) { // filete bronze na divisa
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(xTopo - LINHA / 2, y0);
        ctx.lineTo(xTopo + LINHA / 2, y0);
        ctx.lineTo(xBase + LINHA / 2, y1);
        ctx.lineTo(xBase - LINHA / 2, y1);
        ctx.closePath();
        const lg = ctx.createLinearGradient(0, y0, 0, y1);
        lg.addColorStop(0, "#d8b87e");
        lg.addColorStop(0.5, "#b08d57");
        lg.addColorStop(1, "#d8b87e");
        ctx.fillStyle = lg;
        ctx.fill();
        ctx.restore();
      }
    };
    blocos.forEach((bloco, i) => faixa(i, (xTopo) => {
      cover(bloco.img, Math.max(0, xTopo - 140), y0, passo + 280, BANNER);
      const cx = xTopo + passo / 2 + SKEW / 2;
      const grad = ctx.createLinearGradient(0, y1 - 120, 0, y1);
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(1, "rgba(0,0,0,.78)");
      ctx.fillStyle = grad;
      ctx.fillRect(xTopo - SKEW, y1 - 120, passo + SKEW * 2, 120);
      ctx.fillStyle = "#f4efe8";
      ctx.textAlign = "center";
      ctx.font = `600 ${total > 4 ? 26 : 32}px ${SERIF}`;
      ctx.textBaseline = "bottom";
      ctx.fillText(bloco.emp.nome, cx, y1 - 18, passo - 30);
    }));
    if (extras > 0) faixa(total - 1, (xTopo) => {
      ctx.fillStyle = "#1d242c";
      ctx.fillRect(xTopo - SKEW, y0, passo + SKEW * 2, BANNER);
      // centro recuado da borda pra caber o "veja no link" inteiro na ultima faixa
      const cx = Math.min(xTopo + passo / 2 + SKEW / 2, W - 130);
      ctx.fillStyle = "#f4efe8";
      ctx.textAlign = "center";
      ctx.font = `700 96px ${SERIF}`;
      ctx.textBaseline = "middle";
      ctx.fillText(`+${extras}`, cx, y0 + BANNER / 2 - 26);
      ctx.fillStyle = BRONZE;
      ctx.font = `500 28px ${SANS}`;
      ctx.fillText("veja no link", cx, y0 + BANNER / 2 + 48);
    });
    ctx.fillStyle = BRONZE;
    ctx.fillRect(0, y1, W, 3);
    ctx.fillStyle = "#9aa4ab";
    ctx.textAlign = "center";
    ctx.font = `500 26px ${SANS}`;
    ctx.textBaseline = "middle";
    ctx.fillText(rodape, W / 2, y1 + FOOT / 2 + 2);
    ctx.textAlign = "left";
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.88));
    return blob ? new File([blob], "selecao-senger.jpg", { type: "image/jpeg" }) : null;
  }

  async function sharePortfolio() {
    const enterprises = portfolioList();
    if (!enterprises.length) return;
    const nomes = enterprises.map((emp) => emp.nome);
    const resumoNomes = nomes.length <= 3 ? nomes.join(", ") : `${nomes.slice(0, 3).join(", ")} e mais ${nomes.length - 3}`;
    const text = [
      `*Construtora Senger — Seleção de ${enterprises.length === 1 ? "empreendimento" : "empreendimentos"}*`,
      resumoNomes,
      "",
      "👇 Clique no link abaixo para ver cada um com fotos, valores e disponibilidade:",
      listClientLink(enterprises),
    ].join("\n");
    await sendShare(text, "Seleção Construtora Senger", enterprises.map(coverPhoto));
  }

  // v418 — Compartilhar, no topo: manda o link do SISTEMA para outro corretor.
  // Pedido do dono (13/10/2026): no app instalado nao aparece o endereco, e
  // ninguem decora o link do GitHub. Vai como texto, igual a todo envio (v333):
  // a foto vem pela previa da ponte l/portfolio/ — a montagem dos predios,
  // gravada por tools/gerar-montagens.js. Sem ?cliente e sem os dados de "Meu
  // contato" no link: quem recebe e corretor e usa o sistema inteiro.
  function linkDoSistema() {
    const raiz = location.pathname.replace(/\/[^/]*$/, "/");
    return `${location.origin}${raiz}l/portfolio/`;
  }

  async function compartilharSistema() {
    const text = [
      "👇 Clique no link abaixo para abrir:",
      linkDoSistema(),
    ].join("\n");
    await sendShare(text, "Construtora Senger", [{ src: "assets/preview/portfolio.jpg", nome: "Portfólio Construtora Senger" }]);
  }

  const semPonto = (texto = "") => String(texto).trim().replace(/\.$/, "");

  // "172 m² global · 132 m² privativo" -> "172m² global e 132m² privativos"
  function areaResumo(area = "") {
    const g = String(area).match(/([\d.,]+)\s*m²\s*global/i);
    const p = String(area).match(/([\d.,]+)\s*m²\s*privativ/i);
    if (g && p) return `${g[1]}m² global e ${p[1]}m² privativos`;
    if (g) return `${g[1]}m² global`;
    if (p) return `${p[1]}m² privativos`;
    return String(area).trim();
  }

  // 902 -> 9, 1302 -> 13, 802A -> 8. Sem andar para salas e terrenos.
  function andarDe(codigo) {
    const m = String(codigo).match(/^(\d+)\d{2}[A-Za-z]?$/);
    return m ? Number(m[1]) : null;
  }

  // "Outros Imóveis" e um agrupamento, nao um predio: a unidade fala por si.
  const titulo = (item) => (item.emp.id === "outros"
    ? `*${itemLabel(item)}*`
    : `*${item.emp.nome} — ${itemLabel(item)}*`);

  // A localizacao ja traz a cidade; usa-la evita repetir "Carazinho" no titulo.
  // v520 — o "localizacao" virou o texto do "Sobre" no painel (v459); quando ele
  // e um texto de varias linhas (o do Nova Vila Rica III), nao e endereco: a
  // mensagem usa so a cidade, para nao crescer ate o "Ler mais" do WhatsApp.
  const ondeFica = (item) => {
    const local = item.emp.id === "outros" ? item.local : item.emp.localizacao;
    return (local && !String(local).includes("\n") ? local : "") || cidadeDe(item.emp);
  };

  function itemBullets(item) {
    const bullets = [];
    // v382 — "Casa suspensa" segue a regra de todo titulo: so a primeira maiuscula.
    const etiquetas = (item.tags || []).map((t) => (isCasaSuspensa(t) ? CASA_SUSPENSA : t.toLowerCase()));
    // A linha do prazo de entrega ja diz se e novo, pronto ou pre-lancamento:
    // aqui so entra o status que muda a oferta (alugado).
    const cond = item.status !== "disponivel" ? (STATUS_LABELS[item.status] || item.status).toLowerCase() : "";
    const primeiro = [cond, ...etiquetas].filter(Boolean).join(" e ");
    if (primeiro) bullets.push(primeiro.replace(/^./, (c) => c.toUpperCase()));

    const tipo = item.group?.tipo;
    const privativa = item.area ? areaResumo(item.area) : "";
    if (tipo && privativa) bullets.push(`${tipo}, ${privativa}`);
    else if (tipo) bullets.push(tipo);
    else if (privativa) bullets.push(privativa);

    // Box opcional nao acompanha a unidade; o valor sem box ja e informado no rodape.
    if (item.garage && !/opcional|consultar/i.test(item.garage)) bullets.push(item.garage);
    const andar = andarDe(item.code);
    if (andar) bullets.push(`${andar}º andar`);
    if (item.rua) bullets.push(`Rua ${item.rua}`);
    if (item.local && item.emp.id !== "outros") bullets.push(item.local);
    if (item.description) bullets.push(semPonto(item.description));

    // v520 — os diferenciais do predio (lazer, hall, piscinas...) sairam da mensagem
    // da unidade. Com eles o texto passava de ~700 caracteres, o WhatsApp escondia o
    // fim atras do "Ler mais" e o link aparecia cortado (".../materia"): quem tocava
    // nele caia numa pagina de erro. Eles continuam na pagina que o link abre.
    return bullets;
  }

  function itemMessage(item, includePrice) {
    const emp = item.emp;
    const lines = [titulo(item), semPonto(ondeFica(item)) + "."];

    // Prazo de entrega logo no topo: data prevista, "Pronto para morar" ou "Pre-lancamento".
    const prazo = emp.id !== "outros" ? semPonto(emp.entrega || emp.statusLabel || "") : "";
    if (prazo) lines.push(`🗓️ ${prazo}`);
    lines.push("");

    itemBullets(item).forEach((b) => lines.push(`✅ ${b}`));
    lines.push("");

    // Observacoes ficam coladas no valor: elas explicam o que o preco inclui.
    if (includePrice) lines.push(`💰 *${money(item.price)}*`);
    else lines.push("💰 Valor sob consulta.");

    const pagamento = item.pagamento || condicoesDe(emp);
    if (pagamento) lines.push(`${pagamento}.`);
    if (item.notes) lines.push(semPonto(item.notes) + ".");
    lines.push("", `Tabela ${META.mesTabela || ""}. Valores e disponibilidade sujeitos a alteração.`);
    return lines.join("\n");
  }

  // photos: [{ src, nome }] — uma por empreendimento presente na mensagem.
  function openShareModal(text, photos = []) {
    const modal = document.getElementById("share-modal");
    const textarea = document.getElementById("share-modal-text");
    const list = document.getElementById("share-modal-photos");
    const hint = document.getElementById("share-modal-hint");
    // Toda mensagem sai assinada por quem esta enviando (quando ele preencheu seus dados).
    const assinatura = assinaturaTexto();
    textarea.value = assinatura ? `${text}\n\n👤 ${assinatura}` : text;
    document.getElementById("share-modal-copy").textContent = "Copiar mensagem";

    list.innerHTML = photos.map((photo, index) => `
      <div class="share-photo-row">
        <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.nome)}" loading="lazy">
        <div class="share-photo-info">
          <span class="share-photo-name">${escapeHtml(photo.nome)}</span>
          <div class="share-photo-buttons">
            ${canCopyImage() ? `<button class="button button-primary" type="button" data-copy-photo="${index}">Copiar foto</button>` : ""}
            <button class="button button-outline" type="button" data-download-photo="${index}">Baixar</button>
          </div>
        </div>
      </div>
    `).join("");
    list.hidden = !photos.length;
    list.querySelectorAll("[data-copy-photo]").forEach((button) => {
      button.addEventListener("click", () => copySharePhoto(photos[Number(button.dataset.copyPhoto)].src, button));
    });
    list.querySelectorAll("[data-download-photo]").forEach((button) => {
      const foto = photos[Number(button.dataset.downloadPhoto)];
      button.addEventListener("click", () => baixarFotoJpeg(foto.src, foto.nome, button));
    });
    hint.textContent = photos.some((photo) => photo.montagem)
      ? "A primeira imagem já traz todos os selecionados numa foto só: cole ela no WhatsApp e depois cole a mensagem. As demais são as fotos separadas, se preferir mandar uma a uma."
      : photos.length > 1
        ? `São ${photos.length} empreendimentos: copie e cole cada foto no WhatsApp, depois cole a mensagem.`
        : "No WhatsApp: cole a foto primeiro, depois cole a mensagem na legenda.";

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

const canCopyImage = () => Boolean(window.ClipboardItem && navigator.clipboard?.write);

  // WhatsApp Web aceita imagem colada; o PNG e o formato que a area de
  // transferencia do navegador aceita de forma confiavel.
  async function copySharePhoto(src, button) {
    if (!src || !canCopyImage()) return;
    try {
      const image = new Image();
      image.crossOrigin = "anonymous";
      image.src = src;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      canvas.getContext("2d").drawImage(image, 0, 0);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("sem blob");
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      button.textContent = "Copiada!";
      showToast("Foto copiada. Cole no WhatsApp.");
    } catch (_) {
      showToast("Não foi possível copiar a foto. Use \"Baixar\".");
    }
  }

  function closeShareModal() {
    const modal = document.getElementById("share-modal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  function copyShareModalText() {
    const textarea = document.getElementById("share-modal-text");
    const copyButton = document.getElementById("share-modal-copy");
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    let copied = false;
    try { copied = document.execCommand("copy"); } catch (_) { copied = false; }
    if (copied) {
      copyButton.textContent = "Copiado!";
      showToast("Mensagem copiada.");
      return;
    }
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(textarea.value).then(() => {
        copyButton.textContent = "Copiado!";
        showToast("Mensagem copiada.");
      }).catch(() => showToast("Selecione o texto acima e copie manualmente."));
      return;
    }
    showToast("Selecione o texto acima e copie manualmente.");
  }

  // v160 — as fotos do site passaram a ser webp (bem mais leves na rua, no 4G).
  // Mas o WhatsApp trata webp como FIGURINHA: a foto do empreendimento chegaria
  // como sticker, sem legenda e sem virar imagem no album do cliente. Entao tudo
  // que SAI do site para o cliente e reconvertido em JPEG na hora.
  async function comoJpeg(imageUrl, qualidade = 0.9) {
    const img = await carregarImagem(imageUrl);
    if (!img || !img.naturalWidth) return null;
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d");
    // Fundo branco: PNG e webp podem ter transparencia, e JPEG nao — sem isto
    // a parte transparente sai preta.
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);
    return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", qualidade));
  }

  async function loadShareFile(imageUrl) {
    if (!imageUrl || !navigator.canShare) return null;
    try {
      const blob = await comoJpeg(imageUrl);
      if (!blob) return null;
      return new File([blob], "foto.jpg", { type: "image/jpeg" });
    } catch (_) {
      return null;
    }
  }

  // O "Baixar" do modal tambem entrega JPEG, pelo mesmo motivo: o corretor
  // salva a foto e anexa no WhatsApp na mao.
  async function baixarFotoJpeg(src, nome, button) {
    const rotulo = button.textContent;
    button.textContent = "Preparando…";
    try {
      const blob = await comoJpeg(src);
      if (!blob) throw new Error("sem blob");
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${String(nome || "foto").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w-]+/g, "-").toLowerCase()}.jpg`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      button.textContent = rotulo;
    } catch (_) {
      button.textContent = rotulo;
      showToast("Não foi possível baixar a foto.");
    }
  }

  // v325 — o WhatsApp entrega a foto e joga a descricao fora. O dono conferiu no
  // WhatsApp comum E no Business: nos dois chegou so a imagem. O site manda as duas
  // coisas juntas (conferido no Chromium: os 452 caracteres da descricao mais a
  // montagem, no mesmo envio), entao nao ha nada aqui que obrigue o WhatsApp a
  // guardar o texto. A rede de seguranca e esta: a mensagem vai para a memoria do
  // aparelho na hora do envio e, se chegar so a foto, basta segurar o campo do
  // WhatsApp e colar. O formato do envio NAO muda — continua a foto da capa com a
  // descricao, como sempre foi (v324).
  async function copiarTextoDoEnvio(text) {
    if (!text) return false;
    let copiou = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        copiou = true;
      }
    } catch (_) { copiou = false; }
    if (!copiou) {
      // Aparelho antigo, ou sem permissao de area de transferencia: o jeito de sempre.
      try {
        const campo = document.createElement("textarea");
        campo.value = text;
        campo.setAttribute("readonly", "");
        campo.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0";
        document.body.appendChild(campo);
        campo.select();
        campo.setSelectionRange(0, text.length);
        copiou = document.execCommand("copy");
        campo.remove();
      } catch (_) { copiou = false; }
    }
    if (copiou) showToast("Mensagem copiada, caso precise colar.");
    return copiou;
  }

  // `arquivo`: imagem ja montada para o envio. `null` diz "vai sem foto" — e o caso
  // de varios empreendimentos sem montagem, em que a capa de um so engana o cliente.
  // Deixando de fora, a foto sai da primeira da lista, como sempre.
  // v326 — NENHUM envio leva arquivo anexado. Anexo e texto nao vao juntos no
  // WhatsApp de hoje: quando ha arquivo, o texto e descartado e chega so a foto.
  // A foto passa a vir da PREVIA DO LINK, que e o que as paginas-ponte fazem.
  // No computador, que nao tem compartilhamento nativo, a janela de copiar/baixar
  // continua mostrando as fotos para o corretor salvar.
  // v333 — A FOTO VEM PELA PREVIA DO LINK. Nao vai arquivo anexado em envio
  // nenhum: o WhatsApp/Chrome do celular do dono passou a descartar a legenda
  // quando vai foto (provado em 21/09 com o site exato de 17/08 no aparelho
  // dele — chegou so a foto). Toda mensagem termina com o link do imovel, e e
  // pela previa desse link que a foto aparece, no mesmo balao, em cima do
  // texto. Para varios empreendimentos, a previa e a MONTAGEM das fachadas,
  // gerada antes (tools/gerar-montagens.js) e servida pela ponte l/sel/.
  //
  // No computador nao ha compartilhamento nativo que sirva: abre a janela de
  // copiar/baixar, com o texto (que ja leva o link) e as fotos. Nunca mais um
  // navigator.share so com texto no PC — era o "so vai o texto, sem a imagem".
  const aparelhoMovel = () => navigator.userAgentData?.mobile === true
    || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  async function sendShare(text, title = "Construtora Senger", photos = []) {
    if (navigator.share && aparelhoMovel()) {
      try {
        await navigator.share({ text });
        copiarTextoDoEnvio(text).catch(() => {});
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    await copiarTextoDoEnvio(text);
    openShareModal(text, photos);
  }

  const coverPhoto = (emp) => ({ src: assetUrl(cardImage(emp)), nome: emp.nome });
  // tools/gerar-montagens.js abre o site no Chromium e chama isto para gravar
  // as montagens de previa (assets/preview/sel/). Nao e usado pela pagina.
  window.__montarMosaicoLista = montarMosaicoLista;

  // Os empreendimentos da selecao, na ordem em que apareceram e sem repetir.
  function empreendimentosDe(items) {
    const vistos = new Set();
    return items.reduce((emps, item) => {
      if (!vistos.has(item.emp.id)) { vistos.add(item.emp.id); emps.push(item.emp); }
      return emps;
    }, []);
  }

  // A montagem entra tambem na janela de copiar/baixar (computador, ou celular sem
  // compartilhamento nativo), como primeira foto da lista. O endereco temporario da
  // anterior e liberado a cada nova montagem.
  let urlMontagem = "";
  function fotoDaMontagem(file) {
    if (urlMontagem) URL.revokeObjectURL(urlMontagem);
    urlMontagem = URL.createObjectURL(file);
    return { src: urlMontagem, nome: "Seleção — todos numa imagem", montagem: true };
  }

  // Uma foto por empreendimento, sem repetir quando ha varias unidades do mesmo.
  function coverPhotosFor(items) {
    const seen = new Set();
    return items.reduce((photos, item) => {
      if (!seen.has(item.emp.id)) { seen.add(item.emp.id); photos.push(coverPhoto(item.emp)); }
      return photos;
    }, []);
  }

  // v100 — o link do cliente passa por uma pagina-ponte (l/<empreendimento>/).
  // Ela existe so pra fazer a foto certa aparecer na previa do WhatsApp: o robo
  // que monta essa previa nao roda o JavaScript do site, entao, lendo o
  // index.html unico do portfolio, ele nunca saberia se o link e do Renaissance
  // ou do Boulevard — mostraria sempre a mesma foto generica. A ponte e um
  // arquivo por empreendimento, com o nome e a foto daquele predio escritos
  // dentro, e redireciona na hora pro endereco de sempre, com os mesmos
  // parametros. Gerada por tools/gerar-pontes.js; rodar apos mexer em data.js.
  // v458 — o link leva a versao do site (?v=457). O WhatsApp do aparelho guarda
  // a previa de um endereco que ja mandou e nao busca de novo: a previa do
  // Nova Vila Rica III virou a capa na v455, o endereco da imagem ganhou o
  // ?v= na v457, e o dono continuou vendo a foto antiga, porque o ENDERECO DA
  // PAGINA era o mesmo de sempre. Com a versao no link, cada publicacao e um
  // link novo para o WhatsApp, e a previa e buscada de novo. A ponte repassa a
  // query ao portfolio, que ignora o v=.
  const comVersaoDoSite = (query = "") => {
    const v = APP_VERSION.replace(/^v/, "");
    return /^\d+$/.test(v) ? [query, `v=${v}`].filter(Boolean).join("&") : query;
  };

  function pontePara(empId, query = "") {
    const raiz = location.pathname.replace(/\/[^/]*$/, "/");
    const q = comVersaoDoSite(comCorretor(query));
    return `${location.origin}${raiz}l/${empId}/${q ? `?${q}` : ""}`;
  }

  // v160 — ponte DA UNIDADE. A previa do WhatsApp passa a falar do apartamento
  // enviado ("Renaissance — Apto 501, 2 suites, 99 m²") em vez de repetir a
  // chamada do predio. O ?u= ja vai escrito dentro da ponte; aqui so segue o
  // que o corretor acrescenta (o WhatsApp dele).
  function ponteDaUnidade(item) {
    const raiz = location.pathname.replace(/\/[^/]*$/, "/");
    const nome = codigoSlug(item.code);
    if (!nome) return pontePara(item.emp.id, `u=${encodeURIComponent(item.code)}`);
    const q = comVersaoDoSite(comCorretor());
    return `${location.origin}${raiz}l/${item.emp.id}/u/${nome}/${q ? `?${q}` : ""}`;
  }

  // Link do cliente sem passar por ponte (varios empreendimentos de uma vez):
  // nao ha uma foto so que represente todos, entao segue direto pro portfolio.
  function linkCliente(query = "") {
    const q = comCorretor(query);
    return `${location.origin}${location.pathname}?cliente${q ? `&${q}` : ""}`;
  }

  function clientLinkFor(emp) {
    return pontePara(emp.id);
  }

  // Envia o link travado no empreendimento, com a foto de capa e um texto
  // explicando o que fazer. O cliente ve fotos, plantas e opcoes, sem
  // conseguir navegar para o resto do portfolio.
  async function shareClientLink(emp) {
    avisarSemContato();
    registrar("enviou", emp.id);
    const url = clientLinkFor(emp);
    const text = [
      `*${emp.nome} — Construtora Senger*`,
      cidadeDe(emp),
      "",
      "👇 Clique no link abaixo para ver fotos, plantas, valores e todas as informações:",
      url,
    ].join("\n");
    await sendShare(text, emp.nome, [coverPhoto(emp)]);
  }

  // v326 — a foto agora vai pela PREVIA DO LINK, nao anexada. O WhatsApp do dono
  // passou a descartar o texto sempre que a mensagem leva arquivo anexado: ele
  // conferiu no WhatsApp comum, no Business, com a montagem e com a foto de capa
  // de um predio so — nos quatro casos chegou a imagem sozinha, sem uma linha de
  // descricao. O codigo do envio estava igual ao de agosto, quando chegava certo
  // (conferido commit a commit), entao o que mudou foi o WhatsApp, e nao ha como
  // obriga-lo a guardar a legenda.
  //
  // O que continua funcionando nos proprios prints do dono e a mensagem SEM anexo:
  // o texto chega inteiro e a foto aparece na previa do link, no mesmo balao. E
  // para isso que as paginas-ponte existem (l/<emp>/ e l/<emp>/u/<n>/): cada uma
  // carrega o nome e a foto daquele predio.
  //
  // Por isso a descricao vai com o link no fim e sem arquivo anexado (o `null`
  // no sendShare). O cliente recebe uma mensagem so, com a foto em cima e a
  // descricao inteira embaixo — que e o que o dono sempre pediu.
  function linkDoItem(item) { return ponteDaUnidade(item); }

  function shareEnterprise(emp, includePrices) {
    if (!emp) return;
    registrar("enviou", emp.id);
    const text = [
      enterpriseMessage(emp, includePrices),
      "",
      "👇 Clique no link abaixo para mais informações:",
      clientLinkFor(emp),
    ].join("\n");
    sendShare(text, emp.nome, [coverPhoto(emp)]);
  }

  function shareItem(item, includePrice) {
    if (!item) return;
    registrar("enviou", item.emp.id);
    const text = [
      itemMessage(item, includePrice),
      "",
      "👇 Clique no link abaixo para mais informações:",
      linkDoItem(item),
    ].join("\n");
    sendShare(text, `${item.emp.nome} — ${itemLabel(item)}`, [coverPhoto(item.emp)]);
  }

  // Link do modo cliente apontando para a unidade: abre o empreendimento
  // travado e rola ate a linha do apartamento, destacada.
  async function shareUnitLink(item) {
    avisarSemContato();
    registrar("enviou", item.emp.id);
    const emp = item.emp;
    const url = ponteDaUnidade(item);
    const text = [
      `*${emp.nome} — ${itemLabel(item)}*`,
      cidadeDe(emp),
      "",
      "👇 Clique no link abaixo para ver fotos, planta, valores e todas as informações desta unidade:",
      url,
    ].join("\n");
    await sendShare(text, `${emp.nome} — ${itemLabel(item)}`, [coverPhoto(emp)]);
  }

  function openSendChoice(item) {
    if (!item) return;
    const modal = document.getElementById("send-choice");
    document.getElementById("send-choice-title").textContent = `${item.emp.nome} — ${itemLabel(item)}`;
    const message = document.getElementById("choice-message");
    const link = document.getElementById("choice-link");
    message.onclick = () => { closeSendChoice(); shareItem(item, true); };
    link.onclick = () => { closeSendChoice(); shareUnitLink(item); };
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeSendChoice() {
    const modal = document.getElementById("send-choice");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  function toggleSelection(key) {
    const item = itemMap.get(key);
    if (!item || !isMarketable(item.status)) return;
    if (state.selected.has(key)) state.selected.delete(key);
    else state.selected.add(key);
    saveSelection();
    updateSelectionUi();

    document.querySelectorAll("[data-select-item]").forEach((button) => {
      if (button.dataset.selectItem !== key) return;
      const selected = state.selected.has(key);
      button.classList.toggle("selected", selected);
      const rotulo = button.querySelector(".rotulo-selecao") || button;
      rotulo.textContent = selected ? "Selecionado" : "Selecionar";
    });
    showToast(state.selected.has(key) ? "Imóvel adicionado à seleção." : "Imóvel removido da seleção.");
  }

  function saveSelection() {
    storage.set("senger-selection", JSON.stringify([...state.selected]));
  }

  function updateSelectionUi() {
    const count = state.selected.size;
    const fab = document.getElementById("selection-fab");
    fab.hidden = count === 0;
    setText("selection-count", count);

    const list = document.getElementById("selection-list");
    if (!count) {
      list.innerHTML = `<div class="drawer-empty"><strong>Nenhum imóvel selecionado.</strong><p>Use o botão “Selecionar” nas unidades para montar uma apresentação rápida.</p></div>`;
    } else {
      list.innerHTML = [...state.selected].map((key) => {
        const item = itemMap.get(key);
        if (!item) return "";
        return `<div class="drawer-item"><div><strong>${escapeHtml(item.emp.nome)} · ${escapeHtml(itemLabel(item))}</strong><span>${escapeHtml(item.area || item.group?.tipo || item.local || "")}</span><span class="price-value">${money(item.price)}</span></div><button class="drawer-remove" type="button" data-remove-selection="${item.key}">Remover</button></div>`;
      }).join("");
      list.querySelectorAll("[data-remove-selection]").forEach((button) => button.addEventListener("click", () => toggleSelection(button.dataset.removeSelection)));
    }
  }

  function selectedItems() {
    return [...state.selected].map((key) => itemMap.get(key)).filter(Boolean);
  }

  // v174 — a mensagem com descricao leva a MESMA imagem do envio por link: a montagem
  // com a fachada de todos os selecionados. Antes saia so a capa do primeiro, e o
  // cliente via um predio so numa mensagem que falava de cinco.
  async function shareSelection(includePrices) {
    const items = selectedItems();
    if (!items.length) return;
    unique(items.map((item) => item.emp.id)).forEach((id) => registrar("enviou", id));
    const text = [
      selectedMessage(includePrices),
      "",
      "👇 Clique no link abaixo para mais informações:",
      linkDaSelecao(items),
    ].join("\n");
    await sendShare(text, "Seleção de imóveis", coverPhotosFor(items));
  }

  // v94 — a selecao tambem vai como LINK (mesma janela que uma unidade sozinha ja tinha):
  // o cliente abre a vitrine so com os empreendimentos escolhidos e, dentro de cada um,
  // so as unidades selecionadas. Um empreendimento so: o link ja abre direto nele.
  async function shareSelectionLink() {
    avisarSemContato();
    const items = selectedItems();
    if (!items.length) return;
    unique(items.map((item) => item.emp.id)).forEach((id) => registrar("enviou", id));
    closeDrawer();
    const emps = empreendimentosDe(items);
    const url = linkDaSelecao(items);
    const linhas = [`*Construtora Senger — Seleção de ${items.length === 1 ? "imóvel" : "imóveis"}*`, ""];
    items.forEach((item) => linhas.push(`• ${item.emp.nome} — ${itemLabel(item)}`));
    linhas.push("", "👇 Clique no link abaixo para ver fotos, plantas, valores e todas as informações:", url);
    const text = linhas.join("\n");
    await sendShare(text, "Seleção Construtora Senger", emps.map(coverPhoto));
  }

  // Um empreendimento so: a ponte dele, e a previa do WhatsApp mostra a foto
  // daquele predio. Varios: nao ha ponte que represente todos, entao vai o
  // endereco do portfolio com os escolhidos — e a montagem das fachadas segue
  // anexada no botao de LINK, que e onde ela nunca atrapalhou o texto.
  // v333 — ponte DA MONTAGEM. Para 2 ou mais empreendimentos existe uma ponte
  // l/sel/<ids em ordem alfabetica, separados por _>/ com a montagem das
  // fachadas como imagem de previa (assets/preview/sel/<mesma chave>.jpg,
  // gerada por tools/gerar-montagens.js). E o que faz o WhatsApp mostrar os
  // varios predios em cima da descricao, num balao so. v334: vale para toda
  // combinacao dos empreendimentos do cadastro (ate os 10 de uma vez).
  const MAX_MONTAGEM = 10;
  function chaveDaMontagem(emps) {
    if (emps.length < 2 || emps.length > MAX_MONTAGEM) return "";
    return emps.map((emp) => emp.id).sort().join("_");
  }
  function ponteDaMontagem(emps, query = "") {
    const chave = chaveDaMontagem(emps);
    if (!chave) return "";
    const raiz = location.pathname.replace(/\/[^/]*$/, "/");
    const q = comCorretor(query);
    return `${location.origin}${raiz}l/sel/${chave}/${q ? `?${q}` : ""}`;
  }

  function linkDaSelecao(items) {
    const emps = empreendimentosDe(items);
    const sel = items.map((item) => `${item.emp.id}~${encodeURIComponent(String(item.code))}`).join(",");
    if (emps.length === 1) return pontePara(emps[0].id, `sel=${sel}`);
    return ponteDaMontagem(emps, `s=${selCurta(items, emps)}`) || linkCliente(`sel=${sel}`);
  }

  // v336 — o link da montagem vai CURTO (pedido do dono: "pode encurtar"). Os
  // empreendimentos ja estao no caminho (l/sel/<ids>/), entao o ?s= leva so os
  // codigos: um bloco por empreendimento, na mesma ordem alfabetica da chave,
  // separados por "_", e as unidades do mesmo empreendimento por ".".
  // Ex.: l/sel/evolutti_quality/?s=504_802A. A ponte traduz de volta para o
  // ?sel=emp~cod de sempre antes de abrir o portfolio.
  function selCurta(items, emps) {
    return emps.map((emp) => emp.id).sort().map((id) => items
      .filter((item) => item.emp.id === id)
      .map((item) => encodeURIComponent(String(item.code)).replace(/\./g, "%2E").replace(/_/g, "%5F"))
      .join(".")).join("_");
  }

  function selectedMessage(includePrices) {
    const items = selectedItems();
    const lines = ["*Seleção de imóveis — Construtora Senger*", ""];
    items.forEach((item, index) => {
      lines.push(`*${index + 1}. ${item.emp.nome} — ${itemLabel(item)}*`);
      if (item.group?.tipo) lines.push(item.group.tipo);
      if (item.area) lines.push(`Área: ${item.area}`);
      if (item.garage) lines.push(`Garagem: ${item.garage}`);
      if (item.rua) lines.push(`Localização: ${item.rua}`);
      const prazo = item.emp.id !== "outros" ? semPonto(item.emp.entrega || item.emp.statusLabel || "") : "";
      if (prazo) lines.push(`Entrega: ${prazo}`);
      lines.push(includePrices ? `Valor: *${money(item.price)}*` : "Valor: consulte a equipe comercial");
      lines.push("");
    });
    lines.push(`Tabela ${META.mesTabela || ""}. Valores e disponibilidade sujeitos a alteração.`);
    return lines.join("\n");
  }

  function openDrawer() {
    const drawer = document.getElementById("selection-drawer");
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeDrawer() {
    const drawer = document.getElementById("selection-drawer");
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function loadAllImages(timeout = 8000) {
    const images = Array.from(document.querySelectorAll("img")).filter((img) => !img.complete || img.naturalWidth === 0);
    images.forEach((img) => {
      img.loading = "eager";
      img.removeAttribute("loading");
      if (!img.complete) img.src = img.src;
    });
    if (!images.length) return Promise.resolve();
    const ready = Promise.all(images.map((img) => new Promise((resolve) => {
      if (img.complete && img.naturalWidth) return resolve();
      img.addEventListener("load", resolve, { once: true });
      img.addEventListener("error", resolve, { once: true });
    })));
    return Promise.race([ready, new Promise((resolve) => setTimeout(resolve, timeout))]);
  }

  // Folha exclusiva do PDF: a lista de unidades de todos os empreendimentos.
  function buildPrintSheet(enterprises) {
    // O PDF sai assinado por quem gerou; sem dados preenchidos, vale o contato da empresa.
    const contato = [assinaturaTexto() || META.contato?.telefones?.[0], META.contato?.instagram, META.contato?.site].filter(Boolean).join(" · ");
    const cidades = unique(enterprises.flatMap((emp) => cidadeDe(emp).split(" · ")))
      .map((city) => city.replace("/RS", "")).join(" · ");

    // O PDF do portfolio e a LISTA: uma pagina por empreendimento com todas as
    // unidades. Ate a v207 vinham antes os cartoes com o "a partir de" de cada
    // predio — o corretor quer a tabela, nao a vitrine.
    const listas = enterprises.map((emp) => {
      const { groupTables, landTable, otherTable } = tabelasDeUnidades(emp);
      if (!groupTables && !landTable && !otherTable) return "";
      const prazo = semPonto(emp.entrega || emp.statusLabel || "");
      return `
        <div class="ps-page ps-lista">
          <h2 class="ps-section">${escapeHtml(emp.nome)}</h2>
          <p class="ps-group-note">${escapeHtml([cidadeDe(emp), prazo, CATEGORY_LABELS[emp.categoria] || emp.categoria].filter(Boolean).join(" · "))}</p>
          ${groupTables}${landTable}${otherTable}
        </div>
      `;
    }).join("");

    setHtml("print-sheet", `
      <header class="ps-head">
        <img class="ps-logo" src="${escapeHtml(assetUrl("assets/senger-logo.webp"))}" alt="Construtora Senger">
        <div>
          <p class="ps-eyebrow">Portfólio comercial</p>
          <h1>Empreendimentos e oportunidades</h1>
          <p class="ps-meta">Tabela ${escapeHtml(META.mesTabela || "")}${cidades ? ` · ${escapeHtml(cidades)}` : ""}</p>
          <p class="ps-contact">${contato ? `${escapeHtml(contato)} — ` : ""}Valores e disponibilidade sujeitos a alteração sem aviso prévio. Imagens meramente ilustrativas.</p>
        </div>
      </header>
      ${listas}
    `);
  }

  // As tabelas de unidades de um empreendimento. Servem tanto para a folha do
  // empreendimento quanto para o portfolio inteiro, que sai com a lista toda.
  function tabelasDeUnidades(emp) {
    const groupTables = blocosDeTipologia(emp).map(({ group, units }) => {
      // v251 — mesma conta da vitrine: garagem igual para todos vira uma linha
      // so embaixo do nome; misturada, vira coluna, unidade por unidade.
      const garagem = garagemComum(units);
      const showGarage = !garagem && units.some((it) => it.garage);
      return `
        <div class="ps-group">
          <h3>${escapeHtml(group.tipo)}${group.sufixo ? ` — ${escapeHtml(group.sufixo)}` : ""}</h3>
          <p class="ps-group-note">${escapeHtml([group.area, garagem, group.obs].filter(Boolean).join(" · "))}</p>
          <table class="ps-table">
            <thead><tr><th>Unidade</th><th>Área</th>${showGarage ? "<th>Garagem</th>" : ""}<th>Status</th><th>Valor</th></tr></thead>
            <tbody>${units.map((item) => `
              <tr><td>${escapeHtml(itemLabel(item))}${casaSuspensaTag(item) ? ` <b>· ${CASA_SUSPENSA}</b>` : ""}</td><td>${escapeHtml(item.area || "—")}</td>${showGarage ? `<td>${escapeHtml(item.garage || "—")}</td>` : ""}<td>${escapeHtml(STATUS_LABELS[item.status] || item.status)}</td><td>${money(item.price)}</td></tr>
            `).join("")}</tbody>
          </table>
        </div>
      `;
    }).join("");

    const lotes = itemsFor(emp).filter((item) => item.kind === "land");
    const landTable = lotes.length ? `
      <div class="ps-group">
        <h3>Lotes</h3>
        <table class="ps-table">
          <thead><tr><th>Quadra · Lote</th><th>Rua</th><th>Área</th><th>Valor</th></tr></thead>
          <tbody>${lotes.map((item) => `
            <tr><td>${escapeHtml(itemLabel(item))}</td><td>${escapeHtml(item.rua || "—")}</td><td>${escapeHtml(item.area || "—")}</td><td>${money(item.price)}</td></tr>
          `).join("")}</tbody>
        </table>
      </div>
    ` : "";

    const outros = itemsFor(emp).filter((item) => item.kind === "other");
    const otherTable = outros.length ? `
      <div class="ps-group">
        <h3>Imóveis</h3>
        <table class="ps-table">
          <thead><tr><th>Imóvel</th><th>Local</th><th>Área</th><th>Valor</th></tr></thead>
          <tbody>${outros.map((item) => `
            <tr><td>${escapeHtml(item.nome || itemLabel(item))}</td><td>${escapeHtml(item.local || "—")}</td><td>${escapeHtml(item.area || "—")}</td><td>${item.price ? `${escapeHtml(item.pricePrefix || "")}${money(item.price)}` : "Sob consulta"}</td></tr>
          `).join("")}</tbody>
        </table>
      </div>
    ` : "";

    return { groupTables, landTable, otherTable };
  }

  // Folha A4 de um empreendimento: fotos lado a lado (2 por linha) e
  // plantas em tamanho grande, uma por linha — pensado para leitura em PDF.
  function buildEnterprisePrintSheet(emp) {
    // O PDF sai assinado por quem gerou; sem dados preenchidos, vale o contato da empresa.
    const contato = [assinaturaTexto() || META.contato?.telefones?.[0], META.contato?.instagram, META.contato?.site].filter(Boolean).join(" · ");
    const prazo = semPonto(emp.entrega || emp.statusLabel || "");
    const media = mediaFor(emp);
    const isPlant = (item) => /planta/i.test(`${item?.src || ""} ${item?.legenda || ""}`);
    const photos = media.filter((item) => !isPlant(item) && !/\.pdf(?:$|\?)/i.test(item.src || "")).slice(0, 8);
    const plants = media.filter((item) => isPlant(item) && !/\.pdf(?:$|\?)/i.test(item.src || ""));

    const photoRows = [];
    for (let i = 0; i < photos.length; i += 2) {
      photoRows.push(`<div class="ps-row">${photos.slice(i, i + 2).map((item) => `
        <figure class="ps-photo"><img src="${escapeHtml(assetUrl(item.src))}" alt=""></figure>
      `).join("")}</div>`);
    }

    const plantBlocks = plants.map((item) => `
      <figure class="ps-plant"><img src="${escapeHtml(assetUrl(item.src))}" alt="">${item.legenda ? `<figcaption>${escapeHtml(item.legenda)}</figcaption>` : ""}</figure>
    `).join("");

    const { groupTables, landTable, otherTable } = tabelasDeUnidades(emp);

    const diffs = (emp.diferenciais || []).map((d) => `
      <div class="ps-diff"><strong>${escapeHtml(d.titulo)}</strong><span>${escapeHtml(d.desc)}</span></div>
    `).join("");

    setHtml("print-sheet", `
      <header class="ps-head">
        <img class="ps-logo" src="${escapeHtml(assetUrl("assets/senger-logo.webp"))}" alt="Construtora Senger">
        <div>
          <p class="ps-eyebrow">${escapeHtml(cidadeDe(emp))} · ${escapeHtml(CATEGORY_LABELS[emp.categoria] || emp.categoria)}</p>
          <h1>${escapeHtml(emp.nome)}</h1>
          <p class="ps-meta">${escapeHtml(prazo)} · Tabela ${escapeHtml(META.mesTabela || "")}</p>
          ${condicoesDe(emp) ? `<p class="ps-meta">Pagamento: ${escapeHtml(condicoesDe(emp))}</p>` : ""}
          <p class="ps-contact">${contato ? `${escapeHtml(contato)} — ` : ""}Valores e disponibilidade sujeitos a alteração sem aviso prévio. Imagens meramente ilustrativas.</p>
        </div>
      </header>
      ${emp.localizacao ? `<p class="ps-address">${escapeHtml(emp.localizacao)}</p>` : ""}
      ${diffs ? `<div class="ps-diffs">${diffs}</div>` : ""}
      ${groupTables || landTable || otherTable ? `<h2 class="ps-section">Unidades e valores</h2>${groupTables}${landTable}${otherTable}` : ""}
      ${photoRows.length ? `<h2 class="ps-section">Imagens</h2>${photoRows.join("")}` : ""}
      ${plantBlocks ? `<h2 class="ps-section">Plantas</h2>${plantBlocks}` : ""}
    `);
  }

  let printing = false;

  async function printEnterprise(emp, event) {
    registrar("pdf", emp.id);
    buildEnterprisePrintSheet(emp);
    document.body.classList.add("print-list");
    try {
      await printDocument(event);
    } finally {
      document.body.classList.remove("print-list");
    }
  }

  // Impressao pelo menu do navegador (sem passar pelo botao): monta a folha
  // certa na hora — portfolio na home, empreendimento no detalhe.
  window.addEventListener("beforeprint", () => {
    if (document.body.classList.contains("print-list")) return;
    const match = location.hash.match(/^#emp-([\w-]+)/);
    const emp = match ? findEnterprise(match[1]) : null;
    if (emp) buildEnterprisePrintSheet(emp);
    else buildPrintSheet(portfolioList());
    document.body.classList.add("print-list");
    window.addEventListener("afterprint", () => document.body.classList.remove("print-list"), { once: true });
  });

  async function printPortfolio(event) {
    const enterprises = portfolioList();
    if (!enterprises.length) return;
    registrar("pdf");
    buildPrintSheet(enterprises);
    document.body.classList.add("print-list");
    try {
      await printDocument(event);
    } finally {
      document.body.classList.remove("print-list");
    }
  }

  async function printDocument(event) {
    if (printing) return;
    printing = true;
    const button = event?.currentTarget;
    const label = button ? button.textContent : "";
    if (button) {
      button.disabled = true;
      button.textContent = "Preparando…";
    }
    try {
      showToast("Carregando as imagens para o PDF…");
      await loadAllImages();
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      window.print();
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = label;
      }
      printing = false;
    }
  }

  // Instalacao como app (PWA). O navegador dispara beforeinstallprompt quando
  // da para instalar — e nunca dispara se o app ja esta instalado ou se a
  // pagina ja abriu pelo app, entao o aviso some sozinho nesses casos.
  let installPrompt = null;
  const INSTALL_DISMISS_KEY = "senger-install-adiado";
  const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    if (CLIENT_MODE || isStandalone()) return;
    const adiadoEm = Number(storage.get(INSTALL_DISMISS_KEY, "0"));
    if (adiadoEm && Date.now() - adiadoEm < 7 * 24 * 60 * 60 * 1000) return;
    installPrompt = event;
    document.getElementById("install-banner").hidden = false;
  });

  window.addEventListener("appinstalled", () => {
    document.getElementById("install-banner").hidden = true;
    installPrompt = null;
    showToast("Aplicativo instalado! Procure o ícone Senger na tela inicial.");
  });

  // iPhone/iPad: o Safari NUNCA dispara beforeinstallprompt — a Apple so permite
  // instalacao manual (Compartilhar → Adicionar a Tela de Inicio). Entao la o mesmo
  // aviso aparece, mas ensinando o caminho em vez de oferecer um botao que nao existe.
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  function mostrarDicaInstalacaoIOS() {
    if (!isIOS() || CLIENT_MODE || isStandalone()) return;
    const adiadoEm = Number(storage.get(INSTALL_DISMISS_KEY, "0"));
    if (adiadoEm && Date.now() - adiadoEm < 7 * 24 * 60 * 60 * 1000) return;
    const banner = document.getElementById("install-banner");
    banner.querySelector("strong").textContent = "Adicionar à tela inicial";
    banner.querySelector("span").innerHTML =
      "Toque em <strong>Compartilhar</strong> <span aria-hidden=\"true\">(&#x2BAD;)</span> " +
      "e depois em <strong>&ldquo;Adicionar à Tela de Início&rdquo;</strong>.";
    document.getElementById("install-app").hidden = true;
    banner.hidden = false;
  }

  function bindInstallEvents() {
    document.getElementById("install-app").addEventListener("click", async () => {
      if (!installPrompt) return;
      document.getElementById("install-banner").hidden = true;
      installPrompt.prompt();
      try { await installPrompt.userChoice; } catch (_) { /* usuario fechou o dialogo */ }
      installPrompt = null;
    });
    const adiar = () => {
      document.getElementById("install-banner").hidden = true;
      storage.set(INSTALL_DISMISS_KEY, String(Date.now()));
    };
    document.getElementById("install-dismiss").addEventListener("click", adiar);
    const depois = document.getElementById("install-later");
    if (depois) depois.addEventListener("click", adiar);
  }

  function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  }

  function setHtml(id, value) {
    const element = document.getElementById(id);
    if (element) element.innerHTML = value;
  }

  function bindGlobalEvents() {
    bindInstallEvents();
    // v404 — no celular o botao "Filtros" abre e fecha os filtros.
    document.getElementById("botao-filtros").addEventListener("click", (event) => {
      const painel = document.getElementById("filters-panel");
      const aberto = painel.classList.toggle("filtros-abertos");
      event.currentTarget.setAttribute("aria-expanded", String(aberto));
    });
    mostrarDicaInstalacaoIOS();
    document.getElementById("brand-home").addEventListener("click", navigateHome);
    document.getElementById("print-list").addEventListener("click", printPortfolio);
    document.getElementById("share-portfolio").addEventListener("click", sharePortfolio);
    document.getElementById("compartilhar-sistema")?.addEventListener("click", compartilharSistema);
    // v444 — "Voltar empreendimentos", no topo, dentro de todo empreendimento
    // (pedido do dono com o print e o lugar marcado ao lado do Compartilhar).
    document.getElementById("voltar-empreendimentos")?.addEventListener("click", navigateHome);
    document.getElementById("clear-picks").addEventListener("click", clearPicks);
    document.getElementById("selection-fab").addEventListener("click", openDrawer);
    document.querySelectorAll("[data-close-drawer]").forEach((button) => button.addEventListener("click", closeDrawer));
    document.getElementById("clear-selection").addEventListener("click", () => {
      state.selected.clear();
      saveSelection();
      updateSelectionUi();
      closeDrawer();
      renderRoute();
      showToast("Seleção limpa.");
    });
    document.getElementById("share-selected-link").addEventListener("click", shareSelectionLink);
    document.getElementById("share-selected-prices").addEventListener("click", () => shareSelection(true));
    document.getElementById("share-selected-no-prices").addEventListener("click", () => shareSelection(false));

    document.querySelectorAll("[data-close-share]").forEach((button) => button.addEventListener("click", closeShareModal));
    document.querySelectorAll("[data-close-choice]").forEach((button) => button.addEventListener("click", closeSendChoice));
    bindCorretorEvents();
    document.getElementById("share-modal-copy").addEventListener("click", copyShareModalText);
    document.getElementById("share-modal-open").addEventListener("click", () => window.open("https://web.whatsapp.com/", "_blank", "noopener"));

    window.addEventListener("hashchange", renderRoute);
    window.addEventListener("popstate", renderRoute);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") { closeDrawer(); closeShareModal(); }
    });
  }

  // v105 — tela "Meu contato": nome, WhatsApp e CRECI de quem esta usando o app.
  function bindCorretorEvents() {
    const modal = document.getElementById("corretor-modal");
    const botao = document.getElementById("corretor-button");
    const campos = {};
    CORRETOR_CAMPOS.forEach((campo) => { campos[campo] = document.getElementById(`corretor-${campo}`); });

    const atualizarBotao = () => {
      const { nome } = corretorDados();
      botao.textContent = nome ? nome.split(" ")[0] : "Meu contato";
      botao.classList.toggle("preenchido", Boolean(assinaturaTexto()));
    };
    const atualizarPreview = () => {
      const preview = [campos.nome.value.trim(), campos.creci.value.trim()].filter(Boolean).join(" · ");
      const linha = [preview, campos.fone.value.trim()].filter(Boolean).join(" — ");
      document.getElementById("corretor-preview").textContent = linha ? `Vai sair assim: 👤 ${linha}` : "";
    };
    const abrir = () => {
      const dados = corretorDados();
      CORRETOR_CAMPOS.forEach((campo) => { campos[campo].value = dados[campo]; });
      atualizarPreview();
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      campos.nome.focus();
    };
    const fechar = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    };

    botao.addEventListener("click", abrir);
    modal.querySelectorAll("[data-close-corretor]").forEach((el) => el.addEventListener("click", fechar));
    CORRETOR_CAMPOS.forEach((campo) => campos[campo].addEventListener("input", atualizarPreview));
    document.getElementById("corretor-save").addEventListener("click", () => {
      CORRETOR_CAMPOS.forEach((campo) => storage.set(`senger-corretor-${campo}`, campos[campo].value.trim()));
      atualizarBotao();
      fechar();
      showToast(assinaturaTexto() ? "Seus dados vão nas próximas mensagens." : "Dados apagados.");
    });
    document.getElementById("corretor-clear").addEventListener("click", () => {
      CORRETOR_CAMPOS.forEach((campo) => { storage.set(`senger-corretor-${campo}`, ""); campos[campo].value = ""; });
      atualizarPreview();
      atualizarBotao();
      showToast("Dados apagados.");
    });
    atualizarBotao();
  }

  function registerServiceWorker() {
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("sw.js?v=45").catch(() => {});
    }
  }

  if (CLIENT_MODE) document.body.classList.add("client-mode");
  // v418 — o cliente nao recebe o botao de mandar o sistema (v301: botao da
  // equipe nao fica no HTML do cliente; o CSS e a segunda barreira).
  if (CLIENT_MODE) document.getElementById("compartilhar-sistema")?.remove();
  if (CLIENT_MODE) document.getElementById("voltar-empreendimentos")?.remove();
  if (CLIENT_LIST_IDS) document.body.classList.add("client-list");
  buildInventory();
  bindVisor();
  renderMetadata();
  renderFilters();
  bindGlobalEvents();
  updateSelectionUi();
  renderPortfolio();
  renderRoute();
  registerServiceWorker();
})();
