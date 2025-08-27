export interface SlideData {
  id: string;
  title: string;
  subtitle?: string;
  type: 'title' | 'content';
  image: string;
  content?: Array<{
    title: string;
    description: string;
  }>;
  intro?: string;
  ceremonies?: string[];
  description?: string;
  additionalText?: string;
  features?: string[] | Array<{
    title: string;
    description: string;
  }>;
  steps?: string[];
  questions?: string[] | Array<{
    type: string;
    title: string;
    description: string;
  }>;
  benefits?: string[];
  process?: Array<{
    title: string;
    description: string;
  }>;
  artifacts?: Array<{
    name: string;
    description: string;
    icon: string;
  }>;
  example?: string[] | string;
  board?: {
    todo: string[];
    inProgress: string[];
    done: string[];
  };
  characteristics?: Array<{
    title: string;
    description: string;
  }>;
}

export const slidesData: SlideData[] = [
  {
    id: 'slide_titulo',
    title: 'Scrum na Prática: Desenvolvendo um Aplicativo Escolar',
    subtitle: 'Gerenciamento Ágil de Tarefas com Foco no Cenário Educacional',
    type: 'title',
    image: '/search_images/ZjH3BxyYQGA8.png'
  },
  {
    id: 'slide_papeis',
    title: 'Os Pilares do Scrum: Papéis Essenciais',
    type: 'content',
    image: '/search_images/8q9JsLQ8UjkL.png',
    content: [
      {
        title: 'Product Owner',
        description: 'Responsável por definir e priorizar o que deve ser feito pela escola.'
      },
      {
        title: 'Scrum Master',
        description: 'Atua como facilitador, garantindo que a equipe escolar siga as práticas do Scrum.'
      },
      {
        title: 'Time de Desenvolvimento',
        description: 'Profissionais que implementam as funcionalidades do aplicativo de gerenciamento de tarefas escolares.'
      }
    ]
  },
  {
    id: 'slide_cerimonias_visao',
    title: 'O Ritmo do Desenvolvimento: As Cerimônias do Scrum',
    type: 'content',
    image: '/search_images/ytlyJnbIZ1IQ.png',
    intro: 'O Scrum define cinco cerimônias essenciais que estruturam o trabalho da equipe e garantem transparência, inspeção e adaptação contínuas durante o desenvolvimento do aplicativo escolar:',
    ceremonies: [
      'Sprint',
      'Planning (Planejamento da Sprint)',
      'Daily (Reunião Diária)',
      'Review (Revisão da Sprint)',
      'Retrospective (Retrospectiva da Sprint)'
    ]
  },
  {
    id: 'slide_cerimonia_sprint',
    title: 'Sprint: O Coração do Ciclo Ágil',
    type: 'content',
    image: '/search_images/qzILpN8LnGbl.webp',
    description: 'A Sprint é o coração do Scrum. É um período de tempo fixo (geralmente de 2 a 4 semanas) no qual a equipe trabalha para entregar um incremento de produto funcional.',
    additionalText: 'Para o desenvolvimento do aplicativo escolar, a Sprint fornece um ritmo constante e previsível, permitindo entregas frequentes de novas funcionalidades.',
    features: [
      'Duração fixa (timeboxed)',
      'Foco em objetivos específicos',
      'Entrega de incremento funcional'
    ]
  },
  {
    id: 'slide_cerimonia_planning',
    title: 'Planning: Definindo o Caminho da Sprint',
    type: 'content',
    image: '/search_images/j608opllarEN.jpg',
    description: 'No início de cada Sprint, a equipe se reúne para planejar o trabalho. Esta cerimônia é fundamental para definir o que será desenvolvido no aplicativo escolar durante a Sprint.',
    steps: [
      'O Product Owner apresenta os itens prioritários do Product Backlog.',
      'A equipe discute os requisitos e esclarece dúvidas sobre as funcionalidades do aplicativo.',
      'A equipe seleciona o que será feito, criando o Sprint Backlog.',
      'A equipe define como implementará as funcionalidades selecionadas.'
    ]
  },
  {
    id: 'slide_cerimonia_daily',
    title: 'Daily: Sincronia e Progresso Diário',
    type: 'content',
    image: '/search_images/j608opllarEN.jpg',
    description: 'A Daily é uma reunião curta (15 minutos) onde a equipe sincroniza o trabalho. Esta cerimônia ajuda a manter todos alinhados sobre o progresso do desenvolvimento do aplicativo escolar.',
    questions: [
      'O que fiz ontem para ajudar a equipe a atingir a meta da Sprint?',
      'O que farei hoje para ajudar a equipe a atingir a meta da Sprint?',
      'Há algum impedimento que não me permite ou à equipe atingir a meta da Sprint?'
    ],
    benefits: [
      'Promove comunicação diária e transparência',
      'Identifica impedimentos rapidamente'
    ]
  },
  {
    id: 'slide_cerimonia_review',
    title: 'Review: Apresentando o Valor Entregue',
    type: 'content',
    image: '/search_images/ytlyJnbIZ1IQ.png',
    description: 'No final da Sprint, a equipe apresenta o incremento desenvolvido para os stakeholders. O objetivo é coletar feedback e garantir que o aplicativo escolar está alinhado com as expectativas.',
    process: [
      {
        title: 'Demonstração',
        description: 'A equipe demonstra as novas funcionalidades do aplicativo escolar desenvolvidas durante a Sprint.'
      },
      {
        title: 'Feedback',
        description: 'Os stakeholders fornecem feedback sobre o incremento apresentado.'
      },
      {
        title: 'Adaptação',
        description: 'O Product Backlog é ajustado com base no feedback recebido.'
      }
    ]
  },
  {
    id: 'slide_cerimonia_retrospective',
    title: 'Retrospective: Melhoria Contínua em Ação',
    type: 'content',
    image: '/search_images/ytlyJnbIZ1IQ.png',
    description: 'A Retrospectiva é um momento para a equipe refletir sobre o que funcionou bem, o que pode ser melhorado e como aplicar essas melhorias na próxima Sprint do desenvolvimento do aplicativo escolar.',
    questions: [
      {
        type: 'positive',
        title: 'O que funcionou bem?',
        description: 'Identificar práticas e processos que devem ser mantidos.'
      },
      {
        type: 'negative',
        title: 'O que não funcionou bem?',
        description: 'Reconhecer problemas e desafios enfrentados.'
      },
      {
        type: 'action',
        title: 'O que podemos melhorar na próxima Sprint?',
        description: 'Definir ações concretas para implementar melhorias no processo de desenvolvimento.'
      }
    ],
    benefits: [
      'Promove melhoria contínua do processo',
      'Fortalece a colaboração da equipe'
    ]
  },
  {
    id: 'slide_artefatos',
    title: 'Os Artefatos do Scrum: Transparência e Foco',
    type: 'content',
    image: '/search_images/WLeMkoDXGkwO.jpeg',
    description: 'Os artefatos do Scrum são elementos que proporcionam transparência e oportunidades para inspeção e adaptação. Para o desenvolvimento do aplicativo escolar, três artefatos são essenciais:',
    artifacts: [
      {
        name: 'Product Backlog',
        description: 'Lista priorizada de tudo o que precisa ser feito no produto.',
        icon: 'list'
      },
      {
        name: 'Sprint Backlog',
        description: 'Lista de itens do Product Backlog selecionados para a Sprint atual.',
        icon: 'tasks'
      },
      {
        name: 'Incremento',
        description: 'Resultado concreto de uma Sprint, funcional e potencialmente entregável.',
        icon: 'cubes'
      }
    ]
  },
  {
    id: 'slide_artefato_product_backlog',
    title: 'Product Backlog: A Visão do Produto',
    type: 'content',
    image: '/search_images/WLeMkoDXGkwO.jpeg',
    description: 'O Product Backlog é uma lista priorizada de tudo o que precisa ser feito no produto. Para o aplicativo de gerenciamento de tarefas escolares, o Product Owner é responsável por mantê-lo atualizado e garantir que os itens mais importantes estejam no topo.',
    features: [
      {
        title: 'Priorização',
        description: 'Os itens são ordenados por valor, risco, prioridade e necessidade.'
      },
      {
        title: 'Dinâmico',
        description: 'Evolui constantemente à medida que o produto e o ambiente mudam.'
      }
    ],
    example: [
      'Sistema de login para alunos e professores',
      'Cadastro de tarefas com datas de entrega',
      'Notificações de prazos próximos'
    ]
  },
  {
    id: 'slide_artefato_sprint_backlog',
    title: 'Sprint Backlog: O Compromisso da Sprint',
    type: 'content',
    image: '/search_images/WLeMkoDXGkwO.jpeg',
    description: 'O Sprint Backlog é a lista de itens do Product Backlog que a equipe se comprometeu a entregar na Sprint atual. Ele é criado durante o Planning e ajustado conforme necessário durante o desenvolvimento do aplicativo escolar.',
    features: [
      {
        title: 'Compromisso da Equipe',
        description: 'Representa o trabalho que a equipe se comprometeu a realizar durante a Sprint.'
      },
      {
        title: 'Detalhamento em Tarefas',
        description: 'Os itens são decompostos em tarefas menores para facilitar o desenvolvimento.'
      }
    ],
    board: {
      todo: ['Criar tela de login', 'Configurar banco de dados'],
      inProgress: ['Desenvolver API de autenticação'],
      done: ['Definir layout da interface']
    }
  },
  {
    id: 'slide_artefato_incremento',
    title: 'Incremento: O Resultado Tangível',
    type: 'content',
    image: '/search_images/WLeMkoDXGkwO.jpeg',
    description: 'O Incremento é o resultado concreto de uma Sprint. É a soma de todos os itens do Product Backlog completados durante a Sprint e o valor de todos os incrementos anteriores. Representa o progresso em direção ao objetivo do produto.',
    characteristics: [
      {
        title: 'Funcional',
        description: 'Deve estar em condição utilizável, independentemente de o Product Owner decidir liberá-lo ou não.'
      },
      {
        title: 'Testado',
        description: 'Deve atender à Definição de Pronto estabelecida pela equipe.'
      },
      {
        title: 'Potencialmente Entregável',
        description: 'Deve estar pronto para ser entregue aos usuários finais.'
      }
    ],
    example: 'Ao final da primeira Sprint, o incremento pode ser um protótipo funcional da tela de login e cadastro de usuários, testado e pronto para ser utilizado, mesmo que ainda não contenha todas as funcionalidades do aplicativo.'
  }
];

