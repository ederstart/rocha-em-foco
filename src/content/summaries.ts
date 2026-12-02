// Resumos organizados por capítulo da apostila, complementados pelos slides.
export interface Summary {
  id: string;
  title: string;
  source: string;
  sections: { heading: string; points: string[] }[];
}

export const summaries: Summary[] = [
  {
    id: "minerais",
    title: "Minerais e rochas: conceitos",
    source: "Apostila cap. I e II · slides de mineralogia",
    sections: [
      { heading: "Definições", points: [
        "Espécie mineral: sólido homogêneo, de ocorrência natural, geralmente inorgânico, com composição química definida e estrutura cristalina. Ex.: hematita, calcita, diamante.",
        "Mineraloide: substância inorgânica sem arranjo interno ordenado. Ex.: vidro vulcânico (nos slides: obsidiana e carvão mineral).",
        "Rocha: agregado natural, coerente, multigranular de uma ou mais espécies minerais; pode conter matéria orgânica e vítrea. Ex.: granito (quartzo, feldspatos, micas), calcário (calcita e dolomita), arenito (quartzo).",
        "Slide: só a água e o mercúrio são minerais em estado líquido nas CNTP.",
      ]},
      { heading: "Mineral ou rocha? (critérios)", points: [
        "Forma externa: forma poliédrica, mesmo imperfeita → mineral.",
        "Matéria orgânica presente → rocha.",
        "Mais de um constituinte → rocha (cuidado com impurezas e inclusões, que continuam sendo mineral).",
        "Homogeneidade: reflexões de luz com orientações diferentes → rocha; uma única parte → mineral.",
      ]},
      { heading: "Propriedades macroscópicas", points: [
        "Brilho: metálico (pirita, hematita) ou não metálico — vítreo (quartzo), sedoso (gipso), resinoso (enxofre), perláceo (talco), micáceo (muscovita, biotita).",
        "Dureza (Mohs, 1824): escala não linear e adimensional. Unha ≈ 2,8–2,9; canivete ≈ 5,5. Baixa: riscado pela unha; média: só pelo canivete; alta: não riscado pelo canivete.",
        "Clivagem: 3 direções (calcita, galena), 2 (feldspato), 1 (micas, talco), ausente (quartzo, turmalina).",
        "Fratura: conchoidal (quartzo), subconchoidal (aragonita), irregular (turmalina).",
        "Cor: idiocromáticos têm cor constante (enxofre amarelo, malaquita verde, azurita azul); alocromáticos variam por impurezas (fluorita, turmalina, berilo, quartzo).",
        "Traço: cor do pó fino, obtida riscando porcelana não polida; normalmente constante.",
        "Solubilidade em HCl diluído: insolúveis (quartzo, turmalina), pouco solúveis (dolomita), solúveis com efervescência (calcita, aragonita).",
        "Slide polimorfismo: diamante e grafite são carbono puro com estruturas diferentes — o diamante é o mais duro, a grafite é macia.",
      ]},
    ],
  },
  {
    id: "igneas",
    title: "Rochas ígneas (magmáticas)",
    source: "Apostila cap. III · slides de vulcanismo e magmas",
    sections: [
      { heading: "Origem", points: [
        "Formadas pelo resfriamento e solidificação de um magma, material em fusão em diferentes profundidades da crosta e do manto, em geral numa câmara magmática.",
        "O magma tem predomínio de silicatos, seguidos de óxidos e voláteis (água é o mais importante). Na superfície, chama-se lava.",
      ]},
      { heading: "Modo de jazimento (onde resfria)", points: [
        "Extrusivas, efusivas ou vulcânicas: na superfície; resfriamento rápido; textura afanítica; estruturas vítrea, maciça e vesicular.",
        "Intrusivas hipoabissais: pequenas e médias profundidades; estruturas granulares finas e médias (slides: diques, sills e lacólitos).",
        "Intrusivas plutônicas (abissais): grandes profundidades, ascensão lenta; estruturas granulares bem desenvolvidas, textura fanerítica (slides: batólitos e stocks).",
        "Manifestações extrusivas (slide): derrames, vulcanismos e depósitos piroclásticos.",
      ]},
      { heading: "Propriedades para identificar", points: [
        "Textura: afanítica (< 0,5 mm) ou fanerítica (> 0,5 mm).",
        "Índice de coloração: leucocrata (minerais claros: quartzo, feldspatos, muscovita), mesocrata (proporções similares), melanocrata (escuros: piroxênios, biotita, anfibólios).",
        "Teor de sílica: ácida > 65% (quartzo > 10%), intermediária 52–65% (quartzo < 5%), básica < 52% (sem quartzo).",
        "Estruturas: vítrea, maciça, granular fina, granular fanerítica, porfirítica (fenocristais), pegmatítica, vesicular, amigdaloide (vesículas preenchidas).",
      ]},
      { heading: "Feldspatos e quartzo na rocha", points: [
        "Quartzo + um só feldspato → o feldspato é ortoclásio.",
        "Dois feldspatos → o róseo é ortoclásio; o branco/cinza/esverdeado é plagioclásio.",
        "Feldspato sem quartzo → sempre plagioclásio.",
        "O quartzo é o último a cristalizar: ocupa os interstícios, sem forma definida (anhedral).",
      ]},
      { heading: "Magmas (slides)", points: [
        "Basáltico: baixa viscosidade (muito fluido), 50% sílica, 80% de ocorrência → gabro e basalto.",
        "Andesítico: viscosidade média, 60% sílica, 10% → diorito e andesito.",
        "Riolítico: alta viscosidade (muito pastoso), 70% sílica, 10%, muito gás dissolvido → granito e riolito.",
      ]},
    ],
  },
  {
    id: "sedimentares",
    title: "Rochas sedimentares",
    source: "Apostila cap. IV · slides de sedimentares",
    sections: [
      { heading: "Ciclo sedimentar", points: [
        "4 fases: intemperismo, erosão e transporte, deposição e consolidação.",
        "Intemperismo físico (quebra, ex.: variações bruscas de temperatura) e químico (reações com soluções aquosas).",
        "Principais agentes: água, vento e gelo.",
        "Cobrem 75% da superfície da Terra e formam a maioria dos solos.",
      ]},
      { heading: "Classificação", points: [
        "Clásticas ou mecânicas: rudáceas (conglomerados, tilitos), arenosas (arenitos), siltosas (siltitos), argilosas (argilitos).",
        "Químicas: textura fina; calcários calcíticos ou dolomíticos, rochas silicosas e ferruginosas.",
        "Organógenas: restos de organismos — diatomitos, recifes de corais, carvão.",
        "Slides: detríticas e não detríticas (quimiogênicas e biogênicas); evaporitos precipitam carbonatos, sulfatos, halita e sais de K e Mg conforme a evaporação.",
      ]},
      { heading: "Cor do cimento", points: [
        "Avermelhada a marrom → hematita; amarelada → goethita; cinza escura a preta → matéria orgânica.",
        "Clara: solúvel → calcita; pouco solúvel → dolomita; insolúvel e coesão forte → sílica; insolúvel e coesão fraca (cheiro de barro) → argila.",
      ]},
    ],
  },
  {
    id: "metamorficas",
    title: "Rochas metamórficas",
    source: "Apostila cap. V · slides de metamorfismo",
    sections: [
      { heading: "Metamorfismo", points: [
        "Transforma rochas pré-existentes sem fusão (fase sólida), mudando texturas, estruturas e não obrigatoriamente a mineralogia.",
        "Agentes: temperatura, pressão e fluidos quimicamente ativos (slides acrescentam o tempo).",
        "Grau geotérmico: em média 1 °C a cada 33 m.",
        "Pressão uniforme → texturas granulares e minerais mais densos; pressão dirigida → estruturas orientadas (xistosidade, gnaissificação).",
      ]},
      { heading: "Tipos", points: [
        "Apostila: termal (> 200 °C; inclui contato e hidrotermal), dinamotermal (pressão dirigida + temperatura: xistos, gnaisses) e cataclástico (pressão dirigida, zonas de falha).",
        "Slides: regional, contato, hidrotermal, soterramento (T < 300 °C), impacto e deformacional.",
      ]},
      { heading: "Rochas", points: [
        "Gnaisses, xistos, filitos e quartzitos têm basicamente quartzo, feldspatos e micas em proporções diferentes.",
        "Mármore: calcita e dolomita. Ardósia: quartzo e argila.",
        "Minerais típicos: clorita (mica verde), sericita, epidoto, granada, estaurolita.",
        "Intensidade (slide): ardósia → filito → xisto → gnaisse → migmatito, com cristais e foliação cada vez maiores.",
      ]},
    ],
  },
];
