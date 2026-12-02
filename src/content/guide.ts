// Guia rápido: os tópicos anotados pelo aluno, cada um com a resposta tirada da apostila ou dos slides.
export interface GuideItem {
  topic: string;
  answer: string;
  source: string;
}

export const guide: GuideItem[] = [
  { topic: "Processo formador", answer: "Rochas ígneas ou magmáticas são formadas a partir do resfriamento e solidificação de um magma. Quando o magma extravasa na superfície é chamado de lava.", source: "Apostila 3.1 · quadro da aula" },
  { topic: "Plutônicas ou vulcânicas", answer: "Vulcânicas (extrusivas/efusivas): o magma resfria na superfície, \"sobre a crosta\". Plutônicas (intrusivas): o magma resfria em grandes profundidades, \"dentro da crosta\". Entre as duas, as hipoabissais se formam em pequenas e médias profundidades.", source: "Apostila 3.2.6 · slides Rochas ígneas intrusivas" },
  { topic: "Basálticas ou graníticas", answer: "No quadro da aula: extrusivas → vulcânicas → basálticas; intrusivas → plutônicas → graníticas. O basalto é extrusivo, afanítico, melanocrata e básico; o granito é intrusivo, fanerítico, leucocrata e ácido.", source: "Quadro da aula · Apostila Quadro 2" },
  { topic: "Graníticas", answer: "Granito: leucocrata, fanerítico, com ortoclásio, quartzo e biotita, estrutura granular, ácido (SiO₂ > 65%), intrusivo. Vem do magma riolítico (~70% de SiO₂), que também forma o riolito na superfície.", source: "Apostila Quadro 2 · slide Magma e rochas derivadas" },
  { topic: "Tipo de rochas", answer: "Ígneas (resfriamento do magma), sedimentares (consolidação de material de rochas pré-existentes por intemperismo, erosão/transporte, deposição e consolidação) e metamórficas (transformação de rochas pré-existentes no estado sólido, por temperatura, pressão e fluidos).", source: "Apostila caps. III, IV e V" },
  { topic: "Tamanho dos minerais", answer: "É a granulação ou textura. Afanítica: cristais menores que 0,5 mm, difíceis de ver a olho nu. Fanerítica: cristais maiores que 0,5 mm, visíveis a olho nu. Pegmatítica: cristais de 1, 2, 5 cm ou mais.", source: "Apostila 3.2.1 e 3.2.5" },
  { topic: "Esfriamento", answer: "Na superfície o magma resfria rapidamente e não há tempo para os cristais crescerem → textura afanítica (vulcânicas). Em profundidade o resfriamento é lento → cristais grandes, textura fanerítica (plutônicas). Nas hipoabissais o resfriamento é mais rápido que nas plutônicas.", source: "Apostila 3.2.6 · slide Rochas ígneas intrusivas" },
  { topic: "Silício, alumínio e oxigênio", answer: "O magma é constituído principalmente por silicatos, seguidos de óxidos e voláteis (a água é o mais importante). Nos gráficos da aula, o SiO₂ é a maior fatia dos três magmas, seguido de Al₂O₃.", source: "Apostila 3.1 · slide Magma e rochas derivadas" },
  { topic: "Mais sílica → mais claro e mais viscoso", answer: "Magma basáltico: 50% de sílica, baixa viscosidade (muito fluido). Andesítico: 60%, média. Riolítico: 70%, alta viscosidade (muito pastoso). Rochas ácidas (mais sílica, mais quartzo) são leucocratas (claras); as básicas são melanocratas (escuras).", source: "Slide Tipos de Magmas · slide Classificação segundo a composição" },
];

export const guideNumbers: { label: string; value: string }[] = [
  { label: "Limite afanítica / fanerítica", value: "0,5 mm" },
  { label: "Ácida", value: "SiO₂ > 65%" },
  { label: "Intermediária", value: "52–65%" },
  { label: "Básica", value: "SiO₂ < 52%" },
  { label: "Magma basáltico", value: "50% sílica · 80% ocorrência" },
  { label: "Magma andesítico", value: "60% sílica · 10%" },
  { label: "Magma riolítico", value: "70% sílica · 10%" },
  { label: "Sedimentares na superfície", value: "75% da Terra" },
];
