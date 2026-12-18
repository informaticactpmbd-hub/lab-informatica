// [EDITAR: ETAPAS] Etapas e salas mostradas na Oficina
const etapasOficina = [
  {
    id: "efai",
    titulo: "Anos Iniciais",
    subtitulo: "1º ao 5º Ano do Ensino Fundamental",
    salas: [
      { nome: "1º Ano EFAI", rotulo: "1º ano", icone: "🎮" },
      { nome: "2º Ano EFAI", rotulo: "2º ano", icone: "🎨" },
      { nome: "3º Ano EFAI", rotulo: "3º ano", icone: "🧩" },
      { nome: "4º Ano EFAI", rotulo: "4º ano", icone: "🚀" },
      { nome: "5º Ano EFAI", rotulo: "5º ano", icone: "🏆" }
    ]
  },
  {
    id: "efaf",
    titulo: "Anos Finais",
    subtitulo: "6º ao 9º Ano do Ensino Fundamental",
    salas: [
      { nome: "6º Ano EFAF", rotulo: "6º ano", icone: "📘" },
      { nome: "7º Ano EFAF", rotulo: "7º ano", icone: "💻" },
      { nome: "8º Ano EFAF", rotulo: "8º ano", icone: "🔬" },
      { nome: "9º Ano EFAF", rotulo: "9º ano", icone: "🎯" }
    ]
  },
  {
    id: "em",
    titulo: "Ensino Médio",
    subtitulo: "1º ao 3º Ano do Ensino Médio",
    salas: [
      { nome: "1º Ano EM", rotulo: "1º ano EM", icone: "📚" },
      { nome: "2º Ano EM", rotulo: "2º ano EM", icone: "🧠" },
      { nome: "3º Ano EM", rotulo: "3º ano EM", icone: "🎓" }
    ]
  }
];

// [EDITAR: ATIVIDADES] Espaço para os professores deixarem suas atividades
// IMPORTANTE: cada sala tem sua própria lista.
// Um professor pode ter várias turmas e um link diferente para cada uma.
// Trocar o link de uma sala NÃO altera o link das outras salas.
// Para acrescentar atividade, copie um bloco { ... } dentro da sala certa,
// coloque vírgula entre os blocos e troque título, professor, disciplina e link.
const atividadesPorSala = {
  "1º Ano EFAI": [
    {
      titulo: "Atividades e jogos educativos",
      descricao: "Acesse os jogos e materiais compartilhados para a turma.",
      professor: "Prof.ª Mariza Simões",
      disciplina: "Oficina de Informática",
      link: "https://sites.google.com/view/prof-mariza-simoes/jogos",
      textoBotao: "Abrir jogos"
    }
  ],
  "2º Ano EFAI": [
    {
      titulo: "Atividades e jogos educativos",
      descricao: "Acesse os jogos e materiais compartilhados para a turma.",
      professor: "Prof.ª Mariza Simões",
      disciplina: "Oficina de Informática",
      link: "https://sites.google.com/view/prof-mariza-simoes/jogos",
      textoBotao: "Abrir jogos"
    }
  ],
  "3º Ano EFAI": [
    {
      titulo: "Atividades e jogos educativos",
      descricao: "Acesse os jogos e materiais compartilhados para a turma.",
      professor: "Prof.ª Mariza Simões",
      disciplina: "Oficina de Informática",
      link: "https://sites.google.com/view/prof-mariza-simoes/jogos",
      textoBotao: "Abrir jogos"
    }
  ],
  "4º Ano EFAI": [
    {
      titulo: "Atividades e jogos educativos",
      descricao: "Acesse os jogos e materiais compartilhados para a turma.",
      professor: "Prof.ª Mariza Simões",
      disciplina: "Oficina de Informática",
      link: "https://sites.google.com/view/prof-mariza-simoes/jogos",
      textoBotao: "Abrir jogos"
    }
  ],
  "5º Ano EFAI": [
    {
      titulo: "Atividades e jogos educativos",
      descricao: "Acesse os jogos e materiais compartilhados para a turma.",
      professor: "Prof.ª Mariza Simões",
      disciplina: "Oficina de Informática",
      link: "https://sites.google.com/view/prof-mariza-simoes/jogos",
      textoBotao: "Abrir jogos"
    }
  ],
  "6º Ano EFAF": [],
  "7º Ano EFAF": [],
  "8º Ano EFAF": [],
  "9º Ano EFAF": [],
  "1º Ano EM": [],
  "2º Ano EM": [],
  "3º Ano EM": []
};
