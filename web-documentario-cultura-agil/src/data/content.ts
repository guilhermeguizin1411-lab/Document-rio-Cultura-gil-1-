/**
 * ============================================================
 *  CONTEÚDO DO DOCUMENTÁRIO  —  ARQUIVO ÚNICO DE TEXTOS
 * ============================================================
 *  Tudo que aparece escrito no site está aqui.
 *  Para corrigir um texto: ache o capítulo, edite o texto entre aspas.
 *  Dica: use Ctrl+F e procure um pedaço do texto que você quer mudar.
 *
 *  Tags de status de cada capítulo (campo "status"):
 *    "completo"  -> texto final
 *    "rascunho"  -> texto-base com conceitos consolidados, precisa de revisão
 *    "estrutura" -> só a estrutura; falta redigir
 *
 *  REGRA ACADÊMICA: nada aqui deve ser inventado.
 *  Entrevistas, números e referências só entram se forem reais e verificáveis.
 * ============================================================
 */

// ---------- Tipos (não precisa mexer) ----------

export type ChapterStatus = "completo" | "rascunho" | "estrutura";

export type Block =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string; author: string; source?: string }
  | { type: "list"; title?: string; items: { title: string; text: string }[] }
  | { type: "values"; items: { valued: string; over: string }[]; footnote?: string }
  | { type: "image"; mediaKey: string }
  | { type: "pending"; label: string; text: string }
  | { type: "interviews" }
  | { type: "references" }
  | { type: "credits" };

export interface Chapter {
  /** número do capítulo (1 a 9) */
  number: number;
  /** id da âncora na página (cap-1, cap-2...) */
  id: string;
  /** título curto usado no menu */
  navTitle: string;
  /** título completo exibido no capítulo */
  title: string;
  /** frase de abertura do capítulo */
  intro: string;
  status: ChapterStatus;
  blocks: Block[];
}

export interface InterviewQA {
  question: string;
  answer: string;
}

export interface Interview {
  id: string;
  /** rótulo do espaço (ex.: "Entrevistado 1") */
  slotLabel: string;
  /** PREENCHER: nome real. Se ficar vazio, o card aparece como "aguardando dados". */
  name: string;
  role: string;
  organization: string;
  /** data da entrevista */
  date: string;
  /** chave de foto em src/data/media.ts (opcional) */
  photoMediaKey?: string;
  /** apresentação curta do entrevistado, escrita por vocês */
  intro: string;
  qa: InterviewQA[];
  /** link do vídeo da entrevista (opcional) */
  videoUrl?: string;
  /** crédito da entrevista (quem gravou/transcreveu, autorização de uso) */
  credit: string;
}

export interface Reference {
  /** referência completa em ABNT, SEM a parte "Acesso em" */
  abnt: string;
  /** data de acesso, ex.: "25 nov. 2026" (preencher) */
  accessDate: string;
}

// ---------- Textos gerais do site ----------

const site = {
  metaTitle: "A Cultura Ágil nas Empresas de TI | Web Documentário",
  metaDescription:
    "Web documentário acadêmico sobre como o Scrum Master influencia o ambiente ágil nas empresas de TI. UNICEPLAC, Grupo 6, Projeto 10.",
  shortTitle: "A Cultura Ágil nas Empresas de TI",
};

// ---------- Textos de interface (botões, rótulos, avisos) ----------

const ui = {
  chapterWord: "Capítulo",
  menuButton: "Capítulos",
  menuTitle: "Índice do documentário",
  menuClose: "Fechar índice",
  progressLabel: "Progresso de leitura",
  railLabel: "Navegação por capítulos",
  statusLabels: {
    completo: "Texto final",
    rascunho: "Rascunho para revisão",
    estrutura: "Estrutura pronta",
  } as Record<ChapterStatus, string>,
  imagePlaceholder: {
    expectedFile: "Arquivo esperado",
    hint: "Coloque a imagem nesse caminho para ela aparecer aqui.",
    unknownKey: "Chave de mídia não encontrada em src/data/media.ts",
  },
  interview: {
    emptyTitle: "Aguardando dados reais",
    emptyText:
      "Preencha este espaço em src/data/content.ts (lista \"interviews\") com os dados de uma pessoa realmente entrevistada.",
    scriptLabel: "Roteiro de perguntas",
    answerPending: "Resposta a preencher a partir da entrevista real.",
    roleLabel: "Cargo",
    orgLabel: "Empresa",
    dateLabel: "Data",
    watchVideo: "Assistir à entrevista",
  },
  references: {
    accessWord: "Acesso em",
    accessPending: "____ (preencher)",
  },
  credits: {
    teamTitle: "Equipe",
    courseLabel: "Disciplina",
    professorLabel: "Professor",
    institutionLabel: "Instituição",
    groupLabel: "Identificação",
  },
  scrollCue: "Role para começar",
  valuesConnector: "mais que",
};

// ---------- Capítulo 1: Abertura (tela inicial) ----------

const hero = {
  meta: "Documentário acadêmico interativo",
  title: "A Cultura Ágil nas Empresas de TI",
  subtitle: "Como o Scrum Master influencia o ambiente ágil",
  description:
    "Um percurso em nove capítulos sobre como equipes de tecnologia trabalham, aprendem e se organizam, e sobre o papel de quem cuida desse ambiente.",
  identification: [
    "UNICEPLAC",
    "Grupo 6 — Projeto 10",
    "Projeto Integrado de Certificação em Governança e Gestão de TI",
  ],
  cta: "Iniciar leitura",
  ctaTarget: "cap-2",
  logoAlt:
    "Logomarca do documentário A Cultura Ágil nas Empresas de TI, com a letra A estilizada, ciclo iterativo, seta, ícone de equipe e símbolo de código",
  nonCommercial: "Trabalho acadêmico de pesquisa, sem fins comerciais.",
};

// ---------- Rodapé ----------

const footer = {
  line1: "A Cultura Ágil nas Empresas de TI",
  line2: "UNICEPLAC — Centro Universitário do Planalto Central Aparecido dos Santos",
  line3: "Grupo 6 — Projeto 10 · Trabalho acadêmico sem fins comerciais",
};

// ---------- Roteiro de entrevista (perguntas-modelo, sem respostas) ----------
// Edite, apague ou acrescente perguntas. As respostas só entram depois
// da entrevista real.

const interviewScript: string[] = [
  "Como é o seu dia a dia de trabalho e qual é o seu papel na equipe?",
  "Na sua experiência, o que o Scrum Master faz no dia a dia?",
  "Como essa atuação muda o jeito de a equipe trabalhar em conjunto?",
  "Qual foi o maior desafio que você enfrentou na adoção de práticas ágeis?",
  "O que você diria para quem está começando nessa área?",
];

const emptyQA = (): InterviewQA[] => interviewScript.map((question) => ({ question, answer: "" }));

// ---------- Capítulo 6: Entrevistados (REAIS) ----------
// Preencha apenas com pessoas que realmente foram entrevistadas
// e que autorizaram o uso das informações.

const interviews: Interview[] = [
  {
    id: "entrevista-1",
    slotLabel: "Entrevistado 1",
    name: "", // <- PREENCHER
    role: "", // <- PREENCHER
    organization: "", // <- PREENCHER
    date: "", // <- PREENCHER
    photoMediaKey: "cap-06-entrevista-1-foto",
    intro: "",
    qa: emptyQA(),
    videoUrl: "",
    credit: "",
  },
  {
    id: "entrevista-2",
    slotLabel: "Entrevistado 2 (opcional)",
    name: "", // <- PREENCHER
    role: "",
    organization: "",
    date: "",
    photoMediaKey: "cap-06-entrevista-2-foto",
    intro: "",
    qa: emptyQA(),
    videoUrl: "",
    credit: "",
  },
];

// ---------- Capítulo 9: Referências (somente fontes verificáveis) ----------
// Acrescente aqui cada fonte realmente usada no texto. Padrão ABNT.

const references: Reference[] = [
  {
    abnt:
      "BECK, Kent et al. Manifesto for Agile Software Development. 2001. Disponível em: https://agilemanifesto.org/.",
    accessDate: "",
  },
  {
    abnt:
      "SCHWABER, Ken; SUTHERLAND, Jeff. The Scrum Guide: the definitive guide to Scrum: the rules of the game. 2020. Disponível em: https://scrumguides.org/.",
    accessDate: "",
  },
];

// ---------- Capítulo 9: Ficha técnica ----------

const credits = {
  team: [
    "Gabriel Lucas da Silva de Oliveira",
    "Guilherme Matos Alexandre",
    "Lukas dos Santos Ribeiro",
    "Ryan Kalil de Andrade Veras",
    "Samuel Matheus Mendes da Silva",
    "Danilo da Silva",
  ],
  course: "Projeto Integrado de Certificação em Governança e Gestão de TI",
  professor: "Osmam Brás de Souto",
  institution: "UNICEPLAC — Centro Universitário do Planalto Central Aparecido dos Santos",
  group: "Grupo 6 — Projeto 10",
};

// ---------- Os 9 capítulos ----------

const chapters: Chapter[] = [
  // ======================= CAPÍTULO 1 =======================
  // A tela de abertura usa o objeto "hero" acima.
  {
    number: 1,
    id: "cap-1",
    navTitle: "Abertura",
    title: "Abertura",
    intro: "",
    status: "completo",
    blocks: [],
  },

  // ======================= CAPÍTULO 2 =======================
  {
    number: 2,
    id: "cap-2",
    navTitle: "A transformação do trabalho",
    title: "A Transformação do Trabalho nas Empresas de TI",
    intro:
      "O jeito de desenvolver software mudou porque o ambiente em que as empresas trabalham também mudou.",
    status: "rascunho",
    blocks: [
      {
        type: "paragraph",
        text: "Durante muito tempo, projetos de software foram conduzidos em etapas sequenciais: levantar requisitos, projetar, construir, testar e entregar. Esse modelo, conhecido como cascata (waterfall), funciona bem quando o que precisa ser feito é conhecido e estável desde o início.",
      },
      { type: "image", mediaKey: "cap-02-waterfall" },
      {
        type: "paragraph",
        text: "Quando as necessidades do cliente mudam com frequência, uma abordagem muito linear tem dificuldade de reagir: o retorno chega tarde e mudar de rumo custa caro. É nesse contexto que as abordagens ágeis ganham espaço.",
      },
      {
        type: "list",
        title: "Pontos que este capítulo vai desenvolver",
        items: [
          { title: "Cenário", text: "Como o desenvolvimento de software mudou e por que as empresas buscam mais adaptação." },
          { title: "Limites do modelo linear", text: "Onde abordagens rígidas encontram dificuldade." },
          { title: "Necessidade de adaptação", text: "Por que equipes precisam aprender e ajustar o caminho durante o projeto." },
        ],
      },
      {
        type: "pending",
        label: "Referência necessária",
        text: "Inclua aqui autor(es) e ano de uma fonte verificável que sustente esta seção e registre-a no Capítulo 9.",
      },
    ],
  },

  // ======================= CAPÍTULO 3 =======================
  {
    number: 3,
    id: "cap-3",
    navTitle: "Manifesto Ágil",
    title: "Manifesto Ágil",
    intro:
      "Em 2001, um grupo de profissionais de software registrou por escrito o que considerava mais importante ao desenvolver software.",
    status: "rascunho",
    blocks: [
      {
        type: "paragraph",
        text: "O Manifesto para o Desenvolvimento Ágil de Software foi publicado em fevereiro de 2001, após um encontro de 17 profissionais em Utah, nos Estados Unidos. Ele reúne quatro valores e doze princípios.",
      },
      {
        type: "values",
        items: [
          { valued: "Indivíduos e interações", over: "processos e ferramentas" },
          { valued: "Software em funcionamento", over: "documentação abrangente" },
          { valued: "Colaboração com o cliente", over: "negociação de contratos" },
          { valued: "Responder a mudanças", over: "seguir um plano" },
        ],
        footnote:
          "Isto é, mesmo havendo valor nos itens à direita, valorizamos mais os itens à esquerda.",
      },
      { type: "image", mediaKey: "cap-03-manifesto" },
      {
        type: "pending",
        label: "Princípios",
        text: "Inclua aqui os 12 princípios do Manifesto, copiando a tradução oficial do site agilemanifesto.org, e comente os que mais se ligam ao tema do grupo.",
      },
    ],
  },

  // ======================= CAPÍTULO 4 =======================
  {
    number: 4,
    id: "cap-4",
    navTitle: "Entendendo o Scrum",
    title: "Entendendo o Scrum",
    intro:
      "O Scrum é um dos frameworks ágeis mais usados. Entender suas peças ajuda a ver onde o Scrum Master atua.",
    status: "rascunho",
    blocks: [
      {
        type: "paragraph",
        text: "Segundo o Scrum Guide, o Scrum é um framework leve que ajuda pessoas, times e organizações a gerar valor por meio de soluções adaptativas para problemas complexos.",
      },
      {
        type: "list",
        title: "Empirismo: os três pilares",
        items: [
          { title: "Transparência", text: "O trabalho e o processo ficam visíveis para quem precisa decidir sobre eles." },
          { title: "Inspeção", text: "O time verifica com frequência o andamento do trabalho e o rumo em direção ao objetivo." },
          { title: "Adaptação", text: "Quando algo se desvia do esperado, o time ajusta o que for preciso o quanto antes." },
        ],
      },
      {
        type: "list",
        title: "Responsabilidades (accountabilities)",
        items: [
          { title: "Product Owner", text: "Responsável por maximizar o valor do produto e gerenciar o Product Backlog." },
          { title: "Desenvolvedores (Developers)", text: "Responsáveis por criar qualquer aspecto de um Incremento utilizável a cada Sprint." },
          { title: "Scrum Master", text: "Responsável por estabelecer o Scrum e pela efetividade do Time Scrum." },
        ],
      },
      {
        type: "list",
        title: "Eventos",
        items: [
          { title: "Sprint", text: "Ciclo de duração fixa que contém todos os demais eventos." },
          { title: "Planejamento da Sprint (Sprint Planning)", text: "Define o que será feito na Sprint e como." },
          { title: "Daily Scrum", text: "Reunião curta para inspecionar o progresso e ajustar o plano do dia." },
          { title: "Revisão da Sprint (Sprint Review)", text: "Inspeção do resultado e conversa sobre os próximos passos com as partes interessadas." },
          { title: "Retrospectiva da Sprint (Sprint Retrospective)", text: "O time planeja formas de aumentar sua qualidade e efetividade." },
        ],
      },
      {
        type: "list",
        title: "Artefatos e seus compromissos",
        items: [
          { title: "Product Backlog", text: "Lista ordenada do que é necessário para melhorar o produto. Compromisso: Meta do Produto." },
          { title: "Sprint Backlog", text: "O que foi selecionado para a Sprint, com o plano de entrega. Compromisso: Meta da Sprint." },
          { title: "Incremento", text: "Passo concreto em direção à Meta do Produto. Compromisso: Definição de Pronto." },
        ],
      },
      { type: "image", mediaKey: "cap-04-scrum-framework" },
      {
        type: "pending",
        label: "Revisão",
        text: "Confira cada termo com a versão em português do Scrum Guide (2020) e ajuste a redação com suas próprias palavras.",
      },
    ],
  },

  // ======================= CAPÍTULO 5 =======================
  {
    number: 5,
    id: "cap-5",
    navTitle: "O papel do Scrum Master",
    title: "O Papel do Scrum Master",
    intro:
      "O Scrum Master não gerencia pessoas: ele cuida para que o time consiga trabalhar bem e o Scrum funcione.",
    status: "rascunho",
    blocks: [
      {
        type: "paragraph",
        text: "O Scrum Guide descreve o Scrum Master como líder a serviço do Time Scrum e da organização. Seu foco é ajudar todos a entenderem a teoria e a prática do Scrum.",
      },
      {
        type: "list",
        title: "Como o Scrum Master serve",
        items: [
          { title: "O time", text: "Orienta o time em autogerenciamento e multidisciplinaridade, ajuda a manter o foco em incrementos de valor e a remover impedimentos." },
          { title: "O Product Owner", text: "Ajuda a definir metas do produto e a manter o Product Backlog claro e gerenciável." },
          { title: "A organização", text: "Apoia a adoção do Scrum, orienta líderes e remove barreiras entre as partes interessadas e o time." },
        ],
      },
      { type: "image", mediaKey: "cap-05-scrum-master" },
      {
        type: "list",
        title: "Perguntas para desenvolver a análise do grupo",
        items: [
          { title: "Facilitação", text: "De que forma facilitar eventos influencia a participação e a confiança do time?" },
          { title: "Impedimentos", text: "O que muda no ambiente quando impedimentos são tratados rapidamente?" },
          { title: "Liderança servidora", text: "Como esse jeito de liderar aparece nas atitudes do dia a dia?" },
          { title: "Cultura", text: "Quais evidências, na literatura e nas entrevistas, ligam o Scrum Master ao ambiente ágil?" },
        ],
      },
    ],
  },

  // ======================= CAPÍTULO 6 =======================
  {
    number: 6,
    id: "cap-6",
    navTitle: "Entrevistas reais",
    title: "Entrevistas Reais",
    intro:
      "A voz de quem vive o dia a dia das equipes. Este espaço é reservado a profissionais realmente entrevistados pelo grupo.",
    status: "estrutura",
    blocks: [
      { type: "interviews" },
      {
        type: "pending",
        label: "Antes de publicar",
        text: "Confirme a autorização de uso do nome, da imagem e das falas de cada entrevistado e registre o crédito no card.",
      },
    ],
  },

  // ======================= CAPÍTULO 7 =======================
  {
    number: 7,
    id: "cap-7",
    navTitle: "Cultura ágil na prática",
    title: "Cultura Ágil na Prática",
    intro:
      "Como os valores aparecem na rotina das equipes, e onde a adoção encontra dificuldades.",
    status: "estrutura",
    blocks: [
      { type: "image", mediaKey: "cap-07-equipe-em-pratica" },
      {
        type: "list",
        title: "Temas do capítulo",
        items: [
          { title: "Colaboração", text: "Como o time conversa, decide e divide responsabilidades." },
          { title: "Melhoria contínua", text: "Como o time aprende com o próprio trabalho, por exemplo nas retrospectivas." },
          { title: "Métricas saudáveis", text: "Que medidas ajudam o time a enxergar o trabalho sem virar cobrança individual." },
          { title: "Desafios de adoção", text: "Dificuldades reais de adotar práticas ágeis em uma empresa." },
        ],
      },
      {
        type: "pending",
        label: "Redigir",
        text: "Desenvolva cada tema com fontes verificáveis e com trechos das entrevistas reais do Capítulo 6.",
      },
    ],
  },

  // ======================= CAPÍTULO 8 =======================
  {
    number: 8,
    id: "cap-8",
    navTitle: "Análise e conclusão",
    title: "Análise e Conclusão",
    intro:
      "Síntese crítica que liga teoria, prática e o papel do Scrum Master na cultura ágil.",
    status: "estrutura",
    blocks: [
      { type: "image", mediaKey: "cap-08-sintese" },
      {
        type: "list",
        title: "Eixos da análise",
        items: [
          { title: "Teoria", text: "O que o Manifesto Ágil e o Scrum Guide dizem sobre o papel." },
          { title: "Prática", text: "O que as entrevistas mostraram sobre esse papel no dia a dia." },
          { title: "Conexão", text: "Onde teoria e prática se encontram ou se afastam." },
          { title: "Conclusão", text: "Resposta do grupo à pergunta do tema." },
        ],
      },
      {
        type: "pending",
        label: "Redigir",
        text: "Escreva a conclusão do grupo usando apenas o que foi apresentado nos capítulos anteriores.",
      },
    ],
  },

  // ======================= CAPÍTULO 9 =======================
  {
    number: 9,
    id: "cap-9",
    navTitle: "Referências e créditos",
    title: "Referências e Créditos Acadêmicos",
    intro: "Fontes consultadas e ficha técnica do trabalho.",
    status: "rascunho",
    blocks: [
      { type: "heading", text: "Referências" },
      { type: "references" },
      { type: "heading", text: "Ficha técnica" },
      { type: "credits" },
      { type: "image", mediaKey: "cap-09-equipe" },
    ],
  },
];

export const content = {
  site,
  ui,
  hero,
  footer,
  chapters,
  interviews,
  references,
  credits,
};
