export interface Flashcard {
  id: number;
  category: string;
  question: string;
  answer: string;
}

export const flashcards: Flashcard[] = [
  // Capítulo I: Minerais e Rochas
  {
    id: 1,
    category: "Capítulo I: Minerais e Rochas",
    question: "O que é uma espécie mineral?",
    answer: "É um sólido homogêneo, de ocorrência natural, geralmente inorgânico, com composição química definida e uma estrutura cristalina (arranjo ordenado de cátions e ânions)."
  },
  {
    id: 2,
    category: "Capítulo I: Minerais e Rochas",
    question: "O que é uma rocha?",
    answer: "É um agregado natural, coerente, multigranular de uma ou mais espécies minerais. Pode conter matéria orgânica e matéria vítrea."
  },
  {
    id: 3,
    category: "Capítulo I: Minerais e Rochas",
    question: "Quais são os materiais de origem dos solos?",
    answer: "a) Rocha no estado íntegro (sem alteração); b) Produtos de alteração de rochas 'in situ'; c) Produtos (sedimentos) inconsolidados transportados e depositados."
  },
  {
    id: 4,
    category: "Capítulo I: Minerais e Rochas",
    question: "Como distinguir mineral de rocha pela matéria orgânica?",
    answer: "Se a amostra contiver matéria orgânica como constituinte, ela é considerada uma rocha. Matéria orgânica é reconhecida por cor escura, odor característico, suja os dedos e é combustível."
  },
  {
    id: 5,
    category: "Capítulo I: Minerais e Rochas",
    question: "O que é um mineraloide?",
    answer: "São substâncias inorgânicas que não apresentam um arranjo interno ordenado (amorfas). Exemplo: vidro vulcânico."
  },
  {
    id: 6,
    category: "Capítulo I: Minerais e Rochas",
    question: "Quais são os constituintes principais do granito?",
    answer: "Quartzo, Feldspatos e Micas."
  },
  {
    id: 7,
    category: "Capítulo I: Minerais e Rochas",
    question: "Quais são os constituintes principais do calcário?",
    answer: "Calcita e Dolomita."
  },
  {
    id: 8,
    category: "Capítulo I: Minerais e Rochas",
    question: "Quais são os constituintes principais do arenito?",
    answer: "Quartzo."
  },
  // Capítulo II: Propriedades Macroscópicas de Minerais
  {
    id: 9,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "O que é brilho de um mineral?",
    answer: "É a capacidade de reflexão da luz incidente sobre sua superfície."
  },
  {
    id: 10,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "Quais são os tipos de brilho metálico e não metálico?",
    answer: "Metálico (semelhante a metal - pirita, hematita). Não metálico: vítreo (vidro), sedoso (seda), resinoso (resina), perlaceo (pérola), micáceo (placas/escamas)."
  },
  {
    id: 11,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "O que é dureza de um mineral?",
    answer: "É a resistência que sua superfície oferece ao ser riscada, medida pela Escala de Mohs."
  },
  {
    id: 12,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "Quais são os minerais da Escala de Mohs e seus números?",
    answer: "1-Talco, 2-Gesso, 3-Calcita, 4-Fluorita, 5-Apatita, 6-Ortoclásio, 7-Quartzo, 8-Topázio, 9-Coríndon, 10-Diamante."
  },
  {
    id: 13,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "Como classificar a dureza na prática?",
    answer: "Baixa (riscados pela unha - 1-2), Média (não riscados pela unha, mas riscados pelo canivete - até 5-5,5), Alta (não riscados pelo canivete)."
  },
  {
    id: 14,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "O que é clivagem?",
    answer: "É a propriedade que apresentam muitos minerais de romperem com maior facilidade segundo determinados planos, paralelos a faces do cristal."
  },
  {
    id: 15,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "Quais são os tipos de clivagem?",
    answer: "3 direções (calcita, galena), 2 direções (feldspato), 1 direção (micas, talco), ausente (quartzo, turmalina)."
  },
  {
    id: 16,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "O que é fratura?",
    answer: "É o tipo de superfície não plana apresentada por um mineral após choque mecânico."
  },
  {
    id: 17,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "Quais são os tipos de fratura?",
    answer: "Conchoidal (concha profunda - quartzo), Sub-conchoidal (concha pouco profunda - aragonita), Irregular (sem forma definida - turmalina)."
  },
  {
    id: 18,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "O que é hábito de um mineral?",
    answer: "É a forma externa mais frequente de ocorrência de um mineral, dependente da forma e velocidade de crescimento."
  },
  {
    id: 19,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "O que são minerais idiocromáticos?",
    answer: "São aqueles que apresentam sempre a mesma cor dentro da espécie mineral, cor constante que depende da composição química. Ex: enxofre (amarelo), malaquita (verde)."
  },
  {
    id: 20,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "O que são minerais alocromáticos?",
    answer: "São aqueles que apresentam cor variável dentro da mesma espécie mineral em função de impurezas ou causas físicas. São incolores quando puros. Ex: quartzo, fluorita, turmalina."
  },
  {
    id: 21,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "O que é traço de um mineral?",
    answer: "É a cor do pó fino do mineral, normalmente constante ao contrário da cor do mineral. Obtido riscando-se uma placa de porcelana não polida."
  },
  {
    id: 22,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "Como classificar a solubilidade em relação ao HCl diluído?",
    answer: "Insolúveis (não reagem - quartzo, turmalina), Pouco solúveis (só com HCl aquecido ou pulverizado - dolomita), Solúveis (em condições normais com efervescência - calcita, aragonita)."
  },
  {
    id: 23,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "Quais são os minerais de brilho metálico importantes?",
    answer: "Pirita (FeS₂), Magnetita (Fe₃O₄), Hematita (Fe₂O₃)."
  },
  {
    id: 24,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "Qual é a característica distintiva da magnetita?",
    answer: "É fortemente magnética."
  },
  {
    id: 25,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "Qual é a característica distintiva da muscovita e biotita?",
    answer: "Apresentam placas elásticas e clivagem em 1 direção. Muscovita é incolor/pardacenta, biotita é preta/verde escuro."
  },
  {
    id: 26,
    category: "Capítulo II: Propriedades dos Minerais",
    question: "Como identificar calcita versus dolomita?",
    answer: "Calcita é altamente solúvel com forte efervescência em HCl diluído. Dolomita é pouco solúvel, com fraca reação a frio e efervescência em HCl aquecido ou quando pulverizada."
  },
  // Capítulo III: Rochas Ígneas
  {
    id: 27,
    category: "Capítulo III: Rochas Ígneas",
    question: "O que são rochas ígneas ou magmáticas?",
    answer: "São formadas a partir do resfriamento e solidificação de um magma."
  },
  {
    id: 28,
    category: "Capítulo III: Rochas Ígneas",
    question: "Qual é a diferença entre magma e lava?",
    answer: "Magma é material em estado de fusão em profundidade na crosta e manto. Lava é magma que extravasa na superfície terrestre."
  },
  {
    id: 29,
    category: "Capítulo III: Rochas Ígneas",
    question: "O que é textura afanítica?",
    answer: "Rocha de granulação muito fina onde os constituintes minerais são dificilmente identificados a olho nu (cristais < 0,5mm)."
  },
  {
    id: 30,
    category: "Capítulo III: Rochas Ígneas",
    question: "O que é textura fanerítica?",
    answer: "Rocha cujos minerais constituintes são identificados e distinguidos a olho nu (cristais > 0,5mm)."
  },
  {
    id: 31,
    category: "Capítulo III: Rochas Ígneas",
    question: "O que são rochas leucocratas?",
    answer: "Rochas onde predominam minerais claros (quartzo, feldspatos, muscovita). Tonalidade clara."
  },
  {
    id: 32,
    category: "Capítulo III: Rochas Ígneas",
    question: "O que são rochas melanocratas?",
    answer: "Rochas onde predominam minerais escuros (piroxênios, biotita, anfibólios). Tonalidade escura."
  },
  {
    id: 33,
    category: "Capítulo III: Rochas Ígneas",
    question: "Como distinguir ortoclásio de plagioclásio?",
    answer: "Ortoclásio sempre aparece associado ao quartzo. Se tem quartzo e só um feldspato, é ortoclásio. Se tem dois feldspatos, o róseo é ortoclásio. Se tem feldspato sem quartzo, é plagioclásio."
  },
  {
    id: 34,
    category: "Capítulo III: Rochas Ígneas",
    question: "O que são rochas ácidas quanto ao teor de sílica?",
    answer: "Rochas com teor de SiO₂ > 65%, com conteúdo de quartzo médio a alto (> 10%)."
  },
  {
    id: 35,
    category: "Capítulo III: Rochas Ígneas",
    question: "O que são rochas básicas quanto ao teor de sílica?",
    answer: "Rochas com teor de SiO₂ < 52%, sem quartzo."
  },
  {
    id: 36,
    category: "Capítulo III: Rochas Ígneas",
    question: "O que é estrutura vesicular?",
    answer: "Quando a rocha apresenta grande número de pequenas cavidades (vacúolos ou vesículas) formadas durante rápido resfriamento do magma."
  },
  {
    id: 37,
    category: "Capítulo III: Rochas Ígneas",
    question: "O que é estrutura amigdalóide?",
    answer: "É a estrutura vesicular cujas vesículas estão parcial ou totalmente preenchidas por minerais (quartzo, zeólitas, calcita, dolomita, calcedônea)."
  },
  {
    id: 38,
    category: "Capítulo III: Rochas Ígneas",
    question: "Qual é a diferença entre rochas extrusivas e intrusivas?",
    answer: "Extrusivas/vulcânicas: formadas em superfície, resfriamento rápido, textura afanítica. Intrusivas: formadas em profundidade, resfriamento lento, textura fanerítica."
  },
  {
    id: 39,
    category: "Capítulo III: Rochas Ígneas",
    question: "O que é uma rocha pegmatítica?",
    answer: "Rocha caracterizada pela presença de grandes cristais (1, 2, 5cm ou mais), sem desenvolvimento preferencial."
  },
  {
    id: 40,
    category: "Capítulo III: Rochas Ígneas",
    question: "Quais são os principais minerais felsicos?",
    answer: "Quartzo e feldspatos (ortoclásio e plagioclásio)."
  },
  {
    id: 41,
    category: "Capítulo III: Rochas Ígneas",
    question: "Quais são os principais minerais máficos?",
    answer: "Biotita, piroxênios e anfibólios."
  },
  // Capítulo IV: Rochas Sedimentares
  {
    id: 42,
    category: "Capítulo IV: Rochas Sedimentares",
    question: "O que são rochas sedimentares?",
    answer: "São formadas a partir da consolidação de material originado por processos que atuam na superfície da Terra (processos exógenos)."
  },
  {
    id: 43,
    category: "Capítulo IV: Rochas Sedimentares",
    question: "Quais são as 4 fases do ciclo sedimentar?",
    answer: "Intemperismo, Erosão e Transporte, Deposição, Consolidação."
  },
  {
    id: 44,
    category: "Capítulo IV: Rochas Sedimentares",
    question: "O que é intemperismo físico?",
    answer: "É a 'quebra' ou desagregação das rochas por processos físicos, como diferenças bruscas de temperatura."
  },
  {
    id: 45,
    category: "Capítulo IV: Rochas Sedimentares",
    question: "O que é intemperismo químico?",
    answer: "É a desagregação ocorrida em função de reações químicas entre as rochas e soluções aquosas diversas."
  },
  {
    id: 46,
    category: "Capítulo IV: Rochas Sedimentares",
    question: "O que são rochas clásticas ou mecânicas?",
    answer: "Rochas constituídas por grânulos e cimento, formadas por fragmentos de outras rochas."
  },
  {
    id: 47,
    category: "Capítulo IV: Rochas Sedimentares",
    question: "Como classificar as rochas clásticas pela granulação?",
    answer: "Rudáceas (areia com seixos/cascalhos - conglomerados), Arenosas (areia - arenitos), Siltosas (silte - silitos), Argilosas (argila - argilitos)."
  },
  {
    id: 48,
    category: "Capítulo IV: Rochas Sedimentares",
    question: "Qual é o principal constituinte dos grânulos nas rochas sedimentares clásticas?",
    answer: "O quartzo, devido à sua abundância na crosta terrestre e resistência aos processos de intemperismo."
  },
  {
    id: 49,
    category: "Capítulo IV: Rochas Sedimentares",
    question: "O que indica cor avermelhada a marrom no cimento?",
    answer: "Presença de hematita (Fe₂O₃)."
  },
  {
    id: 50,
    category: "Capítulo IV: Rochas Sedimentares",
    question: "O que indica cor amarelada no cimento?",
    answer: "Presença de goethita (FeOOH)."
  },
  {
    id: 51,
    category: "Capítulo IV: Rochas Sedimentares",
    question: "O que indica cor cinza escura a preta no cimento?",
    answer: "Presença de matéria orgânica."
  },
  {
    id: 52,
    category: "Capítulo IV: Rochas Sedimentares",
    question: "Como distinguir argilito de silito?",
    answer: "Argilito distingue-se pela avidez pela água, cheiro úmido e não tem atrito quando colocado entre os dentes. Silito sente-se grãos de quartzo entre os dentes."
  },
  {
    id: 53,
    category: "Capítulo IV: Rochas Sedimentares",
    question: "O que é um tilito?",
    answer: "Rocha clástica rudácea de origem glacial, com fragmentos de variadas litologias e tamanhos, cimentados por sílica e/ou carbonatos."
  },
  {
    id: 54,
    category: "Capítulo IV: Rochas Sedimentares",
    question: "O que é um folhelho carbonoso/betuminoso?",
    answer: "Rocha clástica e orgânica siltosa, estratificada em folha, com quartzo e matéria orgânica, odor de óleo, pode ocorrer cristais de pirita."
  },
  // Capítulo V: Rochas Metamórficas
  {
    id: 55,
    category: "Capítulo V: Rochas Metamórficas",
    question: "O que são rochas metamórficas?",
    answer: "Rochas originadas a partir de transformações de rochas preexistentes sob novas condições de temperatura, pressão, presença de agentes voláteis ou fortes atritos."
  },
  {
    id: 56,
    category: "Capítulo V: Rochas Metamórficas",
    question: "O que é metamorfismo?",
    answer: "Conjunto de fenômenos que leva a transformações de rochas, modificando texturas, estruturas e mineralogia, sem fusão da rocha preexistente (fase sólida)."
  },
  {
    id: 57,
    category: "Capítulo V: Rochas Metamórficas",
    question: "Quais são os três principais agentes do metamorfismo?",
    answer: "Temperatura, pressão e fluidos quimicamente ativos."
  },
  {
    id: 58,
    category: "Capítulo V: Rochas Metamórficas",
    question: "Quais são as fontes de calor no metamorfismo?",
    answer: "Grau geotérmico (aumento de temperatura com profundidade), calor radioativo, efeito de pressão (atrito), intrusão de corpos magmáticos."
  },
  {
    id: 59,
    category: "Capítulo V: Rochas Metamórficas",
    question: "Qual é a diferença entre pressão uniforme e dirigida?",
    answer: "Uniforme (hidrostática) produz texturas granulares e minerais de maior densidade. Dirigida ('stress') produz estruturas orientadas (xistosidade, gnaissificação)."
  },
  {
    id: 60,
    category: "Capítulo V: Rochas Metamórficas",
    question: "O que é metamorfismo termal?",
    answer: "Processo onde o principal agente é a temperatura (> 200°C). Inclui pirometamorfismo (contato imediato) e metamorfismo de contato."
  },
  {
    id: 61,
    category: "Capítulo V: Rochas Metamórficas",
    question: "O que é metamorfismo dinamotermal?",
    answer: "Predomínio de pressão dirigida e temperatura elevada. Ocorre em profundidade. Exemplos: xistos, gnáisses."
  },
  {
    id: 62,
    category: "Capítulo V: Rochas Metamórficas",
    question: "O que é metamorfismo cataclástico?",
    answer: "Predomínio de pressão dirigida, rochas fraturadas. Típico de zonas de falhamentos."
  },
  {
    id: 63,
    category: "Capítulo V: Rochas Metamórficas",
    question: "Quais são os minerais típicos das rochas metamórficas?",
    answer: "Clorita (mica verde), Sericita (mica prateada/esverdeada), Epidoto, e outros como zirconita, estaurolita, granada."
  },
  {
    id: 64,
    category: "Capítulo V: Rochas Metamórficas",
    question: "O que é estrutura gnáissica?",
    answer: "Camadas alternadas ricas em minerais equidimensionais (quartzo, feldspato) e planares (biotita). Estrutura planar denominada gnaissificação."
  },
  {
    id: 65,
    category: "Capítulo V: Rochas Metamórficas",
    question: "O que é xistosidade?",
    answer: "Estrutura característica com aspecto planar e fissilidade ao longo de planos paralelos, refletindo acentuada deformação e recristalização."
  },
  {
    id: 66,
    category: "Capítulo V: Rochas Metamórficas",
    question: "O que é foliação?",
    answer: "Estrutura planar onde a orientação é basicamente devida à ação tectônica, com minerais de tamanho reduzido (textura afanítica/subfanerética). Ex: filitos, ardósias."
  },
  {
    id: 67,
    category: "Capítulo V: Rochas Metamórficas",
    question: "O que é um migmatito?",
    answer: "Rocha com gnaissificação muito deformada e concentrações irregulares de neossoma (material claro granítico) e paleossoma (material escuro)."
  },
  {
    id: 68,
    category: "Capítulo V: Rochas Metamórficas",
    question: "Quais são as principais rochas metamórficas?",
    answer: "Gnáisses, xistos, filitos, quartzitos, mármores e ardósias."
  },
  {
    id: 69,
    category: "Capítulo V: Rochas Metamórficas",
    question: "Qual é a composição dos mármores?",
    answer: "Basicamente calcita e dolomita."
  },
  {
    id: 70,
    category: "Capítulo V: Rochas Metamórficas",
    question: "Qual é a composição das ardósias?",
    answer: "Quartzo e argila vitrificada."
  }
];

export const categories = Array.from(new Set(flashcards.map(f => f.category)));
