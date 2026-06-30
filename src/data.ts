import { Organelle, QuizQuestion } from './types';

export const ORGANELLES: Organelle[] = [
  {
    id: 'nucleus',
    name: 'Núcleo Celular',
    category: 'eukaryote',
    foundIn: { animal: true, plant: true, bacterium: false },
    simpleDescription: 'O "cérebro da célula". Ele guarda todas as instruções (DNA) e diz ao resto da célula o que fazer.',
    advancedDescription: 'Organela envolvida por dupla membrana (carioteca) que contém o material genético (DNA). Controla a expressão gênica e as atividades celulares.',
    analogy: 'O Cérebro / A Torre de Controle / Prefeitura',
    color: '#3b82f6', // blue
    cx: 250,
    cy: 220,
    r: 50,
    coords: {
      animal: { cx: 250, cy: 220, r: 60 },
      plant: { cx: 140, cy: 140, r: 45 }
    }
  },
  {
    id: 'nucleolus',
    name: 'Nucléolo',
    category: 'eukaryote',
    foundIn: { animal: true, plant: true, bacterium: false },
    simpleDescription: 'Uma região escura dentro do núcleo que funciona como uma fábrica para criar os construtores de ribossomos.',
    advancedDescription: 'Uma estrutura subnuclear densa, não membranosa, responsável pela síntese do RNA ribossômico (rRNA) e montagem das subunidades dos ribossomos.',
    analogy: 'A impressora de projetos / Fornecedor da fábrica',
    color: '#8b5cf6', // purple
    cx: 250,
    cy: 205,
    r: 20,
    coords: {
      animal: { cx: 250, cy: 205, r: 18 },
      plant: { cx: 145, cy: 135, r: 16 }
    }
  },
  {
    id: 'mitochondrion',
    name: 'Mitocôndrias',
    category: 'eukaryote',
    foundIn: { animal: true, plant: true, bacterium: false },
    simpleDescription: 'A "usina de energia" da célula. Ela pega os nutrientes dos alimentos e os transforma em energia para a célula funcionar!',
    advancedDescription: 'Organelas de membrana dupla onde ocorre a respiração celular aeróbica, gerando trifosfato de adenosina (ATP) como energia química.',
    analogy: 'A Usina de Energia / Estação de Bateria',
    color: '#ef4444', // red
    cx: 140,
    cy: 310,
    r: 28,
    coords: {
      animal: { cx: 140, cy: 310, r: 28 },
      plant: { cx: 140, cy: 330, r: 24 }
    }
  },
  {
    id: 'chloroplast',
    name: 'Cloroplasto',
    category: 'eukaryote',
    foundIn: { animal: false, plant: true, bacterium: false },
    simpleDescription: 'Os "painéis solares". Eles absorvem a luz do sol e a transformam em energia de alimento (fotossíntese). Apenas em plantas!',
    advancedDescription: 'Organelas que contêm clorofila, onde o processo de fotossíntese converte energia luminosa, água e gás carbônico em energia química (glicose).',
    analogy: 'Painéis Solares / Chef na Cozinha',
    color: '#10b981', // green
    cx: 340,
    cy: 160,
    r: 32,
    coords: {
      plant: { cx: 340, cy: 120, r: 26 }
    }
  },
  {
    id: 'vacuole',
    name: 'Grande Vacúolo Central',
    category: 'eukaryote',
    foundIn: { animal: false, plant: true, bacterium: false },
    simpleDescription: 'Um "balão de água" gigante que armazena água, mantendo a planta rígida e em pé. Apenas em plantas!',
    advancedDescription: 'Uma grande organela de armazenamento delimitada por membrana (tonoplasto) que mantém a pressão de turgor contra a parede celular vegetal.',
    analogy: 'Grande Caixa d\'Água / Balão de Hidrante',
    color: '#06b6d4', // cyan
    cx: 240,
    cy: 280,
    r: 65,
    coords: {
      plant: { cx: 250, cy: 260, r: 55 }
    }
  },
  {
    id: 'cell_membrane',
    name: 'Membrana Plasmática',
    category: 'both',
    foundIn: { animal: true, plant: true, bacterium: true },
    simpleDescription: 'Uma película fina e flexível que protege a célula, deixando entrar água/comida boa e mantendo as coisas ruins do lado de fora.',
    advancedDescription: 'Uma bicamada fosfolipídica semipermeável com proteínas integradas que mantém a homeostase celular regulando seletivamente a entrada e saída de moléculas.',
    analogy: 'O Segurança / Os Portões da Cidade',
    color: '#eab308', // yellow
    cx: 100,
    cy: 180,
    r: 15,
    coords: {
      animal: { cx: 400, cy: 90, r: 15 },
      plant: { cx: 415, cy: 300, r: 15 },
      bacterium: { cx: 300, cy: 128, r: 15 }
    }
  },
  {
    id: 'cell_wall',
    name: 'Parede Celular',
    category: 'both',
    foundIn: { animal: false, plant: true, bacterium: true },
    simpleDescription: 'Um "escudo" externo resistente. Garante a estrutura da planta/bactéria para que ela continue firme e não desabe.',
    advancedDescription: 'Uma camada externa rígida composta por celulose (em plantas) ou peptideoglicano (em bactérias) que protege a célula e fornece suporte mecânico.',
    analogy: 'Muro Protetor de Tijolos / Armadura Estrutural',
    color: '#15803d', // dark green
    cx: 60,
    cy: 150,
    r: 15,
    coords: {
      plant: { cx: 250, cy: 40, r: 15 },
      bacterium: { cx: 220, cy: 300, r: 15 }
    }
  },
  {
    id: 'cytoplasm',
    name: 'Citoplasma / Citosol',
    category: 'both',
    foundIn: { animal: true, plant: true, bacterium: true },
    simpleDescription: 'A gelatina transparente que preenche a célula para que todas as peças possam flutuar e interagir com segurança.',
    advancedDescription: 'O fluido metabólico gelatinoso celular composto por água, sais minerais e proteínas solúveis. É o local onde as organelas ficam suspensas.',
    analogy: 'O Parque de Gelatina / Ar Líquido dentro da Cúpula',
    color: '#f97316', // orange
    cx: 350,
    cy: 330,
    r: 20,
    coords: {
      animal: { cx: 340, cy: 360, r: 24 },
      plant: { cx: 310, cy: 380, r: 24 },
      bacterium: { cx: 310, cy: 260, r: 22 }
    }
  },
  {
    id: 'ribosome',
    name: 'Ribossomos',
    category: 'both',
    foundIn: { animal: true, plant: true, bacterium: true },
    simpleDescription: 'Milhões de pequenos operários que constroem proteínas — que são como blocos de construção para o crescimento e força do nosso corpo.',
    advancedDescription: 'Complexos macromoleculares de RNA ribossômico e proteínas responsáveis pela tradução do mRNA para a síntese e montagem de polipeptídeos (proteínas).',
    analogy: 'As Impressoras 3D / Pequenos Operários de Construção',
    color: '#ec4899', // pink
    cx: 180,
    cy: 140,
    r: 12,
    coords: {
      animal: { cx: 180, cy: 140, r: 12 },
      plant: { cx: 210, cy: 110, r: 12 },
      bacterium: { cx: 150, cy: 150, r: 12 }
    }
  },
  {
    id: 'golgi',
    name: 'Complexo de Golgi',
    category: 'eukaryote',
    foundIn: { animal: true, plant: true, bacterium: false },
    simpleDescription: 'Os "Correios" da célula. Ele arruma, empacota e envia as correspondências celulares (proteínas) para onde pertencem.',
    advancedDescription: 'Conjunto de sáculos ou cisternas membranosas achatadas que recebe, modifica quimicamente, empacota e envia proteínas e lipídeos provenientes do RE.',
    analogy: 'A Agência de Correios da Célula / Centro de Distribuição',
    color: '#d946ef', // fuchsia
    cx: 370,
    cy: 280,
    r: 24,
    coords: {
      animal: { cx: 370, cy: 280, r: 24 },
      plant: { cx: 345, cy: 265, r: 20 }
    }
  },
  {
    id: 'er',
    name: 'Retículo Endoplasmático (RE)',
    category: 'eukaryote',
    foundIn: { animal: true, plant: true, bacterium: false },
    simpleDescription: 'O sistema de rodovias internas. Ele transporta proteínas e outros materiais por esteiras e canais convenientes.',
    advancedDescription: 'Rede tridimensional de túbulos e cisternas membranosas. O RE Rugoso (com ribossomos) sintetiza proteínas; o RE Liso sintetiza lipídeos e detoxifica.',
    analogy: 'As Linhas de Montagem & Autoestradas',
    color: '#14b8a6', // teal
    cx: 310,
    cy: 230,
    r: 24,
    coords: {
      animal: { cx: 210, cy: 280, r: 24 },
      plant: { cx: 110, cy: 195, r: 22 }
    }
  },
  {
    id: 'lysosome',
    name: 'Lisossomo',
    category: 'eukaryote',
    foundIn: { animal: true, plant: false, bacterium: false },
    simpleDescription: 'A "lixeira de reciclagem" e caminhão de lixo. Ele digere resíduos, desfaz partes velhas e mantém a célula limpa.',
    advancedDescription: 'Vesículas membranosas esféricas contendo enzimas hidrolíticas (ácidas) responsáveis pela digestão intracelular e reciclagem de componentes celulares velhos.',
    analogy: 'Os Caminhões de Reciclagem / Equipe de Limpeza',
    color: '#f43f5e', // rose
    cx: 170,
    cy: 220,
    r: 18,
    coords: {
      animal: { cx: 170, cy: 220, r: 18 }
    }
  },
  {
    id: 'nucleoid',
    name: 'DNA / Nucleoide (Material Genético)',
    category: 'prokaryote',
    foundIn: { animal: false, plant: false, bacterium: true },
    simpleDescription: 'Um emaranhado de instruções flutuando livremente no centro. Como a bactéria não tem um núcleo fechado, o DNA fica solto no citoplasma!',
    advancedDescription: 'A região de formato irregular no citoplasma celular procarionte onde o cromossomo circular (DNA de fita dupla) se localiza, sem ser delimitado por envelope nuclear.',
    analogy: 'Manual de Instruções Solto no Chão',
    color: '#8b5cf6', // violet
    cx: 240,
    cy: 240,
    r: 55,
    coords: {
      bacterium: { cx: 240, cy: 210, r: 45 }
    }
  },
  {
    id: 'flagellum',
    name: 'Flagelo',
    category: 'prokaryote',
    foundIn: { animal: false, plant: false, bacterium: true },
    simpleDescription: 'Uma cauda longa em forma de chicote que gira como o motor de um barco para empurrar a bactéria para frente!',
    advancedDescription: 'Apêndice locomotor longo e filiforme composto pela proteína flagelina que gira acoplado a um motor basal para permitir a natação rápida da célula.',
    analogy: 'Hélice Motorizada de Propulsão',
    color: '#a855f7', // light purple
    cx: 440,
    cy: 250,
    r: 20,
    coords: {
      bacterium: { cx: 450, cy: 260, r: 15 }
    }
  },
  {
    id: 'pili',
    name: 'Pili (Fímbrias)',
    category: 'prokaryote',
    foundIn: { animal: false, plant: false, bacterium: true },
    simpleDescription: 'Pequenos pelos tipo "Velcro" que ajudam a bactéria a grudar com perfeição nas superfícies.',
    advancedDescription: 'Apêndices filamentosos compostos pela proteína pilina que servem para a fixação e aderência em superfícies colonizadas ou outras células (conjugação).',
    analogy: 'Pelos de Velcro para Fixação',
    color: '#84cc16', // lime
    cx: 60,
    cy: 210,
    r: 15,
    coords: {
      bacterium: { cx: 60, cy: 210, r: 15 }
    }
  },
  {
    id: 'capsule',
    name: 'Cápsula',
    category: 'prokaryote',
    foundIn: { animal: false, plant: false, bacterium: true },
    simpleDescription: 'Uma capa externa viscosa que protege a bactéria contra desidratação e contra os ataques do sistema de defesa.',
    advancedDescription: 'Camada de revestimento externo gelatinosa de polissacarídeos que impede a desidratação e protege a célula bacteriana contra a fagocitose de células imunes.',
    analogy: 'Capa Protetora Viscosa / Escudo Blindado',
    color: '#4d7c0f', // dark lime/olive
    cx: 150,
    cy: 110,
    r: 15,
    coords: {
      bacterium: { cx: 150, cy: 110, r: 15 }
    }
  },
  {
    id: 'centriole',
    name: 'Centríolos',
    category: 'eukaryote',
    foundIn: { animal: true, plant: false, bacterium: false },
    simpleDescription: 'Os organizadores de tubos celulares. Eles ajudam a célula a se organizar durante a divisão para dar origem a novas células e formam a base de cílios e flagelos.',
    advancedDescription: 'Estruturas cilíndricas formadas por tripletos de microtúbulos que organizam o fuso mitótico essencial para a divisão celular, além de formar corpos basais de cílios e flagelos.',
    analogy: 'Os Organizadores de Andaimes / Engenheiros de Divisão Celular',
    color: '#ca8a04', // gold / amber
    cx: 290,
    cy: 110,
    r: 18,
    coords: {
      animal: { cx: 290, cy: 110, r: 18 }
    }
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    cellType: 'animal',
    organelleId: 'nucleus',
    questionText: 'Qual organela atua como o "cérebro da célula", guardando instruções e guiando suas atividades?',
    options: ['Lisossomo', 'Núcleo Celular', 'Mitocôndrias', 'Membrana Plasmática'],
    correctAnswer: 'Núcleo Celular',
    explanation: 'O núcleo contém os cromossomos (DNA) e atua como o centro de comando mestre para o funcionamento das células eucariontes!'
  },
  {
    id: 'q2',
    cellType: 'plant',
    organelleId: 'chloroplast',
    questionText: 'Qual organela capta a luz solar para sintetizar nutrientes/glicose para as plantas?',
    options: ['Cloroplasto', 'Grande Vacúolo Central', 'Complexo de Golgi', 'Parede Celular'],
    correctAnswer: 'Cloroplasto',
    explanation: 'Os cloroplastos contêm clorofila, que absorve energia luminosa e realiza a fotossíntese para que a planta produza seu próprio açúcar!'
  },
  {
    id: 'q3',
    cellType: 'bacterium',
    organelleId: 'nucleoid',
    questionText: 'Como o DNA está organizado nas células procariontes (como bactérias) em comparação com as eucariontes?',
    options: [
      'Está organizado perfeitamente dentro de um núcleo envolvido de dupla membrana',
      'As bactérias não têm nenhuma instrução de DNA em suas células',
      'O DNA circular fica flutuando livremente em uma área central chamada de Nucleoide',
      'O DNA é armazenado de forma compacta unicamente dentro de mitocôndrias'
    ],
    correctAnswer: 'O DNA circular fica flutuando livremente em uma área central chamada de Nucleoide',
    explanation: 'Os procariontes não possuem carioteca (envelope nuclear), por isso seu material genético fica diretamente disperso na região do nucleoide!'
  },
  {
    id: 'q4',
    cellType: 'plant',
    organelleId: 'vacuole',
    questionText: 'Qual estrutura atua como um grande balão d\'água para manter as células das plantas bem cheias, rígidas e em pé?',
    options: ['Cloroplasto', 'Grande Vacúolo Central', 'Citoplasma', 'Nucléolo'],
    correctAnswer: 'Grande Vacúolo Central',
    explanation: 'O Grande Vacúolo Central armazena água. Quando cheio, exerce pressão osmótica interna (turgor) que ajuda a manter a planta ereta e firme!'
  },
  {
    id: 'q5',
    cellType: 'animal',
    organelleId: 'mitochondrion',
    questionText: 'Dentro de uma célula eucarionte, qual é a principal fábrica responsável pela geração de energia química (ATP)?',
    options: ['Mitocôndrias', 'Ribossomos', 'Complexo de Golgi', 'RE Rugoso'],
    correctAnswer: 'Mitocôndrias',
    explanation: 'As mitocôndrias realizam a respiração celular aeróbica, liberando energia armazenada na glicose para recarregar o ATP.'
  },
  {
    id: 'q6',
    cellType: 'bacterium',
    organelleId: 'cell_wall',
    questionText: 'Qual das seguintes estruturas é compartilhada por células vegetais e bactérias, mas falta completamente nas células animais?',
    options: ['Um núcleo celular contendo DNA', 'Mitocôndrias para respiração', 'Uma parede celular rígida de suporte', 'Grande Vacúolo Central'],
    correctAnswer: 'Uma parede celular rígida de suporte',
    explanation: 'Plantas (parede de celulose) e bactérias (parede de peptideoglicano) têm essa barreira rígida externa, enquanto as células animais têm apenas uma delicada membrana plasmática.'
  }
];

export const FACTS_SHUFFLE = [
  {
    title: "Significado dos Prefixos",
    text: "'Eu-' significa VERDADEIRO, e '-karyon' significa SEMENTE/NÚCLEO (referindo-se ao núcleo). 'Pro-' significa ANTES. Portanto, Eucarionte significa que possui um núcleo verdadeiro, e Procarionte significa antes de um núcleo!",
    icon: "🔬"
  },
  {
    title: "Tamanho Bacteriano",
    text: "As bactérias são minúsculas! A maioria mede entre 1 e 10 micrometros micróscópicos, enquanto as células eucariontes são de 10 a 100 vezes maiores e com divisões mais detalhadas.",
    icon: "🦠"
  },
  {
    title: "Membranas Duplas",
    text: "Tanto as mitocôndrias quanto os cloroplastos possuem seu próprio DNA individual e membranas lipídicas duplas! Cientistas acreditam que já foram bactérias pré-históricas livres que se fundiram com uma célula maior por simbiose.",
    icon: "⚡"
  },
  {
    title: "Dica de Biologia",
    text: "Toda forma de vida é feita de células! Você possui cerca de 37 trilhões de células trabalhando de forma coordenada e harmoniosa para manter todo o seu corpo funcionando.",
    icon: "🧠"
  }
];
