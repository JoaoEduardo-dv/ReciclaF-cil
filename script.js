/* =========================================================
   RECICLAFÁCIL — JavaScript
   Página única, sem servidor ou banco de dados.
========================================================= */

const CATEGORIAS = {
    plastico: {
        nome: "Plástico",
        emoji: "♻️",
        lixeira: "Vermelha",
        cor: "#d64545",
        vai: [
            "Garrafas PET",
            "Embalagens de produtos de limpeza",
            "Potes e tampas",
            "Copos descartáveis limpos",
            "Sacolas plásticas limpas",
            "Embalagens plásticas de alimentos"
        ],
        nao: [
            "Fraldas e absorventes",
            "Embalagens muito sujas de gordura",
            "Cabos e plugues de eletrônicos",
            "Plásticos contaminados com produtos químicos"
        ],
        como: "Esvazie as embalagens, retire o excesso de resíduos e deixe secar. Quando possível, amasse para ocupar menos espaço. A aceitação pode variar conforme a coleta seletiva local.",
        aproveitamento: "Garrafas PET podem ser transformadas em fibras têxteis, novas embalagens e outros produtos plásticos. Potes e recipientes em boas condições também podem ser reutilizados para organização.",
        itens: [
            "garrafa PET", "garrafa de água", "garrafa de refrigerante",
            "garrafa de óleo", "garrafa de suco", "tampinha",
            "tampa plástica", "copo descartável", "copo plástico",
            "sacola plástica", "sacola de supermercado", "pote de plástico",
            "pote de sorvete", "pote de margarina", "pote de iogurte",
            "embalagem de shampoo", "frasco de condicionador",
            "embalagem de detergente", "embalagem de amaciante",
            "embalagem de água sanitária", "canudo plástico",
            "bacia plástica", "balde plástico", "brinquedo de plástico",
            "plástico bolha", "filme plástico limpo", "embalagem de biscoito",
            "embalagem de arroz", "embalagem de feijão",
            "embalagem de macarrão", "bandeja de plástico",
            "tubo de PVC", "caixa plástica", "isopor limpo"
        ]
    },

    papel: {
        nome: "Papel",
        emoji: "📄",
        lixeira: "Azul",
        cor: "#2f6fd6",
        vai: [
            "Jornais e revistas",
            "Caixas de papelão",
            "Folhas de caderno e sulfite",
            "Envelopes",
            "Embalagens de papel",
            "Cartolinas e papéis de escritório"
        ],
        nao: [
            "Papel higiênico usado",
            "Guardanapos sujos",
            "Papel plastificado ou metalizado",
            "Fotografias",
            "Papel carbono",
            "Papéis contaminados com gordura"
        ],
        como: "Mantenha o papel seco e limpo. Desmonte caixas de papelão e dobre-as antes de descartar. Papéis molhados ou engordurados geralmente não são aceitos na reciclagem convencional.",
        aproveitamento: "Papéis e papelões adequados podem ser transformados em papel reciclado, novas embalagens, caixas, materiais de escrita e outros produtos de papel.",
        itens: [
            "papel", "jornal", "revista", "caixa de papelão",
            "papelão", "caderno", "folha sulfite", "folha de papel",
            "envelope", "caixa de pizza limpa", "cartolina",
            "papel kraft", "saco de papel", "caixa de cereal",
            "caixa de sapato", "caixa de remédio", "livro",
            "apostila", "panfleto", "folder", "lista telefônica",
            "rolo de papelão", "tubo de papel", "embalagem de ovos de papelão",
            "papel de presente", "bloco de anotações", "papel de impressão",
            "papel de rascunho", "caixa de papel"
        ]
    },

    vidro: {
        nome: "Vidro",
        emoji: "🍾",
        lixeira: "Verde",
        cor: "#2e9e5b",
        vai: [
            "Garrafas de bebidas",
            "Potes de conserva",
            "Frascos de perfume vazios",
            "Potes de alimentos",
            "Frascos de vidro aceitos pela coleta"
        ],
        nao: [
            "Espelhos",
            "Cerâmica e porcelana",
            "Lâmpadas",
            "Vidro de janela e box",
            "Pirex e refratários",
            "Vidros contaminados"
        ],
        como: "Esvazie e remova as tampas. Se estiver quebrado, embale os cacos com cuidado em papel resistente ou caixa fechada e identifique o conteúdo para proteger os coletores. Verifique as regras locais.",
        aproveitamento: "Garrafas e potes de vidro podem ser reciclados e transformados em novos recipientes. Potes íntegros também podem ser reutilizados para guardar objetos ou alimentos, quando apropriados.",
        itens: [
            "vidro", "garrafa de vidro", "garrafa de vinho",
            "garrafa de cerveja", "garrafa de suco", "garrafa de azeite",
            "pote de vidro", "pote de conserva", "pote de geleia",
            "pote de palmito", "pote de azeitona", "frasco de perfume",
            "frasco de vidro", "copo de vidro", "pote de maionese",
            "embalagem de vidro", "vidro transparente",
            "vidro colorido", "garrafa de molho"
        ]
    },

    metal: {
        nome: "Metal",
        emoji: "🥫",
        lixeira: "Amarela",
        cor: "#e0a800",
        vai: [
            "Latas de alumínio e aço",
            "Tampas metálicas",
            "Panelas sem partes não metálicas",
            "Arames e pregos",
            "Papel alumínio limpo",
            "Utensílios metálicos aceitos pela coleta"
        ],
        nao: [
            "Esponjas de aço",
            "Latas com resíduos perigosos",
            "Aerossóis cheios",
            "Objetos contaminados com produtos químicos"
        ],
        como: "Esvazie e enxágue as embalagens. Amasse latas quando possível. Embale pregos, arames e peças cortantes em uma caixa fechada para evitar acidentes.",
        aproveitamento: "O alumínio e o aço podem ser reciclados e transformados em novas latas, peças metálicas, utensílios e componentes industriais. O reaproveitamento reduz a necessidade de extrair novas matérias-primas.",
        itens: [
            "metal", "lata de refrigerante", "lata de alumínio",
            "lata de conserva", "lata de milho", "lata de ervilha",
            "lata de sardinha", "lata de leite em pó", "lata de atum",
            "tampa de garrafa", "tampa metálica", "papel alumínio limpo",
            "panela velha", "panela de alumínio", "panela de aço",
            "forma de alumínio", "assadeira de metal", "talher de metal",
            "chave velha", "parafuso", "prego", "arame",
            "fio de cobre", "peça metálica", "ferramenta metálica",
            "grade de metal", "tubo de metal"
        ]
    },

    organico: {
        nome: "Orgânico",
        emoji: "🍎",
        lixeira: "Marrom",
        cor: "#8a5a35",
        vai: [
            "Cascas de frutas e legumes",
            "Restos vegetais de alimentos",
            "Borra de café e filtro de papel",
            "Cascas de ovo",
            "Folhas e galhos pequenos",
            "Flores murchas"
        ],
        nao: [
            "Plásticos e embalagens",
            "Vidros e metais",
            "Óleo em grande quantidade",
            "Carnes e laticínios em composteiras simples",
            "Fezes de animais"
        ],
        como: "Separe dos recicláveis. Resíduos vegetais podem ser encaminhados à compostagem. Em composteiras domésticas simples, evite carnes, laticínios, óleo e alimentos muito gordurosos.",
        aproveitamento: "Resíduos orgânicos vegetais podem ser transformados em composto por meio da compostagem. O adubo resultante pode ser utilizado em jardins, hortas e plantações.",
        itens: [
            "orgânico", "casca de banana", "casca de fruta",
            "casca de laranja", "casca de maçã", "casca de mamão",
            "casca de melancia", "casca de abacaxi", "casca de batata",
            "casca de cenoura", "casca de cebola", "casca de alho",
            "resto de comida", "restos de verduras", "restos de legumes",
            "borra de café", "filtro de café", "casca de ovo",
            "folhas secas", "grama cortada", "galhos pequenos",
            "flores murchas", "frutas estragadas", "sementes",
            "saquinho de chá sem plástico", "restos vegetais"
        ]
    },

    especial: {
        nome: "Descarte especial",
        emoji: "⚠️",
        lixeira: "Ponto de coleta especial",
        cor: "#6b4fa0",
        vai: [
            "Pilhas e baterias",
            "Celulares e eletrônicos",
            "Lâmpadas",
            "Óleo de cozinha usado",
            "Medicamentos vencidos",
            "Cartuchos e toners"
        ],
        nao: [
            "Misturar com lixo comum",
            "Descartar em rios, ralos ou terrenos",
            "Quebrar lâmpadas",
            "Abrir baterias e equipamentos"
        ],
        como: "Leve esses materiais a pontos de coleta específicos. Pilhas, baterias, lâmpadas, medicamentos e eletrônicos podem exigir sistemas próprios de recebimento. Consulte os pontos disponíveis em sua cidade.",
        aproveitamento: "Equipamentos eletrônicos podem ter componentes e metais recuperados. Óleo de cozinha usado pode ser encaminhado a iniciativas que o transformam em outros produtos, como sabão ou biodiesel, conforme o processo utilizado.",
        itens: [
            "pilha", "pilha alcalina", "bateria", "bateria de celular",
            "bateria de notebook", "lâmpada", "lâmpada fluorescente",
            "lâmpada LED", "óleo de cozinha", "óleo de fritura",
            "celular velho", "computador velho", "notebook quebrado",
            "teclado velho", "mouse velho", "monitor antigo",
            "televisão velha", "carregador de celular", "fone de ouvido",
            "impressora", "cartucho de tinta", "toner",
            "equipamento eletrônico", "cabo USB", "controle remoto",
            "remédio vencido", "medicamento vencido"
        ]
    },

    comum: {
        nome: "Lixo comum",
        emoji: "🗑️",
        lixeira: "Cinza (rejeitos)",
        cor: "#777777",
        vai: [
            "Papel higiênico usado",
            "Guardanapos e papéis muito sujos",
            "Fraldas descartáveis",
            "Absorventes",
            "Cotonetes",
            "Fio dental",
            "Lenços de papel usados",
            "Esponjas de limpeza sem possibilidade de reaproveitamento"
        ],
        nao: [
            "Materiais recicláveis limpos e secos",
            "Restos vegetais que podem ser compostados",
            "Pilhas e baterias",
            "Lâmpadas",
            "Medicamentos vencidos",
            "Eletrônicos",
            "Óleo de cozinha usado",
            "Resíduos perigosos ou químicos"
        ],
        como: "Descarte aqui apenas rejeitos que não podem ser reciclados ou compostados nas condições disponíveis. Coloque-os em saco bem fechado e utilize a coleta de resíduos comuns do município. Materiais como pilhas, baterias, lâmpadas, medicamentos e eletrônicos precisam de pontos de recebimento específicos.",
        aproveitamento: "Em geral, os rejeitos desta categoria não possuem uma forma viável de reciclagem nas condições comuns de coleta. Antes de descartar, verifique se o item pode ser reduzido, reutilizado ou encaminhado a uma coleta específica.",
        itens: [
            "lixo comum", "rejeito", "papel higiênico usado",
            "papel higienico usado", "guardanapo sujo",
            "guardanapos sujos", "fralda descartável",
            "fralda", "absorvente", "cotonete",
            "fio dental", "lenço de papel usado",
            "lenco de papel usado", "esponja de limpeza",
            "esponja de cozinha", "bituca de cigarro",
            "máscara descartável", "mascara descartavel"
        ]
    }
};

const PRINCIPAIS = ["plastico", "papel", "vidro", "metal", "organico", "comum"];

const DICAS = [
    {
        icone: "💧",
        titulo: "Economize água",
        texto: "Feche a torneira ao escovar os dentes, reduza o tempo de banho e aproveite a água de atividades domésticas quando for seguro fazê-lo."
    },
    {
        icone: "🍃",
        titulo: "Reduza o uso de plástico",
        texto: "Leve sua sacola reutilizável, use garrafa própria e prefira produtos a granel ou com refil quando possível."
    },
    {
        icone: "⚡",
        titulo: "Consuma conscientemente",
        texto: "Antes de comprar, avalie se realmente precisa do produto. Conserte, doe e reaproveite objetos em boas condições."
    },
    {
        icone: "🥬",
        titulo: "Evite desperdício de alimentos",
        texto: "Planeje as compras, armazene os alimentos corretamente e aproveite partes comestíveis que normalmente seriam descartadas."
    },
    {
        icone: "🚲",
        titulo: "Escolha transportes sustentáveis",
        texto: "Quando possível, caminhe, utilize bicicleta ou transporte coletivo para reduzir os impactos dos deslocamentos."
    }
];

/* =========================================================
   BANCO DE 50 PERGUNTAS
========================================================= */

const QUIZ = [
    { p: "Qual é a cor da lixeira para plástico?", o: ["Azul", "Vermelha", "Verde", "Amarela"], c: 1, e: "A cor vermelha é utilizada para identificar o plástico." },
    { p: "Qual material pertence à lixeira azul?", o: ["Papel", "Vidro", "Metal", "Orgânico"], c: 0, e: "A lixeira azul é destinada ao papel e papelão." },
    { p: "Qual é a cor da lixeira para vidro?", o: ["Amarela", "Marrom", "Verde", "Vermelha"], c: 2, e: "A cor verde representa o vidro." },
    { p: "Qual é a cor da lixeira para metal?", o: ["Amarela", "Azul", "Marrom", "Verde"], c: 0, e: "A cor amarela representa os metais." },
    { p: "Qual é a cor da lixeira para resíduos orgânicos?", o: ["Vermelha", "Marrom", "Azul", "Amarela"], c: 1, e: "A cor marrom é destinada aos resíduos orgânicos." },

    { p: "O que fazer com uma garrafa PET vazia?", o: ["Queimar", "Descartar no ralo", "Encaminhar para reciclagem", "Enterrar"], c: 2, e: "Garrafas PET limpas podem ser encaminhadas à reciclagem." },
    { p: "Papelão limpo e seco pode ser reciclado?", o: ["Sim", "Não", "Somente se molhado", "Somente se queimado"], c: 0, e: "Papelão limpo e seco pode ser reciclado." },
    { p: "Espelhos devem ser descartados junto com garrafas de vidro?", o: ["Sim", "Não", "Somente quebrados", "Somente coloridos"], c: 1, e: "Espelhos possuem composição diferente do vidro de embalagens." },

    { p: "Uma lata de alumínio vazia deve ser encaminhada para:", o: ["Reciclagem de metal", "Lixo orgânico", "Compostagem", "Ralo"], c: 0, e: "Latas de alumínio são recicláveis." },
    { p: "Cascas de frutas podem ser utilizadas na:", o: ["Queima", "Compostagem", "Reciclagem de vidro", "Coleta de pilhas"], c: 1, e: "Cascas de frutas podem ser compostadas." },

    { p: "Qual atitude ajuda a economizar água?", o: ["Deixar a torneira aberta", "Tomar banhos mais longos", "Fechar a torneira ao escovar os dentes", "Lavar calçadas diariamente"], c: 2, e: "Fechar a torneira durante a escovação reduz o desperdício." },
    { p: "O que significa reutilizar um material?", o: ["Descartá-lo imediatamente", "Utilizá-lo novamente", "Queimá-lo", "Enterrá-lo"], c: 1, e: "Reutilizar significa dar novo uso a um material." },
    { p: "Qual atitude reduz o consumo de plástico?", o: ["Usar sacolas descartáveis", "Utilizar sacolas reutilizáveis", "Comprar mais embalagens", "Descartar garrafas no chão"], c: 1, e: "Sacolas reutilizáveis reduzem o uso de descartáveis." },
    { p: "O que é coleta seletiva?", o: ["Misturar todos os resíduos", "Separar resíduos conforme seu tipo", "Queimar o lixo", "Enterrar materiais"], c: 1, e: "A coleta seletiva organiza os resíduos por tipo." },
    { p: "Qual é uma consequência do descarte irregular?", o: ["Melhoria do solo", "Poluição ambiental", "Aumento da água potável", "Redução da poluição"], c: 1, e: "O descarte irregular pode contaminar o solo e a água." },

    { p: "O que é compostagem?", o: ["Transformação de resíduos orgânicos em composto", "Queima de plástico", "Reciclagem de vidro", "Produção de metal"], c: 0, e: "A compostagem transforma matéria orgânica em composto." },
    { p: "Qual material pode ser utilizado na compostagem?", o: ["Casca de banana", "Lata de alumínio", "Vidro quebrado", "Pilha"], c: 0, e: "Cascas de frutas são exemplos de resíduos orgânicos." },
    { p: "O que é importante para uma composteira funcionar?", o: ["Ausência total de ar", "Umidade e ventilação adequadas", "Misturar pilhas", "Adicionar plástico"], c: 1, e: "A decomposição depende de condições adequadas de umidade e oxigenação." },
    { p: "Qual material deve ser evitado em uma composteira doméstica simples?", o: ["Folhas secas", "Cascas de frutas", "Carnes e laticínios", "Borra de café"], c: 2, e: "Carnes e laticínios podem provocar mau cheiro e atrair animais." },
    { p: "Qual é o produto obtido na compostagem?", o: ["Adubo orgânico", "Plástico", "Vidro", "Combustível"], c: 0, e: "O processo produz um composto que pode ser utilizado como adubo." },

    { p: "Qual é uma vantagem da reciclagem?", o: ["Aumentar o lixo", "Economizar recursos naturais", "Poluir rios", "Desperdiçar materiais"], c: 1, e: "A reciclagem permite reaproveitar materiais e reduzir a extração de recursos." },
    { p: "O que fazer com pilhas usadas?", o: ["Jogar no lixo comum", "Queimar", "Levar a um ponto de coleta específico", "Enterrar no jardim"], c: 2, e: "Pilhas devem ser encaminhadas a pontos de coleta apropriados." },
    { p: "Onde devem ser descartados medicamentos vencidos?", o: ["No vaso sanitário", "Em pontos de coleta de medicamentos", "Na compostagem", "No chão"], c: 1, e: "Farmácias e pontos autorizados podem receber medicamentos vencidos." },
    { p: "Qual material pode ser transformado em novos produtos de papel?", o: ["Papel limpo", "Papel higiênico usado", "Guardanapo engordurado", "Papel carbono"], c: 0, e: "Papéis limpos e adequados podem retornar à cadeia de reciclagem." },
    { p: "O que fazer com óleo de cozinha usado?", o: ["Jogar na pia", "Misturar com água", "Armazenar e encaminhar a ponto de coleta", "Despejar no solo"], c: 2, e: "O óleo deve ser armazenado em recipiente fechado e entregue a um ponto de coleta." },

    { p: "Qual atitude ajuda a reduzir a produção de resíduos?", o: ["Comprar sem necessidade", "Planejar as compras", "Usar descartáveis sempre", "Desperdiçar alimentos"], c: 1, e: "Planejar as compras evita desperdício e consumo desnecessário." },
    { p: "O que significa reduzir no contexto da sustentabilidade?", o: ["Diminuir o consumo e a geração de resíduos", "Comprar mais produtos", "Misturar materiais", "Descartar tudo"], c: 0, e: "Reduzir é evitar o consumo e a geração desnecessária de resíduos." },
    { p: "Qual item precisa de descarte especial?", o: ["Garrafa PET limpa", "Jornal seco", "Pilha usada", "Lata vazia"], c: 2, e: "Pilhas precisam de destinação especial." },
    { p: "O que fazer com roupas em bom estado que não são mais utilizadas?", o: ["Queimar", "Doar ou reutilizar", "Jogar em rios", "Enterrar"], c: 1, e: "A doação prolonga a vida útil das roupas." },
    { p: "Qual é uma boa prática ao descartar embalagens recicláveis?", o: ["Deixá-las com restos de comida", "Esvaziá-las e retirar o excesso de sujeira", "Misturá-las com pilhas", "Queimá-las"], c: 1, e: "Embalagens sem excesso de resíduos facilitam a triagem." },

    { p: "Qual gás pode ser produzido na decomposição de resíduos orgânicos em aterros?", o: ["Metano", "Oxigênio puro", "Hélio", "Nitrogênio puro"], c: 0, e: "A decomposição de matéria orgânica em condições sem oxigênio pode gerar metano." },
    { p: "Qual atitude contribui para preservar rios?", o: ["Jogar lixo nas margens", "Descartar óleo na água", "Evitar o descarte de resíduos em cursos d'água", "Lavar embalagens dentro do rio"], c: 2, e: "Evitar o descarte irregular protege a qualidade da água." },
    { p: "O que é consumo consciente?", o: ["Comprar tudo que aparece", "Considerar a necessidade e os impactos das compras", "Descartar produtos novos", "Evitar qualquer reutilização"], c: 1, e: "Consumo consciente considera necessidades e consequências ambientais." },
    { p: "Como potes de vidro íntegros podem ser reaproveitados?", o: ["Utilizados para guardar objetos ou alimentos, quando apropriados", "Quebrados", "Queimados", "Jogados no ralo"], c: 0, e: "Potes íntegros podem ser reutilizados para armazenamento adequado." },
    { p: "Por que separar resíduos orgânicos dos recicláveis?", o: ["Para facilitar o reaproveitamento de cada tipo", "Para misturar tudo", "Para aumentar a contaminação", "Para impedir a reciclagem"], c: 0, e: "A separação evita contaminação e facilita a destinação correta." },

    { p: "Qual destas opções é um resíduo eletrônico?", o: ["Casca de maçã", "Teclado de computador", "Folha seca", "Jornal"], c: 1, e: "Teclados são equipamentos eletrônicos e precisam de destinação adequada." },
    { p: "O que fazer com uma lâmpada fluorescente queimada?", o: ["Quebrar no lixo comum", "Encaminhar a ponto de coleta específico", "Colocar na compostagem", "Jogar na rua"], c: 1, e: "Lâmpadas fluorescentes exigem destinação específica." },
    { p: "Qual é uma vantagem da reutilização?", o: ["Aumentar a extração de recursos", "Prolongar a vida útil dos produtos", "Produzir mais lixo", "Aumentar o desperdício"], c: 1, e: "Reutilizar evita o descarte prematuro de materiais." },
    { p: "Qual item pode ser reciclado como metal, se estiver adequado?", o: ["Lata de aço", "Casca de ovo", "Papel molhado", "Espelho"], c: 0, e: "Latas de aço podem ser encaminhadas à reciclagem de metais." },
    { p: "Qual é uma função das folhas secas na compostagem?", o: ["Servir como material seco rico em carbono", "Contaminar a mistura", "Impedir a decomposição", "Substituir a água"], c: 0, e: "Folhas secas ajudam a equilibrar os materiais da composteira." },

    { p: "Qual é o destino mais adequado para uma caixa de papelão limpa?", o: ["Coleta de papel", "Lixo eletrônico", "Ponto de pilhas", "Ralo"], c: 0, e: "Caixas de papelão limpas e secas podem ser recicladas." },
    { p: "Por que não se deve queimar lixo doméstico?", o: ["Porque pode liberar poluentes e prejudicar a saúde", "Porque melhora o ar", "Porque transforma tudo em adubo", "Porque limpa os rios"], c: 0, e: "A queima pode liberar substâncias prejudiciais ao ambiente e à saúde." },
    { p: "Qual atitude ajuda a economizar energia?", o: ["Deixar luzes acesas sem necessidade", "Desligar aparelhos quando não estão em uso", "Abrir a geladeira por muito tempo", "Manter aparelhos ligados sempre"], c: 1, e: "Desligar equipamentos desnecessários reduz o consumo de energia." },
    { p: "O que é um ecoponto?", o: ["Local destinado ao recebimento de determinados resíduos", "Uma lixeira para restos de comida", "Uma fábrica de plástico", "Um tipo de composteira"], c: 0, e: "Ecopontos recebem resíduos específicos conforme as regras locais." },
    { p: "Qual é a melhor atitude antes de descartar um objeto em bom estado?", o: ["Verificar se pode ser doado ou reutilizado", "Queimá-lo", "Quebrá-lo", "Misturá-lo com restos de comida"], c: 0, e: "A doação e a reutilização podem evitar o descarte de objetos úteis." },

    { p: "O que significa rejeito?", o: ["Material sem possibilidade viável de recuperação nas condições disponíveis", "Todo material reciclável", "Somente papel", "Somente vidro"], c: 0, e: "Rejeitos são resíduos para os quais não há possibilidade viável de recuperação nas condições existentes." },
    { p: "Qual é uma prática sustentável na escola?", o: ["Desperdiçar papel", "Separar resíduos e evitar descartáveis", "Deixar torneiras abertas", "Misturar pilhas com papel"], c: 1, e: "A separação dos resíduos e a redução de descartáveis ajudam a diminuir impactos." },
    { p: "Por que é importante manter recicláveis sem excesso de sujeira?", o: ["Para evitar contaminação e facilitar a triagem", "Para aumentar o peso", "Para produzir mau cheiro", "Para impedir a coleta"], c: 0, e: "O excesso de resíduos pode prejudicar a qualidade dos materiais recicláveis." },
    { p: "Qual destas opções é uma fonte de energia renovável?", o: ["Energia solar", "Carvão mineral", "Petróleo", "Gás natural"], c: 0, e: "A energia solar utiliza uma fonte renovável: a luz do Sol." },
    { p: "Qual é um dos objetivos da educação ambiental?", o: ["Incentivar conhecimentos e atitudes responsáveis em relação ao ambiente", "Ensinar a descartar tudo no lixo comum", "Estimular o desperdício", "Impedir a reciclagem"], c: 0, e: "A educação ambiental promove consciência e participação na proteção do meio ambiente." }
];

/* =========================================================
   FUNÇÕES GERAIS
========================================================= */

const $ = (seletor) => document.querySelector(seletor);

const semAcento = (texto) =>
    texto.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, (caractere) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}

/* TOAST */

let toastTimer;

function aviso(mensagem) {
    const toast = $("#toast");
    toast.textContent = mensagem;
    toast.classList.add("mostra");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("mostra");
    }, 2600);
}

/* =========================================================
   TEMA CLARO E ESCURO
========================================================= */

function aplicarTema(tema) {
    document.documentElement.setAttribute("data-tema", tema);
}

(function iniciarTema() {
    let tema = null;

    try {
        tema = localStorage.getItem("rf-tema");
    } catch (erro) {}

    if (!tema) {
        tema = window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "escuro"
            : "claro";
    }

    aplicarTema(tema);
})();

$("#tema").addEventListener("click", () => {
    const atual = document.documentElement.getAttribute("data-tema");
    const novo = atual === "escuro" ? "claro" : "escuro";

    aplicarTema(novo);

    try {
        localStorage.setItem("rf-tema", novo);
    } catch (erro) {}

    aviso(novo === "escuro" ? "Tema escuro ativado" : "Tema claro ativado");
});

/* =========================================================
   CATEGORIAS
========================================================= */

const boxCat = $("#categorias");

PRINCIPAIS.forEach((id) => {
    const categoria = CATEGORIAS[id];
    const botao = document.createElement("button");

    botao.className = "cat";
    botao.type = "button";
    botao.dataset.id = id;
    botao.style.setProperty("--cor", categoria.cor);

    botao.innerHTML = `
        <span class="cat-emoji">${categoria.emoji}</span>
        <span>${categoria.nome}</span>
    `;

    botao.addEventListener("click", () => mostrarCategoria(id));

    boxCat.appendChild(botao);
});

function marcarAtiva(id) {
    document.querySelectorAll(".cat").forEach((botao) => {
        botao.classList.toggle("ativa", botao.dataset.id === id);
    });
}

function mostrarCategoria(id, itemBuscado) {
    const categoria = CATEGORIAS[id];
    const resultado = $("#resultado");

    resultado.style.setProperty("--cor", categoria.cor);
    resultado.hidden = false;

    const titulo = itemBuscado
        ? `“${escaparHTML(itemBuscado)}” — ${categoria.nome}`
        : categoria.nome;

    resultado.innerHTML = `
        <div class="res-topo">
            <div class="lixeira"></div>
            <div>
                <h2>${titulo}</h2>
                <span class="selo">Lixeira ${categoria.lixeira}</span>
            </div>
        </div>

        <p><strong>Como descartar:</strong> ${categoria.como}</p>

        <div class="res-grade">
            <div>
                <h3>✅ Pode</h3>
                <ul>
                    ${categoria.vai.map(item => `<li>${item}</li>`).join("")}
                </ul>
            </div>

            <div>
                <h3>🚫 Não pode</h3>
                <ul>
                    ${categoria.nao.map(item => `<li>${item}</li>`).join("")}
                </ul>
            </div>
        </div>

        <div class="res-aproveitamento">
            <h3>♻️ O que pode ser aproveitado?</h3>
            <p>${categoria.aproveitamento}</p>
        </div>

        <h3 style="margin-top:16px;font-size:1rem">Exemplos para pesquisar</h3>

        <div class="chips">
            ${categoria.itens.map(item => `
                <button class="chip" type="button" data-item="${escaparHTML(item)}">
                    ${item}
                </button>
            `).join("")}
        </div>
    `;

    resultado.querySelectorAll(".chip").forEach((botao) => {
        botao.addEventListener("click", () => buscar(botao.dataset.item));
    });

    marcarAtiva(PRINCIPAIS.includes(id) ? id : "");

    resultado.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

/* =========================================================
   PESQUISA DE MATERIAIS
========================================================= */

const listaMateriais = [];

Object.entries(CATEGORIAS).forEach(([id, categoria]) => {
    categoria.itens.forEach((item) => {
        listaMateriais.push({
            termo: item,
            id
        });
    });
});

/* Inclui também os nomes das próprias categorias. */

Object.entries(CATEGORIAS).forEach(([id, categoria]) => {
    listaMateriais.push({
        termo: categoria.nome,
        id
    });
});

/* Remove termos repetidos. */

const materiaisUnicos = [
    ...new Map(
        listaMateriais.map(item => [
            semAcento(item.termo),
            item
        ])
    ).values()
];

/* Preenche as sugestões da barra de pesquisa. */

$("#sugestoes").innerHTML = materiaisUnicos
    .map(item => `<option value="${escaparHTML(item.termo)}">`)
    .join("");

function buscar(texto) {
    const consulta = semAcento(texto);

    if (!consulta) {
        aviso("Digite um material para buscar");
        $("#campo").focus();
        return;
    }

    $("#campo").value = texto;

    let encontrado = materiaisUnicos.find(
        item => semAcento(item.termo) === consulta
    );

    if (!encontrado) {
        encontrado = materiaisUnicos.find(
            item => semAcento(item.termo).includes(consulta)
        );
    }

    if (!encontrado) {
        encontrado = materiaisUnicos.find(
            item => consulta.includes(semAcento(item.termo))
                && semAcento(item.termo).length >= 4
        );
    }

    if (encontrado) {
        mostrarCategoria(encontrado.id, texto.trim());
        return;
    }

    const resultado = $("#resultado");

    resultado.style.setProperty("--cor", "#888");
    resultado.hidden = false;

    resultado.innerHTML = `
        <h2>Não encontramos “${escaparHTML(texto.trim())}”</h2>

        <p class="vazio">
            Não encontramos esse material em nossa lista.
            Experimente pesquisar por um nome mais simples ou escolha
            uma das categorias abaixo.
        </p>

        <p class="vazio" style="margin-top:10px">
            Atenção: alguns materiais precisam de pontos de coleta específicos.
        </p>
    `;

    marcarAtiva("");
    resultado.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

$("#busca").addEventListener("submit", (evento) => {
    evento.preventDefault();
    buscar($("#campo").value);
});

/* =========================================================
   DICAS SUSTENTÁVEIS
========================================================= */

const boxDicas = $("#dicas");

DICAS.forEach((dica) => {
    const botao = document.createElement("button");

    botao.type = "button";
    botao.className = "dica";

    botao.innerHTML = `
        <span>${dica.icone}</span>
        <span>${dica.titulo}</span>
    `;

    botao.addEventListener("click", () => {
        const texto = $("#dicaTexto");
        const jaAtiva = botao.classList.contains("ativa");

        boxDicas.querySelectorAll(".dica").forEach((item) => {
            item.classList.remove("ativa");
        });

        if (jaAtiva) {
            texto.hidden = true;
            return;
        }

        botao.classList.add("ativa");
        texto.textContent = dica.texto;
        texto.hidden = false;
    });

    boxDicas.appendChild(botao);
});

/* =========================================================
   MODAL
========================================================= */

const modal = $("#modal");
const conteudo = $("#modalConteudo");

function abrirModal(html) {
    conteudo.innerHTML = html;
    modal.hidden = false;
    $("#fechar").focus();
}

function fecharModal() {
    modal.hidden = true;
    conteudo.innerHTML = "";
}

$("#fechar").addEventListener("click", fecharModal);

modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
        fecharModal();
    }
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && !modal.hidden) {
        fecharModal();
    }
});

/* =========================================================
   QUIZ — 10 RODADAS DE 5 PERGUNTAS
========================================================= */

let indice = 0;
let pontos = 0;
let perguntas = [];

let bancoQuiz = [];
let rodadaQuiz = 0;

function embaralhar(lista) {
    const copia = [...lista];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

function iniciarQuiz() {
    /*
      Quando todas as perguntas forem utilizadas,
      o banco é embaralhado novamente.
    */

    if (bancoQuiz.length < 5) {
        bancoQuiz = embaralhar(QUIZ);
        rodadaQuiz = 0;
    }

    /*
      Retira cinco perguntas do banco.
      Assim, elas não se repetem nas próximas rodadas.
    */

    perguntas = bancoQuiz.splice(0, 5);

    rodadaQuiz++;

    indice = 0;
    pontos = 0;

    abrirModal("");
    mostrarPergunta();
}

function mostrarPergunta() {
    const pergunta = perguntas[indice];

    conteudo.innerHTML = `
        <h2 id="modalTitulo">Quiz da Reciclagem</h2>

        <p class="vazio">
            Quiz ${rodadaQuiz} de 10 · Pergunta ${indice + 1} de 5
        </p>

        <div class="progresso">
            <span style="width:${(indice / perguntas.length) * 100}%"></span>
        </div>

        <h3>${pergunta.p}</h3>

        <div id="opcoes">
            ${pergunta.o.map((opcao, i) => `
                <button class="opcao" type="button" data-i="${i}">
                    ${opcao}
                </button>
            `).join("")}
        </div>

        <div id="feedback"></div>
    `;

    conteudo.querySelectorAll(".opcao").forEach((botao) => {
        botao.addEventListener("click", () => {
            responder(Number(botao.dataset.i));
        });
    });
}

function responder(resposta) {
    const pergunta = perguntas[indice];
    const opcoes = conteudo.querySelectorAll(".opcao");

    opcoes.forEach((botao, i) => {
        botao.disabled = true;

        if (i === pergunta.c) {
            botao.classList.add("certa");
        } else if (i === resposta) {
            botao.classList.add("errada");
        }
    });

    if (resposta === pergunta.c) {
        pontos++;
    }

    const ultima = indice === perguntas.length - 1;

    $("#feedback").innerHTML = `
        <p class="explica">
            ${resposta === pergunta.c ? "✅ Correto! " : "❌ Não foi dessa vez! "}
            ${pergunta.e}
        </p>

        <div class="centro">
            <button class="btn" id="proxima" type="button">
                ${ultima ? "Ver resultado" : "Próxima"}
            </button>
        </div>
    `;

    $("#proxima").focus();

    $("#proxima").addEventListener("click", () => {
        indice++;

        if (ultima) {
            resultadoQuiz();
        } else {
            mostrarPergunta();
        }
    });
}

function resultadoQuiz() {
    const total = perguntas.length;

    let mensagem;

    if (pontos === total) {
        mensagem = "Excelente! Você acertou todas as perguntas! 🌍";
    } else if (pontos >= 3) {
        mensagem = "Muito bem! Você demonstrou bons conhecimentos! 🌱";
    } else {
        mensagem = "Continue aprendendo e tente novamente! ♻️";
    }

    const acabou = bancoQuiz.length === 0;

    conteudo.innerHTML = `
        <div class="centro">
            <h2 id="modalTitulo">Resultado do Quiz ${rodadaQuiz}</h2>

            <p class="placar">${pontos}/${total}</p>

            <p>${mensagem}</p>

            <p class="vazio" style="margin-top:12px">
                ${acabou
                    ? "Você concluiu as 10 rodadas e respondeu às 50 perguntas!"
                    : `${bancoQuiz.length} perguntas ainda disponíveis no banco.`
                }
            </p>

            <button class="btn" id="refazer" type="button">
                ${acabou ? "Iniciar novo ciclo" : "Próximo quiz"}
            </button>

            <button class="btn" id="sair" type="button">
                Fechar
            </button>
        </div>
    `;

    $("#refazer").addEventListener("click", iniciarQuiz);
    $("#sair").addEventListener("click", fecharModal);
}

$("#iniciarQuiz").addEventListener("click", iniciarQuiz);