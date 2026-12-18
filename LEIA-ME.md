# Site do Laboratório de Informática — recriação

Este projeto recria o site em HTML, CSS e JavaScript puros, por partes, com comentários curtos em português e etiquetas pesquisáveis.

## Arquivos

- `index.html` — estrutura e conteúdo da página.
- `style.css` — aparência: cores, fontes, tamanhos, sombras e celular.
- `atividades.js` — lista fácil de editar com etapas, salas e links dos professores.
- `script.js` — comportamento: menu do celular, busca, Oficina e ano automático do rodapé.
- `imagens/` — brasão, banner e logos usados no site.

## Como abrir para testar

1. Abra a pasta `site-laboratorio-recriacao`.
2. Clique duas vezes em `index.html`.
3. O site de teste abrirá no navegador, sem alterar o site que está no ar.

## Passo 1 — estrutura e cabeçalho

Neste passo foram criados:

- estrutura básica da página;
- cabeçalho fixo com brasão e nome do laboratório;
- menu com Planejamento em destaque;
- contato somente pelo e-mail do laboratório no rodapé, sem botão de e-mail no menu;
- rodapé com e-mail clicável;
- menu que abre e fecha no celular.

## Passo 2 — banner e Planejamento

Neste passo foram criados:

- apresentação inicial azul-marinho com o banner do laboratório;
- botões “Ver atividades” e “Cursos com certificado”;
- faixa com espaço educativo, atendimento e funcionamento;
- cartão “Planejamento dos Professores”;
- botão “Acessar planejamento” apontando para a planilha atual.

## Passo 3 — caminhos e busca funcionando

Neste passo foram criados:

- seção “Encontre seu próximo caminho”;
- cartões de Oficina, ENEM e Cursos;
- busca que encontra Planejamento, Oficina, Recursos, ENEM, Cursos, Regras, Legislação, Projetos e e-mail;
- busca sem diferenciar maiúsculas e acentos;
- botão para limpar a busca;
- Enter abre o primeiro resultado;
- mensagem quando nenhum conteúdo é encontrado.

## Passo 4 — Oficina de Informática

Neste passo foram criados:

- escolha de etapa: Anos Iniciais, Anos Finais e Ensino Médio;
- escolha de sala dentro de cada etapa;
- atividades mostradas conforme a sala;
- atividades separadas por sala no arquivo `atividades.js`: um professor pode ter várias turmas e um link diferente para cada uma; trocar o link de uma sala não altera as outras. Hoje o mesmo link da Prof.ª Mariza está repetido do 1º ao 5º ano EFAI porque é o link atual dela para essas turmas, mas cada ano pode ser alterado separadamente;
- arquivo `atividades.js` para acrescentar links dos professores sem mexer no desenho;
- mensagem quando uma sala ainda não tem atividades;
- Anos Iniciais bem mais visíveis para crianças pequenas e em alfabetização: aviso grande, botões altos, desenhos grandes, rótulos curtos como “1º ano” e botão “Abrir jogos” maior.

## Passo 5 — Recursos, ENEM e Cursos

Neste passo foram criados:

- Recursos Prediletos dos Educadores: PhET, Wayground e Kahoot!;
- Preparação para ENEM: Iônica e Estudo Play, com logos das plataformas e cards menores (procure `[EDITAR: LOGOS ENEM]` no `style.css` para ajustar tamanho e espaçamento);
- Cursos com Certificados: Senar Play, Fundação Bradesco, Fundação Santander e Plataforma Aprenda;
- cartões clicáveis com links abrindo em nova aba;
- logos das plataformas de cursos dentro da pasta `imagens/`;
- cards de cursos menores: 4 lado a lado no computador, 2 em tela menor e 1 no celular pequeno (procure `[EDITAR: LOGOS CURSOS]` no `style.css` para ajustar tamanho e espaçamento).

## Passo 6 — Regras, Legislação e Projetos

Neste passo foram criados:

- Regras de Uso: equipamentos, segurança da informação, internet responsável e consequências;
- Legislação CTPM com áreas que abrem e fecham para Alunos e Professores;
- conteúdo de Conduta do Aluno e botão para o documento completo em PDF;
- conteúdo Para Professores resumido do Regimento Escolar do CTPM localizado: composição do Corpo Docente, atribuições, direitos, deveres e proibições, sem destaque específico para o PALIE, com botão para o PDF do Regimento; confirmar a versão vigente com a DEEAS/DEE e a direção antes da publicação;
- Projetos Educacionais: Laboratório de Gamificação e Pesquisa Orientada.
- Contato final, sem formulário, com o e-mail clicável do laboratório em destaque e repetido no rodapé.

Com isso, todas as seções do menu já levam a conteúdos visíveis. O próximo passo é a revisão final: celular, links, textos, acessibilidade e preparação para publicação com backup.

## Onde procurar para alterar

Use `Ctrl+F` no editor de código e procure por:

- `[EDITAR: PLANEJAMENTO]` — link do Planejamento.
- `[EDITAR: EMAIL]` — e-mail do laboratório.
- `[EDITAR: CORES]` — cores principais.
- `[EDITAR: TÍTULO]` — título da aba do navegador.
- `[SEÇÃO: CABEÇALHO]` — cabeçalho.
- `[SEÇÃO: MENU]` — menu.
- `[SEÇÃO: CONTEÚDO]` — área principal.
- `[SEÇÃO: APRESENTAÇÃO]` — banner e informações rápidas.
- `[EDITAR: BANNER]` — imagem principal.
- `[EDITAR: INFORMAÇÕES RÁPIDAS]` — atendimento e funcionamento.
- `[SEÇÃO: PLANEJAMENTO]` — cartão dos professores.
- `[SEÇÃO: CAMINHOS]` — busca e atalhos principais.
- `[EDITAR: BUSCA]` — campo e lista de destinos da busca.
- `[EDITAR: CAMINHOS]` — cartões de Oficina, ENEM e Cursos.
- `[SEÇÃO: OFICINA]` — atividades por etapa e sala.
- `[EDITAR: ETAPAS]` — etapas e salas da Oficina.
- `[EDITAR: ATIVIDADES]` — links enviados pelos professores.
- `[OFICINA: CRIANÇAS]` — destaque visual do 1º ao 5º ano.
- `[SEÇÃO: RECURSOS]` e `[EDITAR: RECURSOS]` — ferramentas dos educadores.
- `[SEÇÃO: ENEM]` e `[EDITAR: ENEM]` — plataformas do ENEM.
- `[SEÇÃO: CURSOS]` e `[EDITAR: CURSOS]` — cursos com certificado.
- `[SEÇÃO: REGRAS]` e `[EDITAR: REGRAS]` — normas do laboratório.
- `[SEÇÃO: LEGISLAÇÃO]` e `[EDITAR: PDF LEGISLAÇÃO]` — normas e documento completo.
- `[SEÇÃO: PROJETOS]` e `[EDITAR: PROJETOS]` — projetos educacionais.
- `[SEÇÃO: CONTATO]` — espaço final de contato, sem formulário.
- `[EDITAR: LOGOS ENEM]` — tamanho dos cards e logos da Iônica e do Estudo Play.
- `[EDITAR: LOGOS CURSOS]` — tamanho dos cards e logos dos cursos.
- `[SEÇÃO: RODAPÉ]` — rodapé.
- `[CELULAR]` — ajustes para telas pequenas.

## Próximo passo

Fazer a revisão final no computador e no celular, conferir todos os links e preparar a publicação com backup do site atual.
