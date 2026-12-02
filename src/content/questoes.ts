export interface Questao {
  id: number;
  pergunta: string;
  opcoes: string[];
  gabarito: number;
  explicacao?: string;
}

export const questoes: Questao[] = [
  // Capítulo I
  {
    id: 1,
    pergunta: "Qual das seguintes definições corresponde corretamente a uma espécie mineral?",
    opcoes: [
      "Agregado natural, coerente, multigranular de uma ou mais espécies minerais",
      "Sólido homogêneo, de ocorrência natural, geralmente inorgânico, com composição química definida e estrutura cristalina",
      "Substância inorgânica que não apresenta arranjo interno ordenado",
      "Material em estado de fusão encontrado em profundidade na crosta terrestre"
    ],
    gabarito: 1
  },
  {
    id: 2,
    pergunta: "Quais são os materiais de origem dos solos?",
    opcoes: [
      "Apenas rochas íntegras",
      "Rocha íntegra, produtos de alteração de rochas 'in situ' e sedimentos transportados",
      "Apenas sedimentos transportados",
      "Apenas produtos de alteração de rochas"
    ],
    gabarito: 1
  },
  {
    id: 3,
    pergunta: "Se uma amostra contém matéria orgânica como constituinte, ela deve ser classificada como:",
    opcoes: ["Mineral", "Mineraloide", "Rocha", "Substância amorfa"],
    gabarito: 2
  },
  {
    id: 4,
    pergunta: "Quais são os constituintes principais do granito?",
    opcoes: ["Calcita e dolomita", "Quartzo e feldspatos", "Quartzo, feldspatos e micas", "Apenas quartzo"],
    gabarito: 2
  },
  // Capítulo II
  {
    id: 5,
    pergunta: "O brilho semelhante ao de um metal é denominado:",
    opcoes: ["Vítreo", "Metálico", "Resinoso", "Perlaceo"],
    gabarito: 1
  },
  {
    id: 6,
    pergunta: "Na Escala de Mohs, qual mineral tem dureza 7?",
    opcoes: ["Talco", "Calcita", "Quartzo", "Diamante"],
    gabarito: 2
  },
  {
    id: 7,
    pergunta: "Um mineral que é riscado pela unha tem dureza:",
    opcoes: ["Alta", "Média", "Baixa", "Muito alta"],
    gabarito: 2
  },
  {
    id: 8,
    pergunta: "Qual mineral apresenta clivagem em 3 direções?",
    opcoes: ["Quartzo", "Feldspato", "Micas", "Calcita"],
    gabarito: 3
  },
  {
    id: 9,
    pergunta: "A fratura conchoidal é característica de qual mineral?",
    opcoes: ["Calcita", "Quartzo", "Turmalina", "Pirita"],
    gabarito: 1
  },
  {
    id: 10,
    pergunta: "Minerais que apresentam sempre a mesma cor dentro da espécie são chamados:",
    opcoes: ["Alocromáticos", "Idiocromáticos", "Cromáticos", "Policromáticos"],
    gabarito: 1
  },
  {
    id: 11,
    pergunta: "O que é traço de um mineral?",
    opcoes: ["A cor do mineral na fratura fresca", "A cor do pó fino do mineral", "A forma externa do mineral", "A dureza do mineral"],
    gabarito: 1
  },
  {
    id: 12,
    pergunta: "Qual mineral é fortemente magnético?",
    opcoes: ["Pirita", "Hematita", "Magnetita", "Quartzo"],
    gabarito: 2
  },
  {
    id: 13,
    pergunta: "A calcita em relação ao HCl diluído é:",
    opcoes: ["Insolúvel", "Pouco solúvel", "Solúvel com forte efervescência", "Não reage"],
    gabarito: 2
  },
  // Capítulo III
  {
    id: 14,
    pergunta: "Rochas ígneas são formadas a partir de:",
    opcoes: ["Intemperismo de rochas preexistentes", "Resfriamento e solidificação de magma", "Compactação de sedimentos", "Transformação por metamorfismo"],
    gabarito: 1
  },
  {
    id: 15,
    pergunta: "Qual é a diferença entre magma e lava?",
    opcoes: ["Magma é em superfície, lava em profundidade", "Magma é em profundidade, lava em superfície", "São sinônimos", "Magma é sedimentar, lava é ígnea"],
    gabarito: 1
  },
  {
    id: 16,
    pergunta: "Rochas com textura afanítica apresentam cristais:",
    opcoes: ["Maiores que 0,5mm", "Menores que 0,5mm", "Exatamente 0,5mm", "Maiores que 1mm"],
    gabarito: 1
  },
  {
    id: 17,
    pergunta: "Rochas leucocratas são aquelas onde predominam:",
    opcoes: ["Minerais escuros", "Minerais claros", "Minerais metálicos", "Matéria orgânica"],
    gabarito: 1
  },
  {
    id: 18,
    pergunta: "Se uma rocha tem quartzo e apenas um feldspato, esse feldspato é:",
    opcoes: ["Plagioclásio", "Ortoclásio", "Piroxênio", "Anfibólio"],
    gabarito: 1
  },
  {
    id: 19,
    pergunta: "Rochas ácidas apresentam teor de SiO₂:",
    opcoes: ["Menor que 52%", "Entre 52% e 65%", "Maior que 65%", "Exatamente 50%"],
    gabarito: 2
  },
  {
    id: 20,
    pergunta: "A estrutura vesicular é característica de:",
    opcoes: ["Resfriamento lento em profundidade", "Rápido resfriamento do magma em superfície", "Metamorfismo", "Intemperismo"],
    gabarito: 1
  },
  {
    id: 21,
    pergunta: "Rochas extrusivas apresentam geralmente:",
    opcoes: ["Textura fanerítica", "Textura afanítica", "Grandes cristais", "Estrutura granular bem desenvolvida"],
    gabarito: 1
  },
  {
    id: 22,
    pergunta: "O basalto é uma rocha:",
    opcoes: ["Ácida, intrusiva", "Básica, extrusiva", "Intermediária, plutônica", "Ácida, vulcânica"],
    gabarito: 1
  },
  // Capítulo IV
  {
    id: 23,
    pergunta: "As rochas sedimentares são formadas por processos:",
    opcoes: ["Endógenos (internos)", "Exógenos (superficiais)", "Metamórficos", "Magmáticos"],
    gabarito: 1
  },
  {
    id: 24,
    pergunta: "Quais são as 4 fases do ciclo sedimentar?",
    opcoes: ["Intemperismo, erosão, transporte, deposição", "Intemperismo, erosão e transporte, deposição, consolidação", "Erosão, transporte, deposição, metamorfismo", "Intemperismo, deposição, consolidação, metamorfismo"],
    gabarito: 1
  },
  {
    id: 25,
    pergunta: "Rochas clásticas são constituídas por:",
    opcoes: ["Apenas minerais", "Grânulos e cimento", "Apenas cimento", "Matéria orgânica"],
    gabarito: 1
  },
  {
    id: 26,
    pergunta: "Os arenitos são rochas clásticas:",
    opcoes: ["Rudáceas", "Arenosas", "Siltosas", "Argilosas"],
    gabarito: 1
  },
  {
    id: 27,
    pergunta: "O principal constituinte dos grânulos nas rochas sedimentares clásticas é:",
    opcoes: ["Feldspato", "Calcita", "Quartzo", "Mica"],
    gabarito: 2
  },
  {
    id: 28,
    pergunta: "Cor avermelhada a marrom no cimento indica presença de:",
    opcoes: ["Hematita", "Goethita", "Matéria orgânica", "Calcita"],
    gabarito: 0
  },
  {
    id: 29,
    pergunta: "Como distinguir argilito de silito?",
    opcoes: ["Pela cor", "Pela avidez pela água e ausência de atrito entre os dentes (argilito)", "Pela presença de quartzo", "Pela dureza"],
    gabarito: 1
  },
  {
    id: 30,
    pergunta: "O tilito é uma rocha de origem:",
    opcoes: ["Fluvial", "Eólica", "Glacial", "Marinha"],
    gabarito: 2
  },
  // Capítulo V
  {
    id: 31,
    pergunta: "O metamorfismo ocorre:",
    opcoes: ["Com fusão da rocha preexistente", "Sem fusão da rocha preexistente (fase sólida)", "Apenas em superfície", "Apenas em rochas sedimentares"],
    gabarito: 1
  },
  {
    id: 32,
    pergunta: "Quais são os três principais agentes do metamorfismo?",
    opcoes: ["Água, vento, gelo", "Temperatura, pressão, fluidos quimicamente ativos", "Calor, luz, eletricidade", "Intemperismo, erosão, transporte"],
    gabarito: 1
  },
  {
    id: 33,
    pergunta: "A pressão dirigida ('stress') produz estruturas:",
    opcoes: ["Granulares não orientadas", "Orientadas (xistosidade, gnaissificação)", "Vítreas", "Vesiculares"],
    gabarito: 1
  },
  {
    id: 34,
    pergunta: "O metamorfismo dinamotermal é caracterizado por:",
    opcoes: ["Predomínio de temperatura", "Predomínio de pressão dirigida", "Predomínio de pressão dirigida e temperatura elevada", "Apenas fluidos quimicamente ativos"],
    gabarito: 2
  },
  {
    id: 35,
    pergunta: "A clorita é um mineral típico de rochas:",
    opcoes: ["Ígneas", "Sedimentares", "Metamórficas", "Todas as anteriores"],
    gabarito: 2
  },
  {
    id: 36,
    pergunta: "A estrutura gnáissica é caracterizada por:",
    opcoes: ["Camadas alternadas de minerais equidimensionais e planares", "Apenas minerais equidimensionais", "Apenas minerais planares", "Estrutura vesicular"],
    gabarito: 0
  },
  {
    id: 37,
    pergunta: "A xistosidade é uma estrutura:",
    opcoes: ["Granular", "Vítrea", "Planar com fissilidade", "Amigdalóide"],
    gabarito: 2
  },
  {
    id: 38,
    pergunta: "A foliação difere da xistosidade por apresentar:",
    opcoes: ["Minerais de maior tamanho", "Minerais de tamanho reduzido (textura afanítica/subfanerética)", "Apenas quartzo", "Estrutura granular"],
    gabarito: 1
  },
  {
    id: 39,
    pergunta: "Os mármores são constituídos basicamente por:",
    opcoes: ["Quartzo e feldspato", "Calcita e dolomita", "Quartzo e argila", "Biotita e muscovita"],
    gabarito: 1
  },
  {
    id: 40,
    pergunta: "Qual das seguintes características NÃO é útil para identificar minerais?",
    opcoes: ["Brilho", "Dureza", "Clivagem", "Peso atômico"],
    gabarito: 3
  },
  {
    id: 41,
    pergunta: "Rochas com textura fanerítica são típicas de:",
    opcoes: ["Resfriamento rápido em superfície", "Resfriamento lento em profundidade", "Metamorfismo", "Intemperismo"],
    gabarito: 1
  },
  {
    id: 42,
    pergunta: "A presença de vesículas em uma rocha indica:",
    opcoes: ["Resfriamento lento", "Resfriamento rápido com escape de gases", "Metamorfismo de alta pressão", "Intemperismo químico"],
    gabarito: 1
  },
  {
    id: 43,
    pergunta: "Para distinguir um granito de um gnaisse, deve-se observar principalmente:",
    opcoes: ["A cor", "A estrutura (gnáissica vs granular)", "A composição mineralógica", "A dureza"],
    gabarito: 1
  },
  {
    id: 44,
    pergunta: "A seqüência correta de transformações no ciclo das rochas é:",
    opcoes: ["Ígnea → Sedimentar → Metamórfica → Ígnea", "Sedimentar → Ígnea → Metamórfica → Sedimentar", "Metamórfica → Ígnea → Sedimentar → Metamórfica", "Qualquer rocha pode originar as outras através de processos geológicos"],
    gabarito: 3
  },
  {
    id: 45,
    pergunta: "O que é intemperismo físico?",
    opcoes: ["Desagregação por processos físicos como diferenças de temperatura", "Desagregação por reações químicas", "Compactação de sedimentos", "Fusão de rochas"],
    gabarito: 0
  },
  {
    id: 46,
    pergunta: "O que é intemperismo químico?",
    opcoes: ["Desagregação por processos físicos", "Desagregação por reações químicas com soluções aquosas", "Compactação de sedimentos", "Fusão de rochas"],
    gabarito: 1
  },
  {
    id: 47,
    pergunta: "Como classificar as rochas clásticas pela granulação?",
    opcoes: ["Rudáceas (seixos), Arenosas (areia), Siltosas (silte), Argilosas (argila)", "Apenas por cor", "Apenas por composição", "Apenas por dureza"],
    gabarito: 0
  },
  {
    id: 48,
    pergunta: "O que indica cor amarelada no cimento?",
    opcoes: ["Hematita", "Goethita", "Matéria orgânica", "Calcita"],
    gabarito: 1
  },
  {
    id: 49,
    pergunta: "O que indica cor cinza escura a preta no cimento?",
    opcoes: ["Hematita", "Goethita", "Matéria orgânica", "Calcita"],
    gabarito: 2
  },
  {
    id: 50,
    pergunta: "Quais são os minerais típicos das rochas metamórficas?",
    opcoes: ["Quartzo e feldspato", "Clorita, sericita, epidoto", "Calcita e dolomita", "Pirita e hematita"],
    gabarito: 1
  }
];
