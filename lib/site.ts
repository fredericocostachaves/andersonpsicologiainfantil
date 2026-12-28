export const site = {
  name: "Anderson Leal",
  tagline: "Psicologia e Educação",
  subtitle: "Serviços Infantis Integrados",
  crp: "CRP 21/02219",
  clinicName: "Clínica Nacido Contigo",
  address: "Rua das Tulipas, nº 1824 – Jóquei, Teresina – PI",
  whatsappNumber: "+5586999996675",
  whatsappMessage: "Olá! Gostaria de agendar uma avaliação.",
  youtube: "https://www.youtube.com/@anderson.psicoinfantil",
  instagram: "https://www.instagram.com/anderson.psicoinfantil",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Rua das Tulipas, 1824, Jóquei, Teresina - PI"),
} as const;

export const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  site.whatsappMessage,
)}`;

export const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Contraturno", href: "#contraturno" },
  { label: "Sobre", href: "#sobre" },
  { label: "A clínica", href: "#clinica" },
  { label: "Dúvidas", href: "#faq" },
] as const;

export type IconName =
  | "child"
  | "chat"
  | "puzzle"
  | "brain"
  | "sprout"
  | "family"
  | "book"
  | "clipboard"
  | "blocks"
  | "bulb"
  | "school"
  | "pencil"
  | "check"
  | "pin"
  | "whatsapp"
  | "youtube"
  | "instagram"
  | "arrow"
  | "menu"
  | "close"
  | "chevron";

export type Service = {
  title: string;
  icon: IconName;
};

export type ServiceGroup = {
  title: string;
  description: string;
  icon: IconName;
  services: Service[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    title: "Avaliação e Diagnóstico",
    description:
      "Processos estruturados para compreender o perfil cognitivo, neuropsicológico e de aprendizagem da criança, orientando o plano de cuidado.",
    icon: "brain",
    services: [
      {
        title: "Avaliação e Intervenção Neuropsicológica",
        icon: "brain",
      },
      {
        title: "Avaliação Psicopedagógica",
        icon: "clipboard",
      },
      {
        title: "Neuropsicologia aplicada às dificuldades de aprendizagem",
        icon: "bulb",
      },
    ],
  },
  {
    title: "Intervenção e Acompanhamento",
    description:
      "Atendimentos e treinamentos individualizados para desenvolver habilidades, reduzir dificuldades e apoiar a família no dia a dia.",
    icon: "puzzle",
    services: [
      { title: "Psicologia Infantil", icon: "child" },
      { title: "Psicoterapia", icon: "chat" },
      { title: "ABA", icon: "puzzle" },
      { title: "Intervenção Precoce", icon: "sprout" },
      { title: "Treinamento Parental", icon: "family" },
      {
        title: "Psicomotricidade/Grafomotricidade para a escrita",
        icon: "pencil",
      },
    ],
  },
  {
    title: "Educação e Inclusão",
    description:
      "Suporte pedagógico e inclusivo para favorecer a aprendizagem, a autonomia e a participação escolar.",
    icon: "school",
    services: [
      { title: "Psicopedagogia e Educação Especial", icon: "book" },
      { title: "ABA aplicada à Educação", icon: "blocks" },
      { title: "Suporte para Inclusão Escolar", icon: "school" },
    ],
  },
];

export const contraturnoItems = [
  "Suporte na realização das tarefas escolares",
  "Desenvolvimento de habilidades de leitura, escrita e matemática",
  "Educação Especializada para crianças com autismo, deficiência intelectual e TDAH",
];

export const credenciais = [
  "Psicólogo, Neuropsicólogo e Psicopedagogo – CRP 21/02219",
  "Mais de 10 anos de atuação com TEA",
  "Terapia Comportamental (ABA) e Cognitivo-Comportamental (TCC)",
  "Mestre em Educação (Área de Pesquisa: Educação Especial Inclusiva)",
  "Especialista em Neuropsicologia: Avaliação e Reabilitação",
  "Especialista em Intervenção ABA para Autismo e Deficiência Intelectual",
  "Especialista em Psicopedagogia baseada na Análise do Comportamento Aplicada (ABA)",
  "Psicomotricidade no Autismo e outros Transtornos do Desenvolvimento",
  "Fellow Certificate Modelo DIR-FCD (Profectum/EUA)",
  "Formação Profissional Modelo Denver de Intervenção Precoce",
  "Certificação no Project ImPACT – Advanced Course (Treinamento Parental)",
];

export type FaqBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: { label?: string; text: string }[] };

export type FaqItem = {
  question: string;
  answer: FaqBlock[];
};

export const faq: FaqItem[] = [
  {
    question: "Qual faixa etária vocês atendem?",
    answer: [
      {
        type: "p",
        text: "Atendemos crianças e adolescentes de 0 a 14 anos, oferecendo serviços especializados desde a primeira infância até o final do Ensino Fundamental II.",
      },
      {
        type: "p",
        text: "Um dos nossos diferenciais é a intervenção precoce, que busca estimular o desenvolvimento de habilidades fundamentais em bebês e crianças pequenas.",
      },
      {
        type: "p",
        text: "Ao longo das diferentes etapas do desenvolvimento, oferecemos suporte às necessidades específicas de cada faixa etária, contemplando habilidades cognitivas, comunicativas, comportamentais, emocionais, sociais e acadêmicas.",
      },
    ],
  },
  {
    question: "Quantas sessões tem o processo de avaliação?",
    answer: [
      {
        type: "p",
        text: "Tudo começa com uma consulta inicial, na qual o profissional busca compreender as principais queixas e necessidades da criança e da família. Essa etapa é essencial para direcionar e otimizar o processo de avaliação.",
      },
      {
        type: "p",
        text: "Em geral, a avaliação dura entre 8 e 12 sessões, podendo variar conforme as necessidades de cada criança. Algumas demandas podem exigir procedimentos ou avaliações complementares para uma compreensão mais precisa das dificuldades apresentadas.",
      },
    ],
  },
  {
    question: "Como funciona a avaliação neuropsicológica?",
    answer: [
      {
        type: "p",
        text: "A avaliação neuropsicológica utiliza testes psicológicos e instrumentos complementares para compreender o funcionamento cognitivo, comportamental e emocional da criança. São avaliadas habilidades como inteligência, atenção, memória, aprendizagem, velocidade de processamento e funções executivas, entre outras.",
      },
      {
        type: "p",
        text: "Esse processo contribui para a investigação diagnóstica, esclarece dificuldades do desenvolvimento e da aprendizagem, responde a encaminhamentos médicos e escolares e orienta a elaboração de planos de intervenção individualizados.",
      },
      {
        type: "p",
        text: "Como as demais avaliações, pode durar entre 8 e 12 sessões.",
      },
    ],
  },
  {
    question: "O que é a intervenção ABA? Como funciona?",
    answer: [
      {
        type: "p",
        text: "A ABA (Análise do Comportamento Aplicada) é uma ciência que estuda o comportamento e os processos de aprendizagem. Por meio de seus princípios e estratégias, buscamos ensinar novos comportamentos e habilidades que ampliam a independência da criança no dia a dia.",
      },
      {
        type: "p",
        text: "A intervenção parte de uma avaliação individualizada e, dependendo das necessidades identificadas, pode ser organizada de duas formas:",
      },
      {
        type: "list",
        items: [
          {
            label: "Intervenção focal:",
            text: "direcionada ao desenvolvimento de habilidades específicas ou ao manejo de determinadas dificuldades comportamentais.",
          },
          {
            label: "Intervenção abrangente:",
            text: "contempla diferentes áreas do desenvolvimento, como comunicação, interação social, aprendizagem, autonomia e habilidades da vida diária, por meio de um plano integrado.",
          },
        ],
      },
      {
        type: "p",
        text: "Em ambos os casos, os resultados são acompanhados continuamente, permitindo ajustar as estratégias de acordo com a evolução de cada criança.",
      },
    ],
  },
  {
    question: "De quantas sessões semanais meu filho precisa?",
    answer: [
      {
        type: "p",
        text: "A quantidade de sessões semanais é definida de forma individualizada, considerando as necessidades da criança, suas dificuldades, os objetivos de intervenção e o contexto familiar e escolar.",
      },
      {
        type: "p",
        text: "Algumas crianças necessitam de intervenções focais, com menor frequência semanal, enquanto outras podem demandar intervenções mais abrangentes e intensivas.",
      },
      {
        type: "p",
        text: "A avaliação inicial orienta essa definição. Ao longo da intervenção, a frequência das sessões pode ser ajustada conforme a evolução da criança.",
      },
    ],
  },
  {
    question: "Como começar no contraturno escolar?",
    answer: [
      {
        type: "p",
        text: "Nosso contraturno escolar oferece suporte individualizado, e muitas das crianças atendidas apresentam diagnósticos específicos. Por isso, antes de iniciar as atividades, é importante conhecer bem a criança e entender do que ela precisa.",
      },
      {
        type: "p",
        text: "O primeiro passo é a avaliação psicopedagógica, que permite identificar não apenas as dificuldades de aprendizagem, mas também compreender os fatores que estão por trás delas.",
      },
      {
        type: "p",
        text: "A partir dessa avaliação, definimos os objetivos, as estratégias de ensino e os recursos necessários para oferecer um suporte educacional adequado a cada criança.",
      },
    ],
  },
  {
    question: "Vocês fazem as tarefas escolares no contraturno?",
    answer: [
      {
        type: "p",
        text: "Sim. O acompanhamento das tarefas escolares faz parte do nosso serviço de contraturno. O planejamento é individualizado e construído em parceria com a escola da criança, considerando suas necessidades e objetivos de aprendizagem.",
      },
      {
        type: "p",
        text: "Além das tarefas escolares, realizamos atividades complementares direcionadas ao desenvolvimento das habilidades necessárias para que a criança supere suas dificuldades e conquiste maior autonomia na aprendizagem.",
      },
    ],
  },
];
