// [COMPORTAMENTO] Este arquivo controla ações da página

// [CELULAR] Encontra o botão e o menu no HTML
const botaoMenu = document.querySelector(".botao-menu");
const menuPrincipal = document.getElementById("menu-principal");

// [CELULAR] Abre e fecha o menu ao clicar no botão
botaoMenu.addEventListener("click", function () {
  const menuAberto = menuPrincipal.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", String(menuAberto));
});

// [CELULAR] Fecha o menu depois que a pessoa escolhe uma seção
menuPrincipal.addEventListener("click", function (evento) {
  if (evento.target.tagName === "A") {
    menuPrincipal.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
  }
});

// [RODAPÉ] Coloca automaticamente o ano atual
document.getElementById("ano-atual").textContent = new Date().getFullYear();

// [EDITAR: BUSCA] Lista de destinos que a busca consegue encontrar
const itensBusca = [
  {
    titulo: "Planejamento dos Professores",
    descricao: "Abrir a planilha atual de planejamento",
    palavras: "planejamento professor professores aula aulas planilha preencher",
    link: "https://docs.google.com/spreadsheets/u/0/d/1W13kC5uZeq65UYqWYYZ0wza1ONUJLlF_WZNoonI8yjE/htmlview",
    novaAba: true
  },
  {
    titulo: "Oficina de Informática",
    descricao: "Atividades e materiais por etapa e sala",
    palavras: "oficina atividade atividades material materiais professor turma sala jogos",
    link: "#oficina"
  },
  {
    titulo: "Recursos Pedagógicos",
    descricao: "PhET, Wayground e Kahoot!",
    palavras: "recursos ferramentas phet wayground kahoot simulacao jogo quiz",
    link: "#recursos"
  },
  {
    titulo: "Preparação ENEM",
    descricao: "Plataformas de estudo para o ENEM",
    palavras: "enem vestibular prova estudo ionica estudo play plataforma",
    link: "#enem"
  },
  {
    titulo: "Cursos com Certificado",
    descricao: "Cursos gratuitos com certificado",
    palavras: "curso cursos certificado gratuito senar bradesco santander aprenda",
    link: "#cursos"
  },
  {
    titulo: "Regras de Uso",
    descricao: "Cuidados, segurança e uso responsável",
    palavras: "regras uso equipamento seguranca internet consequencias laboratorio",
    link: "#regras"
  },
  {
    titulo: "Legislação CTPM",
    descricao: "Normas para alunos, professores e servidores",
    palavras: "legislacao regimento normas regras alunos professores servidores documento pdf",
    link: "#legislacao"
  },
  {
    titulo: "Projetos Educacionais",
    descricao: "Gamificação e pesquisa orientada",
    palavras: "projetos gamificacao pesquisa orientada gcompris escola games scholar",
    link: "#projetos"
  },
  {
    titulo: "E-mail do laboratório",
    descricao: "informaticactpmbd@gmail.com",
    palavras: "email contato mensagem laboratorio informaticactpmbd",
    link: "#contato"
  }
];

// [BUSCA] Encontra os elementos do campo e da lista de resultados
const formularioBusca = document.getElementById("formulario-busca");
const campoBusca = document.getElementById("campo-busca");
const limparBusca = document.getElementById("limpar-busca");
const resultadosBusca = document.getElementById("resultados-busca");
const listaResultadosBusca = document.getElementById("lista-resultados-busca");
const mensagemBusca = document.getElementById("mensagem-busca");

// [BUSCA] Remove acentos e letras maiúsculas para facilitar a procura
function normalizarTexto(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// [BUSCA] Procura itens que contenham todas as palavras digitadas
function procurarItens(textoDigitado) {
  const palavras = normalizarTexto(textoDigitado).split(/\s+/).filter(Boolean);

  return itensBusca.filter(function (item) {
    const textoDoItem = normalizarTexto(item.titulo + " " + item.descricao + " " + item.palavras);
    return palavras.every(function (palavra) {
      return textoDoItem.includes(palavra);
    });
  });
}

// [BUSCA] Mostra os resultados encontrados abaixo do campo
function mostrarResultados() {
  const textoDigitado = campoBusca.value.trim();
  limparBusca.hidden = textoDigitado === "";

  if (textoDigitado === "") {
    resultadosBusca.hidden = true;
    listaResultadosBusca.innerHTML = "";
    mensagemBusca.textContent = "";
    return;
  }

  const encontrados = procurarItens(textoDigitado);
  listaResultadosBusca.innerHTML = "";

  encontrados.forEach(function (item) {
    const linha = document.createElement("li");
    const link = document.createElement("a");
    const titulo = document.createElement("strong");
    const descricao = document.createElement("span");

    link.href = item.link;
    if (item.novaAba) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    titulo.textContent = item.titulo;
    descricao.textContent = item.descricao;
    link.append(titulo, descricao);
    linha.appendChild(link);
    listaResultadosBusca.appendChild(linha);
  });

  mensagemBusca.textContent = encontrados.length === 0
    ? "Nenhum conteúdo encontrado. Tente outra palavra."
    : encontrados.length === 1
      ? "1 resultado encontrado."
      : encontrados.length + " resultados encontrados.";

  resultadosBusca.hidden = false;
}

// [BUSCA] Atualiza os resultados enquanto a pessoa digita
campoBusca.addEventListener("input", mostrarResultados);
campoBusca.addEventListener("focus", mostrarResultados);

// [BUSCA] Limpa o campo e volta o foco para ele
limparBusca.addEventListener("click", function () {
  campoBusca.value = "";
  mostrarResultados();
  campoBusca.focus();
});

// [BUSCA] Enter abre o primeiro resultado encontrado
formularioBusca.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const primeiroResultado = listaResultadosBusca.querySelector("a");
  if (primeiroResultado) {
    primeiroResultado.click();
  }
});

// [BUSCA] Esc fecha os resultados; clique fora também fecha
campoBusca.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    resultadosBusca.hidden = true;
  }
});

document.addEventListener("click", function (evento) {
  if (!formularioBusca.contains(evento.target)) {
    resultadosBusca.hidden = true;
  }
});

// [SEÇÃO: OFICINA] Mostra etapas, salas e atividades dos professores
const etapasOficinaElemento = document.getElementById("etapas-oficina");
const salasOficinaElemento = document.getElementById("salas-oficina");
const atividadesOficinaElemento = document.getElementById("atividades-oficina");
const tituloEtapaSelecionada = document.getElementById("titulo-etapa-selecionada");
const avisoCriancas = document.getElementById("aviso-criancas");

// [OFICINA] Começa nos Anos Iniciais e no 1º ano
let etapaAtual = etapasOficina[0];
let salaAtual = etapaAtual.salas[0].nome;

// [OFICINA] Desenha os três botões de etapa
function mostrarEtapas() {
  etapasOficinaElemento.innerHTML = "";

  etapasOficina.forEach(function (etapa) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "etapa-botao" + (etapa.id === etapaAtual.id ? " selecionada" : "");
    botao.setAttribute("aria-pressed", String(etapa.id === etapaAtual.id));

    if (etapa.id === "efai") {
      const comeceAqui = document.createElement("span");
      comeceAqui.className = "comece-aqui";
      comeceAqui.textContent = "★ Comece aqui";
      botao.appendChild(comeceAqui);
    }

    const titulo = document.createElement("strong");
    titulo.textContent = etapa.titulo;

    const subtitulo = document.createElement("span");
    subtitulo.className = "etapa-subtitulo";
    subtitulo.textContent = etapa.subtitulo;

    botao.append(titulo, subtitulo);
    botao.addEventListener("click", function () {
      etapaAtual = etapa;
      salaAtual = etapa.salas[0].nome;
      mostrarOficina();
    });

    etapasOficinaElemento.appendChild(botao);
  });
}

// [OFICINA] Desenha as salas; no EFAI, botões bem grandes para as crianças
function mostrarSalas() {
  tituloEtapaSelecionada.textContent = etapaAtual.titulo;
  avisoCriancas.hidden = etapaAtual.id !== "efai";
  salasOficinaElemento.innerHTML = "";
  salasOficinaElemento.className = "salas-botoes" + (etapaAtual.id === "efai" ? " salas-criancas" : "");

  etapaAtual.salas.forEach(function (sala) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "sala-botao" + (sala.nome === salaAtual ? " selecionada" : "");
    botao.setAttribute("aria-pressed", String(sala.nome === salaAtual));
    botao.setAttribute("aria-label", sala.nome);

    const icone = document.createElement("span");
    icone.className = "sala-icone";
    icone.setAttribute("aria-hidden", "true");
    icone.textContent = sala.icone;

    const rotulo = document.createElement("strong");
    rotulo.textContent = etapaAtual.id === "efai" ? sala.rotulo : sala.nome;

    botao.append(icone, rotulo);
    botao.addEventListener("click", function () {
      salaAtual = sala.nome;
      mostrarSalas();
      mostrarAtividades();
    });

    salasOficinaElemento.appendChild(botao);
  });
}

// [OFICINA] Desenha as atividades da sala escolhida
function mostrarAtividades() {
  const atividadesDaSala = atividadesPorSala[salaAtual] || [];

  atividadesOficinaElemento.innerHTML = "";

  if (atividadesDaSala.length === 0) {
    const vazio = document.createElement("div");
    vazio.className = "atividade-vazia";
    vazio.innerHTML = "<strong>Ainda não há atividades cadastradas para " + salaAtual + ".</strong><span>Os links dos professores poderão ser adicionados nesta sala.</span>";
    atividadesOficinaElemento.appendChild(vazio);
    return;
  }

  atividadesDaSala.forEach(function (atividade) {
    const cartao = document.createElement("article");
    cartao.className = "atividade-cartao" + (etapaAtual.id === "efai" ? " atividade-crianca" : "");

    const textos = document.createElement("div");
    textos.className = "atividade-textos";

    const etiquetas = document.createElement("div");
    etiquetas.className = "atividade-etiquetas";
    etiquetas.innerHTML = "<span class='etiqueta-disciplina'></span><span class='etiqueta-sala'></span>";
    etiquetas.querySelector(".etiqueta-disciplina").textContent = atividade.disciplina;
    etiquetas.querySelector(".etiqueta-sala").textContent = salaAtual;

    const titulo = document.createElement("h3");
    titulo.textContent = atividade.titulo;

    const descricao = document.createElement("p");
    descricao.textContent = atividade.descricao;

    const professor = document.createElement("p");
    professor.className = "atividade-professor";
    professor.textContent = "Professor(a): " + atividade.professor;

    const link = document.createElement("a");
    link.className = "atividade-botao";
    link.href = atividade.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = (atividade.textoBotao || "Acessar atividade") + "  ▶";

    textos.append(etiquetas, titulo, descricao, professor);
    cartao.append(textos, link);
    atividadesOficinaElemento.appendChild(cartao);
  });
}

// [OFICINA] Atualiza a seção inteira
function mostrarOficina() {
  mostrarEtapas();
  mostrarSalas();
  mostrarAtividades();
}

mostrarOficina();
