/* MOVA Flagship Store — Catálogo Completo (16 Produtos: 8 Esportes + 8 Infantil) */

export const FREE_SHIPPING_THRESHOLD = 250;
export const PIX_DISCOUNT_RATE = 0.05;
export const VALID_COUPONS = {
  MOVA10: { rate: 0.1, label: '10% off na primeira compra' },
  BEMVINDO: { rate: 0.1, label: '10% off de boas-vindas' }
};

export const CATEGORIES = [
  { id: 'Corrida', group: 'Esportes', label: 'Corrida', subtitle: 'Leveza e ritmo' },
  { id: 'Treino', group: 'Esportes', label: 'Treino & Mobilidade', subtitle: 'Força em casa' },
  { id: 'Quadra', group: 'Esportes', label: 'Quadra & Campo', subtitle: 'Futebol e basquete' },
  { id: 'Brincar', group: 'Infantil', label: 'Brincar Criativo', subtitle: 'Madeira e linho' },
  { id: 'Mobilidade', group: 'Infantil', label: 'Rodas & Parque', subtitle: 'Equilíbrio livre' },
  { id: 'Passeio', group: 'Infantil', label: 'Passeio & Escola', subtitle: 'Dia a dia' }
];

export const LOOKS = [
  {
    id: 'look-pista',
    kicker: 'Look 01 · Performance Matinal',
    title: 'Ritmo leve antes das sete.',
    subtitle: 'Combinação de rodagem diária pensada para transitar da pista ao café sem trocar de equipamento.',
    img: 'assets/esporte.webp',
    alt: 'Atleta correndo em pista de atletismo ao amanhecer',
    hotspots: [
      { productId: 1, x: 70, y: 84, label: 'Tênis Pista 01' },
      { productId: 11, x: 64, y: 12, label: 'Boné Aero Run' },
      { productId: 9, x: 35, y: 58, label: 'Garrafa Térmica 750ml' }
    ]
  },
  {
    id: 'look-casa',
    kicker: 'Look 02 · Tarde de Descoberta',
    title: 'Construir no tapete da sala.',
    subtitle: 'Materiais naturais, sem telas e sem plástico ruidoso — feitos para atravessar gerações.',
    img: 'assets/brincar.webp',
    alt: 'Duas crianças construindo com blocos de madeira no tapete',
    hotspots: [
      { productId: 2, x: 47, y: 66, label: 'Blocos em Madeira' },
      { productId: 15, x: 26, y: 76, label: 'Arcos Montessori' },
      { productId: 8, x: 78, y: 42, label: 'Raposa Bouclé' }
    ]
  }
];

export const CATALOG = [
  /* ======================= ESPORTES (8) ======================= */
  {
    id: 1,
    sku: 'MV-ESP-001',
    name: 'Tênis de Corrida Pista 01',
    group: 'Esportes',
    category: 'Corrida',
    type: 'Corrida',
    price: 249.9,
    oldPrice: 289.9,
    badge: 'Mais vendido',
    rating: 4.9,
    reviewsCount: 128,
    img: 'assets/tenis.webp',
    spec: 'Drop 8 mm · 238 g · Malha respirável',
    colors: [
      { name: 'Grafite / Terracota', hex: '#282c2a' },
      { name: 'Areia / Pinho', hex: '#cfc5b4' }
    ],
    variantLabel: 'Numeração',
    variants: ['37', '38', '39', '40', '41', '42', '43'],
    defaultVariant: '40',
    stockNote: 'Em estoque · Envio em 24h',
    desc: 'Construído para transitar do treino matinal ao ritmo da cidade. Cabedal em trama engineered mesh com entressola de retorno responsivo e solado de tração mista para asfalto seco ou molhado.',
    highlights: [
      'Drop de 8 mm equilibrado para rodagens de 5 km a 21 km',
      'Cabedal ventilado sem costuras internas que evita atrito',
      'Palmilha anatômica removível em EVA de dupla densidade'
    ],
    specsTable: [
      ['Peso médio', '238 g (tam. 40)'],
      ['Pisada', 'Neutra'],
      ['Terreno', 'Asfalto, pista e esteira'],
      ['Garantia', '90 dias contra defeitos']
    ],
    reviews: [
      { author: 'Lucas M.', rating: 5, date: 'Há 4 dias', text: 'Rodei 12 km já no segundo uso sem nenhum desconforto. O encaixe no calcanhar é muito firme.' },
      { author: 'Camila R.', rating: 5, date: 'Há 2 semanas', text: 'Leve de verdade e o acabamento pessoalmente é ainda mais bonito que nas fotos.' }
    ],
    relatedIds: [9, 11, 12]
  },
  {
    id: 3,
    sku: 'MV-ESP-003',
    name: 'Bola de Futebol Campo Clássica',
    group: 'Esportes',
    category: 'Quadra',
    type: 'Futebol',
    price: 119.9,
    oldPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 64,
    img: 'assets/bola.webp',
    spec: 'Tamanho 5 · Costura selada · PU fosco',
    colors: [
      { name: 'Off-White / Pinho', hex: '#ebe6dc' },
      { name: 'Areia / Grafite', hex: '#c8beae' }
    ],
    variantLabel: 'Tamanho',
    variants: ['Tam. 4 (Juvenil)', 'Tam. 5 (Oficial)'],
    defaultVariant: 'Tam. 5 (Oficial)',
    stockNote: 'Em estoque · Envio em 24h',
    desc: 'Toque macio e trajetória estável em campo natural ou society. 32 painéis em PU fosco de alta resistência com costura selada contra absorção de água.',
    highlights: [
      'Câmara de butil com retenção prolongada de pressão',
      'Revestimento fosco antirreflexo de toque controlado',
      'Acompanha agulha de calibragem em aço inox'
    ],
    specsTable: [
      ['Circunferência', '68–70 cm (Tam. 5)'],
      ['Peso oficial', '420–445 g'],
      ['Superfície', 'Grama natural e sintética'],
      ['Calibragem', '8 a 10 PSI']
    ],
    reviews: [
      { author: 'Rafael T.', rating: 5, date: 'Há 1 semana', text: 'Bola macia no domínio e não encharca no campo molhado. Excelente custo-benefício.' }
    ],
    relatedIds: [7, 9, 1]
  },
  {
    id: 5,
    sku: 'MV-ESP-005',
    name: 'Par de Halteres Hexagonais Pro',
    group: 'Esportes',
    category: 'Treino',
    type: 'Academia',
    price: 159.9,
    oldPrice: 189.9,
    badge: '-16%',
    rating: 4.9,
    reviewsCount: 91,
    img: 'assets/halteres.webp',
    spec: 'Borracha virgem · Antirrolamento',
    colors: [
      { name: 'Preto Fosco', hex: '#232625' }
    ],
    variantLabel: 'Peso (par)',
    variants: ['2 × 3 kg', '2 × 5 kg', '2 × 8 kg', '2 × 10 kg'],
    defaultVariant: '2 × 5 kg',
    stockNote: 'Últimas unidades no 2 × 5 kg',
    desc: 'Estabilidade silenciosa para treinos de força em casa. Cabeças hexagonais revestidas em borracha de baixa vibração que protegem pisos de madeira e impedem rolamento.',
    highlights: [
      'Núcleo maciço de ferro fundido calibrado',
      'Empunhadura ergonômica com recartilhado suave',
      'Zero odor forte de borracha reciclada'
    ],
    specsTable: [
      ['Material', 'Ferro fundido + borracha virgem'],
      ['Formato', 'Hexagonal antirrolamento'],
      ['Conteúdo', '1 par (2 unidades)'],
      ['Indicação', 'Força, funcional e LPO leve']
    ],
    reviews: [
      { author: 'Marina S.', rating: 5, date: 'Há 5 dias', text: 'A pegada não machuca a mão e posso apoiar no piso vinílico sem medo de riscar.' }
    ],
    relatedIds: [10, 12, 9]
  },
  {
    id: 7,
    sku: 'MV-ESP-007',
    name: 'Bola de Basquete Quadra Grip',
    group: 'Esportes',
    category: 'Quadra',
    type: 'Basquete',
    price: 109.9,
    oldPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 53,
    img: 'assets/basquete.webp',
    spec: 'Tamanho 7 · Aderência indoor/outdoor',
    colors: [
      { name: 'Terracota Clássica', hex: '#c45a34' }
    ],
    variantLabel: 'Tamanho',
    variants: ['Tam. 6 (Feminino/Juv)', 'Tam. 7 (Oficial)'],
    defaultVariant: 'Tam. 7 (Oficial)',
    stockNote: 'Em estoque · Envio em 24h',
    desc: 'Superfície granulada de alta aderência com canais profundos para controle de drible e arremesso tanto em quadras externas de cimento quanto em madeira.',
    highlights: [
      'Borracha composta de alta resistência à abrasão',
      'Canais largos que facilitam o alinhamento dos dedos',
      'Quique consistente mesmo em quadra aberta'
    ],
    specsTable: [
      ['Tamanho', '7 (75 cm) / 6 (72 cm)'],
      ['Uso', 'Indoor e Outdoor'],
      ['Material', 'Borracha composta grip'],
      ['Calibragem', '7 a 9 PSI']
    ],
    reviews: [
      { author: 'Diego F.', rating: 5, date: 'Há 9 dias', text: 'Aguenta bem o asfalto da praça sem perder o grip.' }
    ],
    relatedIds: [3, 9, 1]
  },
  {
    id: 9,
    sku: 'MV-ESP-009',
    name: 'Garrafa Térmica Inox 750 ml',
    group: 'Esportes',
    category: 'Corrida',
    type: 'Hidratação',
    price: 139.9,
    oldPrice: null,
    badge: 'Lançamento',
    rating: 5.0,
    reviewsCount: 37,
    img: 'assets/garrafa.webp',
    spec: 'Aço 18/8 · 24h gelada · Livre de BPA',
    colors: [
      { name: 'Pinho Fosco', hex: '#1f3a2b' },
      { name: 'Areia Mineral', hex: '#d8cfc0' },
      { name: 'Terracota', hex: '#c45a34' }
    ],
    variantLabel: 'Volume',
    variants: ['500 ml', '750 ml', '1 L'],
    defaultVariant: '750 ml',
    stockNote: 'Em estoque · Envio em 24h',
    desc: 'Isolamento a vácuo em parede dupla que mantém água gelada por até 24 horas sem condensar por fora. Pintura eletrostática texturizada que não escorrega com suor.',
    highlights: [
      'Aço inoxidável 18/8 que não retém cheiro nem sabor',
      'Tampa rosqueável vedação 100% antivazamento com alça',
      'Encaixe compatível com suportes de bike e mochilas'
    ],
    specsTable: [
      ['Isolamento', '24h frio / 12h quente'],
      ['Material', 'Aço inox 304 (18/8)'],
      ['Peso vazio', '310 g (750 ml)'],
      ['Livre de BPA', 'Sim']
    ],
    reviews: [
      { author: 'Fernanda L.', rating: 5, date: 'Há 3 dias', text: 'Deixei no carro no sol e a água continuou gelada depois do treino.' }
    ],
    relatedIds: [1, 11, 10]
  },
  {
    id: 10,
    sku: 'MV-ESP-010',
    name: 'Tapete de Yoga & Mobilidade Cortiça',
    group: 'Esportes',
    category: 'Treino',
    type: 'Mobilidade',
    price: 219.9,
    oldPrice: 249.9,
    badge: 'Lançamento',
    rating: 4.9,
    reviewsCount: 44,
    img: 'assets/tapete.webp',
    spec: 'Cortiça natural 5 mm · Base antiderrapante',
    colors: [
      { name: 'Cortiça / Grafite', hex: '#b5926b' }
    ],
    variantLabel: 'Espessura',
    variants: ['4 mm (Viagem)', '5 mm (Estúdio)'],
    defaultVariant: '5 mm (Estúdio)',
    stockNote: 'Em estoque · Envio em 24h',
    desc: 'Superfície em cortiça portuguesa naturalmente antimicrobiana cujo grip melhora com a umidade do treino. Base em borracha natural que adere totalmente ao solo.',
    highlights: [
      'Aderência superior em yoga, alongamento e core',
      'Naturalmente resistente a odores e fácil de limpar',
      'Acompanha alça de transporte em algodão cru'
    ],
    specsTable: [
      ['Dimensões', '183 × 66 cm'],
      ['Espessura', '5 mm'],
      ['Materiais', 'Cortiça natural + borracha'],
      ['Peso', '2,1 kg']
    ],
    reviews: [
      { author: 'Beatriz A.', rating: 5, date: 'Há 6 dias', text: 'Não escorrega nada nas mãos suadas e o toque da cortiça é muito agradável.' }
    ],
    relatedIds: [5, 12, 9]
  },
  {
    id: 11,
    sku: 'MV-ESP-011',
    name: 'Boné Running Aero Ultraleve',
    group: 'Esportes',
    category: 'Corrida',
    type: 'Corrida',
    price: 89.9,
    oldPrice: null,
    badge: null,
    rating: 4.8,
    reviewsCount: 29,
    img: 'assets/bone.webp',
    spec: '48 g · Nylon ripstop · Painéis a laser',
    colors: [
      { name: 'Aveia / Terracota', hex: '#d8cfc0' },
      { name: 'Pinho', hex: '#1f3a2b' }
    ],
    variantLabel: 'Ajuste',
    variants: ['Único (54–61 cm)'],
    defaultVariant: 'Único (54–61 cm)',
    stockNote: 'Em estoque · Envio em 24h',
    desc: 'Quase imperceptível na cabeça. Tecido técnico de secagem imediata com microperfurações laterais a laser e aba flexível dobrável para guardar no bolso.',
    highlights: [
      'Faixa interna absorvente de suor de secagem rápida',
      'Proteção solar FPU 50+ para treinos abertos',
      'Aba maleável lavável à mão'
    ],
    specsTable: [
      ['Peso', '48 g'],
      ['Tecido', 'Nylon ripstop reciclado'],
      ['Proteção UV', 'FPU 50+'],
      ['Fecho', 'Fivela elástica de perfil baixo']
    ],
    reviews: [
      { author: 'Thiago N.', rating: 5, date: 'Há 1 semana', text: 'Não esquenta a cabeça em corrida de meio-dia e seca em minutos.' }
    ],
    relatedIds: [1, 9, 12]
  },
  {
    id: 12,
    sku: 'MV-ESP-012',
    name: 'Corda de Pular Speed Alumínio',
    group: 'Esportes',
    category: 'Treino',
    type: 'Cardio',
    price: 94.9,
    oldPrice: null,
    badge: null,
    rating: 4.9,
    reviewsCount: 51,
    img: 'assets/corda.webp',
    spec: 'Rolamento duplo · Cabo de aço 3 m',
    colors: [
      { name: 'Grafite Anodizado', hex: '#2f3331' }
    ],
    variantLabel: 'Cabo',
    variants: ['2,5 mm (Speed)', '4 mm (Iniciante)'],
    defaultVariant: '2,5 mm (Speed)',
    stockNote: 'Em estoque · Envio em 24h',
    desc: 'Giro rápido e contínuo com rolamento blindado de alta precisão nos punhos em alumínio anodizado. Ajuste de altura sem ferramenta em segundos.',
    highlights: [
      'Rolamento 360° ideal para double-unders e HIIT',
      'Cabo de aço revestido em PVC resistente',
      'Acompanha bolsa compacta em tecido'
    ],
    specsTable: [
      ['Comprimento', '3,0 m ajustável'],
      ['Punhos', 'Alumínio anodizado recartilhado'],
      ['Peso total', '165 g'],
      ['Indicação', 'Cardio, boxe e cross training']
    ],
    reviews: [
      { author: 'Pedro H.', rating: 5, date: 'Há 11 dias', text: 'Giro super limpo e fácil de ajustar para minha altura.' }
    ],
    relatedIds: [5, 10, 1]
  },

  /* ======================= INFANTIL (8) ======================= */
  {
    id: 2,
    sku: 'MV-INF-002',
    name: 'Blocos de Montar em Madeira',
    group: 'Infantil',
    category: 'Brincar',
    type: 'Brinquedos',
    price: 79.9,
    oldPrice: null,
    badge: 'Mais vendido',
    rating: 5.0,
    reviewsCount: 112,
    img: 'assets/blocos.webp',
    spec: 'Madeira reflorestada · 3+ anos · Atóxico',
    colors: [
      { name: 'Primárias Clássicas', hex: '#d4523b' }
    ],
    variantLabel: 'Conjunto',
    variants: ['36 peças (3+ anos)', '60 peças (3+ anos)'],
    defaultVariant: '36 peças (3+ anos)',
    stockNote: 'Em estoque · Envio em 24h',
    desc: 'Formas geométricas em madeira maciça reflorestada com tintas à base de água. Estimula coordenação motora fina, equilíbrio espacial e construções livres sem regras.',
    highlights: [
      'Cantos arredondados e lixados à mão',
      'Pigmentação atóxica certificada (INMETRO)',
      'Acompanha saco organizador em algodão cru'
    ],
    specsTable: [
      ['Faixa etária', 'A partir de 3 anos'],
      ['Material', 'Madeira Pinus reflorestada'],
      ['Acabamento', 'Tinta atóxica à base de água'],
      ['Certificação', 'Selo segurança infantil']
    ],
    reviews: [
      { author: 'Juliana P.', rating: 5, date: 'Há 3 dias', text: 'Meu filho de 4 anos passa horas construindo cidades. Madeira super bem acabada, zero farpas.' }
    ],
    relatedIds: [15, 6, 8]
  },
  {
    id: 4,
    sku: 'MV-INF-004',
    name: 'Mochila Infantil Lona Arco-Íris',
    group: 'Infantil',
    category: 'Passeio',
    type: 'Acessórios',
    price: 129.9,
    oldPrice: 149.9,
    badge: '-13%',
    rating: 4.9,
    reviewsCount: 84,
    img: 'assets/mochilakids.webp',
    spec: 'Lona de algodão · Alças acolchoadas',
    colors: [
      { name: 'Aveia / Terracota', hex: '#d8c5ae' }
    ],
    variantLabel: 'Tamanho / Idade',
    variants: ['P · 8L (2–5 anos)', 'M · 12L (5–9 anos)'],
    defaultVariant: 'P · 8L (2–5 anos)',
    stockNote: 'Em estoque · Envio em 24h',
    desc: 'Lona de algodão encorpada com bordado têxtil em relevo e bolso frontal magnético de acesso fácil. Feita para acompanhar escola, parque e viagens de fim de semana.',
    highlights: [
      'Alças acolchoadas com fecho peitoral suave',
      'Forro interno impermeável e bolso lateral para cantil',
      'Ferragens em latão escovado de alta durabilidade'
    ],
    specsTable: [
      ['Capacidade', '8 L (P) ou 12 L (M)'],
      ['Tecido externo', 'Lona 100% algodão 420 g'],
      ['Lavagem', 'Pano úmido ou ciclo delicado'],
      ['Peso vazio', '340 g']
    ],
    reviews: [
      { author: 'Renata C.', rating: 5, date: 'Há 5 dias', text: 'Cabe a lancheira, muda de roupa e o cantil sem ficar pesada nas costas.' }
    ],
    relatedIds: [16, 8, 13]
  },
  {
    id: 6,
    sku: 'MV-INF-006',
    name: 'Boneca de Linho Artesanal',
    group: 'Infantil',
    category: 'Brincar',
    type: 'Brinquedos',
    price: 89.9,
    oldPrice: null,
    badge: null,
    rating: 5.0,
    reviewsCount: 68,
    img: 'assets/boneca.webp',
    spec: 'Linho e algodão natural · 34 cm · 1+ ano',
    colors: [
      { name: 'Vestido Terracota', hex: '#b85a3a' },
      { name: 'Vestido Aveia', hex: '#dfd6c5' }
    ],
    variantLabel: 'Edição',
    variants: ['Terracota (34 cm)', 'Aveia (34 cm)'],
    defaultVariant: 'Terracota (34 cm)',
    stockNote: 'Em estoque · Envio em 24h',
    desc: 'Costurada em tecidos naturais respiráveis, com rosto delicadamente bordado à mão e vestido removível em linho lavado. Uma companhia leve para inventar histórias todos os dias.',
    highlights: [
      'Zero peças plásticas soltas — segura desde 1 ano',
      'Roupinha removível com botões firmemente costurados',
      'Enchimento hipoalergênico lavável'
    ],
    specsTable: [
      ['Altura', '34 cm'],
      ['Tecidos', 'Algodão orgânico e linho'],
      ['Faixa etária', 'A partir de 12 meses'],
      ['Cuidado', 'Lavável em saquinho protetor']
    ],
    reviews: [
      { author: 'Carla V.', rating: 5, date: 'Há 1 semana', text: 'Presente mais bonito que já dei. Acabamento de ateliê e super macia.' }
    ],
    relatedIds: [8, 2, 4]
  },
  {
    id: 8,
    sku: 'MV-INF-008',
    name: 'Raposa de Pelúcia Bouclé',
    group: 'Infantil',
    category: 'Brincar',
    type: 'Brinquedos',
    price: 69.9,
    oldPrice: null,
    badge: null,
    rating: 4.9,
    reviewsCount: 95,
    img: 'assets/pelucia.webp',
    spec: 'Algodão bouclé · 28 cm · Hipoalergênica',
    colors: [
      { name: 'Caramelo / Pinho', hex: '#b67432' }
    ],
    variantLabel: 'Tamanho',
    variants: ['28 cm (Clássica)', '38 cm (Abraço)'],
    defaultVariant: '28 cm (Clássica)',
    stockNote: 'Em estoque · Envio em 24h',
    desc: 'Textura fofa em algodão bouclé e cachecol tricotado removível em verde pinho. Pensada para abraços, viagens de carro e a rotina tranquila antes de dormir.',
    highlights: [
      'Olhos e focinho 100% bordados em linha de algodão',
      'Fibra interna antialérgica ultramacia',
      'Fica sentada sozinha na estante do quarto'
    ],
    specsTable: [
      ['Altura', '28 cm ou 38 cm'],
      ['Externo', 'Bouclé de algodão macio'],
      ['Faixa etária', 'Todas as idades'],
      ['Lavagem', 'Ciclo delicado a frio']
    ],
    reviews: [
      { author: 'Aline D.', rating: 5, date: 'Há 2 dias', text: 'Virou inseparável da minha filha. O toque do bouclé é surreal de macio.' }
    ],
    relatedIds: [6, 15, 4]
  },
  {
    id: 13,
    sku: 'MV-INF-013',
    name: 'Bicicleta de Equilíbrio em Madeira',
    group: 'Infantil',
    category: 'Mobilidade',
    type: 'Mobilidade',
    price: 389.9,
    oldPrice: 439.9,
    badge: 'Lançamento',
    rating: 5.0,
    reviewsCount: 41,
    img: 'assets/bicicleta.webp',
    spec: 'Bétula laminada · 2–5 anos · 3,4 kg',
    colors: [
      { name: 'Madeira / Terracota', hex: '#c8a982' }
    ],
    variantLabel: 'Faixa etária',
    variants: ['Aro 12 (2–5 anos)'],
    defaultVariant: 'Aro 12 (2–5 anos)',
    stockNote: 'Em estoque · Frete grátis',
    desc: 'A forma mais natural de aprender equilíbrio antes dos pedais. Quadro ultraleve em bétula laminada com limitador de esterço seguro, selim regulável e pneus macios que não riscam o piso.',
    highlights: [
      'Selim com 3 alturas reguláveis acompanhando o crescimento',
      'Limitador de guidão que evita giros bruscos',
      'Pneus antifuro em EVA de rodagem silenciosa'
    ],
    specsTable: [
      ['Faixa etária', '2 a 5 anos (até 25 kg)'],
      ['Peso da bike', '3,4 kg'],
      ['Altura do selim', '33 a 42 cm'],
      ['Montagem', '5 min com chave inclusa']
    ],
    reviews: [
      { author: 'Gustavo B.', rating: 5, date: 'Há 4 dias', text: 'Em duas semanas no parque nosso filho já estava deslizando com os dois pés no alto.' }
    ],
    relatedIds: [14, 4, 16]
  },
  {
    id: 14,
    sku: 'MV-INF-014',
    name: 'Patinete Infantil Dobrável 3 Rodas',
    group: 'Infantil',
    category: 'Mobilidade',
    type: 'Mobilidade',
    price: 279.9,
    oldPrice: null,
    badge: 'Lançamento',
    rating: 4.9,
    reviewsCount: 33,
    img: 'assets/patinete.webp',
    spec: 'Direção por inclinação · 3–8 anos',
    colors: [
      { name: 'Verde Sálvia / Madeira', hex: '#6f8572' }
    ],
    variantLabel: 'Faixa etária',
    variants: ['3–8 anos (até 50 kg)'],
    defaultVariant: '3–8 anos (até 50 kg)',
    stockNote: 'Em estoque · Frete grátis',
    desc: 'Sistema lean-to-steer que responde à inclinação natural do corpo, desenvolvendo equilíbrio com segurança. Guidão dobrável em alumínio fosco e deck em madeira antiderrapante.',
    highlights: [
      'Guidão ajustável em 4 alturas (62 a 80 cm)',
      'Freio traseiro suave e rodas em PU silenciosas',
      'Dobrável em 1 clique para caber no porta-malas'
    ],
    specsTable: [
      ['Faixa etária', '3 a 8 anos'],
      ['Carga máxima', '50 kg'],
      ['Rodas', 'PU 120 mm ABEC-7'],
      ['Peso', '2,8 kg']
    ],
    reviews: [
      { author: 'Patrícia M.', rating: 5, date: 'Há 8 dias', text: 'Super estável e silencioso na calçada. A trava de dobrar facilita muito nos passeios.' }
    ],
    relatedIds: [13, 4, 16]
  },
  {
    id: 15,
    sku: 'MV-INF-015',
    name: 'Arcos & Montanhas Montessori',
    group: 'Infantil',
    category: 'Brincar',
    type: 'Brinquedos',
    price: 114.9,
    oldPrice: null,
    badge: null,
    rating: 4.9,
    reviewsCount: 47,
    img: 'assets/quebracabeca.webp',
    spec: 'Madeira maciça · 12 peças · 18m+',
    colors: [
      { name: 'Paleta Terra & Céu', hex: '#c45a34' }
    ],
    variantLabel: 'Conjunto',
    variants: ['12 peças (18m+)'],
    defaultVariant: '12 peças (18m+)',
    stockNote: 'Em estoque · Envio em 24h',
    desc: 'Brinquedo aberto inspirado na pedagogia Montessori: vira ponte, túnel, balança, cenário ou quebra-cabeça de encaixe conforme a fase da criança.',
    highlights: [
      'Peças grandes e ergonômicas para mãos pequenas',
      'Acabamento fosco aveludado que realça o veio da madeira',
      'Decora o quarto quando não está em uso'
    ],
    specsTable: [
      ['Faixa etária', 'A partir de 18 meses'],
      ['Peças', '12 blocos orgânicos'],
      ['Material', 'Madeira maciça certificada'],
      ['Acabamento', 'Tinta mineral atóxica']
    ],
    reviews: [
      { author: 'Mariana G.', rating: 5, date: 'Há 6 dias', text: 'As cores suaves fogem daquele plástico gritante. Qualidade impecável.' }
    ],
    relatedIds: [2, 6, 8]
  },
  {
    id: 16,
    sku: 'MV-INF-016',
    name: 'Kit Lancheira & Cantil Infantil',
    group: 'Infantil',
    category: 'Passeio',
    type: 'Acessórios',
    price: 149.9,
    oldPrice: null,
    badge: 'Mais vendido',
    rating: 4.9,
    reviewsCount: 59,
    img: 'assets/garrafakids.webp',
    spec: 'Silicone grau alimentício + Inox 350 ml',
    colors: [
      { name: 'Terracota / Aveia', hex: '#c87d63' }
    ],
    variantLabel: 'Conjunto',
    variants: ['Lancheira + Cantil 350 ml'],
    defaultVariant: 'Lancheira + Cantil 350 ml',
    stockNote: 'Em estoque · Envio em 24h',
    desc: 'Lancheira com divisórias que não misturam frutas e lanches + cantil térmico em aço inox com bico macio retrátil. Fácil de abrir por mãos pequenas e 100% lavável em lava-louças.',
    highlights: [
      'Silicone platina livre de BPA, ftalatos e PVC',
      'Cantil mantém a bebida fresca por até 12 horas',
      'Trava lateral desenhada para autonomia infantil'
    ],
    specsTable: [
      ['Cantil', '350 ml em aço inox 18/8'],
      ['Lancheira', '750 ml com 3 divisórias'],
      ['Lava-louças', 'Sim (bandeja superior)'],
      ['Faixa etária', '2 a 10 anos']
    ],
    reviews: [
      { author: 'Bruna K.', rating: 5, date: 'Há 3 dias', text: 'Não vaza nada na mochila e meu filho consegue abrir sozinho na escola.' }
    ],
    relatedIds: [4, 13, 14]
  }
];
