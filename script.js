/* ReciclaFácil – toda a lógica do site (página única, sem servidor) */

const CATEGORIAS = {
    plastico: {
        nome: "Plástico", emoji: "♻️", lixeira: "Vermelha", cor: "#d64545",
        vai: ["Garrafas PET", "Embalagens de produtos de limpeza", "Potes e tampas", "Copos descartáveis", "Sacolas plásticas limpas"],
        nao: ["Fraldas e absorventes", "Embalagens muito sujas de gordura", "Cabos e plugues de eletrônicos"],
        como: "Esvazie, enxágue rapidamente e deixe secar. Amasse para ocupar menos espaço e recoloque a tampa.",
        itens: ["garrafa pet", "tampinha", "copo descartavel", "sacola plastica", "pote de plastico", "embalagem de shampoo", "canudo", "isopor"]
    },
    papel: {
        nome: "Papel", emoji: "📄", lixeira: "Azul", cor: "#2f6fd6",
        vai: ["Jornais e revistas", "Caixas de papelão", "Folhas de caderno e sulfite", "Envelopes", "Embalagens de papel"],
        nao: ["Papel higiênico usado", "Guardanapos sujos", "Papel plastificado ou metalizado", "Fotografias", "Papel carbono"],
        como: "Mantenha o papel seco e limpo. Desmonte caixas de papelão e dobre-as antes de descartar.",
        itens: ["papel", "jornal", "revista", "caixa de papelao", "papelao", "caderno", "folha sulfite", "envelope", "caixa de pizza limpa"]
    },
    vidro: {
        nome: "Vidro", emoji: "🍾", lixeira: "Verde", cor: "#2e9e5b",
        vai: ["Garrafas", "Potes de conserva", "Frascos de perfume e remédio (vazios)", "Copos inteiros"],
        nao: ["Espelhos", "Cerâmica e porcelana", "Lâmpadas", "Vidro de janela e box", "Pirex"],
        como: "Lave e remova tampas. Se estiver quebrado, embrulhe os cacos em jornal e escreva “vidro quebrado” para proteger os coletores.",
        itens: ["vidro", "garrafa de vidro", "pote de vidro", "frasco de perfume", "copo de vidro", "pote de conserva", "garrafa de cerveja"]
    },
    metal: {
        nome: "Metal", emoji: "🥫", lixeira: "Amarela", cor: "#e0a800",
        vai: ["Latas de alumínio e aço", "Tampas de garrafa", "Panelas sem cabo", "Arames e pregos", "Papel alumínio limpo"],
        nao: ["Clipes e grampos pequenos", "Esponjas de aço", "Latas de tinta ou solvente", "Aerossóis cheios"],
        como: "Esvazie e enxágue. Amasse latas para reduzir volume. Embale pregos e peças cortantes em uma caixa fechada.",
        itens: ["metal", "lata de refrigerante", "lata de aluminio", "lata de conserva", "tampa de garrafa", "papel aluminio", "panela velha", "lata de atum"]
    },
    organico: {
        nome: "Orgânico", emoji: "🍎", lixeira: "Marrom", cor: "#8a5a35",
        vai: ["Cascas de frutas e legumes", "Restos de comida", "Borra de café e filtro", "Cascas de ovo", "Folhas e galhos"],
        nao: ["Carnes e óleo em grande quantidade", "Fezes de animais", "Plásticos e embalagens"],
        como: "Separe dos recicláveis, sem sacos plásticos. O ideal é fazer compostagem caseira ou entregar em pontos de compostagem.",
        itens: ["organico", "casca de banana", "casca de fruta", "resto de comida", "borra de cafe", "casca de ovo", "folhas", "sobra de comida"]
    },
    especial: {
        nome: "Descarte especial", emoji: "⚠️", lixeira: "Ponto de coleta especial", cor: "#6b4fa0",
        vai: ["Pilhas e baterias", "Eletrônicos", "Lâmpadas", "Óleo de cozinha usado", "Remédios vencidos"],
        nao: ["Misturar com lixo comum ou recicláveis"],
        como: "Leve a pontos de coleta: supermercados, farmácias, ecopontos e lojas de eletrônicos costumam receber esses itens.",
        itens: ["pilha", "bateria", "lampada", "oleo de cozinha", "celular velho", "remedio vencido", "eletronico", "cabo"]
    }
};
const PRINCIPAIS = ["plastico", "papel", "vidro", "metal", "organico"];

const DICAS = [
    { icone: "💧", titulo: "Economize água", texto: "Enxágue embalagens com a água da louça e feche a torneira ao escovar os dentes. Cinco minutos a menos no banho já poupam dezenas de litros." },
    { icone: "🍃", titulo: "Reduza o uso de plástico", texto: "Leve sua sacola reutilizável, use garrafa própria e prefira produtos a granel ou com refil." },
    { icone: "⚡", titulo: "Consuma consciente", texto: "Antes de comprar, pergunte se precisa mesmo. Conserte, doe e reaproveite. Desligue aparelhos da tomada quando não usar." }
];

const QUIZ = [
    { p: "Qual é a cor da lixeira para plástico?", o: ["Azul", "Vermelha", "Verde", "Amarela"], c: 1, e: "Plástico vai na lixeira vermelha." },
    { p: "Qual material pertence à lixeira azul?", o: ["Papel", "Vidro", "Metal", "Orgânico"], c: 0, e: "A lixeira azul é para papel e papelão." },
    { p: "Espelhos e lâmpadas podem ir junto com o vidro reciclável?", o: ["Sim, sempre", "Só os pequenos", "Não, têm tratamento diferente", "Só se estiverem limpos"], c: 2, e: "Espelhos, lâmpadas e cerâmicas têm composição diferente e contaminam o vidro." },
    { p: "O que fazer com uma lata de refrigerante vazia?", o: ["Lixeira marrom", "Lixeira amarela, amassada", "Lixeira azul", "Jogar no ralo"], c: 1, e: "Metal vai na lixeira amarela. Amassar economiza espaço." },
    { p: "Qual destino ideal para cascas de frutas?", o: ["Lixeira vermelha", "Compostagem ou lixeira marrom", "Lixeira verde", "Queimar"], c: 1, e: "Resíduos orgânicos podem virar adubo na compostagem." },
    { p: "Antes de descartar uma embalagem plástica, o ideal é:", o: ["Misturar com orgânicos", "Esvaziar e enxaguar", "Queimar", "Enterrar"], c: 1, e: "Embalagens limpas e secas são mais fáceis de reciclar." }
];

const $ = (s) => document.querySelector(s);
const semAcento = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

/* ---------- Toast ---------- */
let toastTimer;
function aviso(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("mostra");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("mostra"), 2600);
}

/* ---------- Tema claro/escuro ---------- */
function aplicarTema(t) { document.documentElement.setAttribute("data-tema", t); }
(function iniciarTema() {
    let t = null;
    try { t = localStorage.getItem("rf-tema"); } catch (e) { }
    if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro";
    aplicarTema(t);
})();
$("#tema").addEventListener("click", () => {
    const novo = document.documentElement.getAttribute("data-tema") === "escuro" ? "claro" : "escuro";
    aplicarTema(novo);
    try { localStorage.setItem("rf-tema", novo); } catch (e) { }
    aviso(novo === "escuro" ? "Tema escuro ativado" : "Tema claro ativado");
});

/* ---------- Categorias ---------- */
const boxCat = $("#categorias");
PRINCIPAIS.forEach((id) => {
    const c = CATEGORIAS[id];
    const b = document.createElement("button");
    b.className = "cat"; b.type = "button"; b.dataset.id = id;
    b.style.setProperty("--cor", c.cor);
    b.innerHTML = `<span class="cat-emoji">${c.emoji}</span><span>${c.nome}</span>`;
    b.addEventListener("click", () => mostrarCategoria(id));
    boxCat.appendChild(b);
});

function marcarAtiva(id) {
    document.querySelectorAll(".cat").forEach((b) => b.classList.toggle("ativa", b.dataset.id === id));
}

function mostrarCategoria(id, itemBuscado) {
    const c = CATEGORIAS[id];
    const r = $("#resultado");
    r.style.setProperty("--cor", c.cor);
    r.hidden = false;
    r.innerHTML = `
    <div class="res-topo">
      <div class="lixeira"></div>
      <div>
        <h2>${itemBuscado ? "“" + itemBuscado + "” é " + c.nome.toLowerCase() : c.nome}</h2>
        <span class="selo">Lixeira ${c.lixeira}</span>
      </div>
    </div>
    <p><strong>Como descartar:</strong> ${c.como}</p>
    <div class="res-grade">
      <div><h3>✅ Pode</h3><ul>${c.vai.map((i) => `<li>${i}</li>`).join("")}</ul></div>
      <div><h3>🚫 Não pode</h3><ul>${c.nao.map((i) => `<li>${i}</li>`).join("")}</ul></div>
    </div>
    <h3 style="margin-top:16px;font-size:1rem">Exemplos para pesquisar</h3>
    <div class="chips">${c.itens.map((i) => `<button class="chip" type="button" data-item="${i}">${i}</button>`).join("")}</div>`;
    r.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => buscar(b.dataset.item)));
    marcarAtiva(PRINCIPAIS.includes(id) ? id : "");
    r.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ---------- Busca ---------- */
const lista = [];
Object.entries(CATEGORIAS).forEach(([id, c]) => c.itens.forEach((i) => lista.push({ termo: i, id })));
$("#sugestoes").innerHTML = lista.map((l) => `<option value="${l.termo}">`).join("");

function buscar(texto) {
    const q = semAcento(texto);
    if (!q) { aviso("Digite um material para buscar"); $("#campo").focus(); return; }
    $("#campo").value = texto;
    const nomes = { plastico: "plastico", papel: "papel", vidro: "vidro", metal: "metal", organico: "organico" };
    let achou = lista.find((l) => semAcento(l.termo) === q)
        || lista.find((l) => semAcento(l.termo).includes(q) || q.includes(semAcento(l.termo)))
        || (nomes[q] && { termo: q, id: nomes[q] });
    if (achou) { mostrarCategoria(achou.id, texto.trim()); return; }
    const r = $("#resultado");
    r.style.setProperty("--cor", "#888");
    r.hidden = false;
    r.innerHTML = `<h2>Não encontramos “${texto.trim()}”</h2>
    <p class="vazio">Tente outro nome (ex.: garrafa PET, caixa de papelão, lata) ou escolha uma categoria abaixo.</p>`;
    marcarAtiva("");
}
$("#busca").addEventListener("submit", (e) => { e.preventDefault(); buscar($("#campo").value); });

/* ---------- Dicas ---------- */
const boxDicas = $("#dicas");
DICAS.forEach((d, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "dica";
    b.innerHTML = `<span>${d.icone}</span><span>${d.titulo}</span>`;
    b.addEventListener("click", () => {
        const t = $("#dicaTexto");
        const ja = b.classList.contains("ativa");
        boxDicas.querySelectorAll(".dica").forEach((x) => x.classList.remove("ativa"));
        if (ja) { t.hidden = true; return; }
        b.classList.add("ativa");
        t.textContent = d.texto; t.hidden = false;
    });
    boxDicas.appendChild(b);
});

/* ---------- Modal e Quiz ---------- */
const modal = $("#modal"), conteudo = $("#modalConteudo");
function abrirModal(html) { conteudo.innerHTML = html; modal.hidden = false; $("#fechar").focus(); }
function fecharModal() { modal.hidden = true; conteudo.innerHTML = ""; }
$("#fechar").addEventListener("click", fecharModal);
modal.addEventListener("click", (e) => { if (e.target === modal) fecharModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) fecharModal(); });

let indice = 0, pontos = 0, perguntas = [];
function embaralhar(a) { return a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]); }

function iniciarQuiz() {
    perguntas = embaralhar(QUIZ).slice(0, 5);
    indice = 0; pontos = 0;
    abrirModal(""); mostrarPergunta();
}

function mostrarPergunta() {
    const q = perguntas[indice];
    conteudo.innerHTML = `
    <h2 id="modalTitulo">Quiz da Reciclagem</h2>
    <p class="vazio">Pergunta ${indice + 1} de ${perguntas.length}</p>
    <div class="progresso"><span style="width:${(indice / perguntas.length) * 100}%"></span></div>
    <h3>${q.p}</h3>
    <div id="opcoes">${q.o.map((o, i) => `<button class="opcao" type="button" data-i="${i}">${o}</button>`).join("")}</div>
    <div id="feedback"></div>`;
    conteudo.querySelectorAll(".opcao").forEach((b) => b.addEventListener("click", () => responder(+b.dataset.i)));
}

function responder(i) {
    const q = perguntas[indice];
    const ops = conteudo.querySelectorAll(".opcao");
    ops.forEach((b, k) => {
        b.disabled = true;
        if (k === q.c) b.classList.add("certa");
        else if (k === i) b.classList.add("errada");
    });
    if (i === q.c) pontos++;
    const ultima = indice === perguntas.length - 1;
    $("#feedback").innerHTML = `<p class="explica">${i === q.c ? "✅ Correto! " : "❌ Quase! "}${q.e}</p>
    <div class="centro"><button class="btn" id="proxima" type="button">${ultima ? "Ver resultado" : "Próxima"}</button></div>`;
    $("#proxima").focus();
    $("#proxima").addEventListener("click", () => { indice++; ultima ? resultadoQuiz() : mostrarPergunta(); });
}

function resultadoQuiz() {
    const total = perguntas.length;
    const msg = pontos === total ? "Perfeito! Você é um expert em reciclagem 🌍"
        : pontos >= total / 2 ? "Muito bem! Falta pouco para dominar a separação 🌱"
            : "Vale revisar as categorias e tentar de novo ♻️";
    conteudo.innerHTML = `<div class="centro">
    <h2>Resultado</h2>
    <p class="placar">${pontos}/${total}</p>
    <p>${msg}</p>
    <button class="btn" id="refazer" type="button">Jogar de novo</button>
    <button class="btn" id="sair" type="button">Fechar</button></div>`;
    $("#refazer").addEventListener("click", iniciarQuiz);
    $("#sair").addEventListener("click", fecharModal);
}
$("#iniciarQuiz").addEventListener("click", iniciarQuiz);