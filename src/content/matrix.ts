// Matriz comparativa: Quadro 2 da apostila + slides de classificação e magmas.
export interface IgneousRock {
  name: string;
  coloracao: "Leucocrata" | "Mesocrata" | "Melanocrata" | "Leuco a mesocrata";
  textura: "Fanerítica" | "Afanítica" | "Subfanerítica";
  minerais: string;
  estrutura: string;
  silica: "Ácida" | "Intermediária" | "Básica";
  jazimento: "Intrusivo" | "Intrusivo hipoabissal" | "Extrusivo";
  obs: string;
}

export const igneousRocks: IgneousRock[] = [
  { name: "Granito róseo", coloracao: "Leucocrata", textura: "Fanerítica", minerais: "Ortoclásio, quartzo, biotita", estrutura: "Granular (média)", silica: "Ácida", jazimento: "Intrusivo", obs: "Rocha com pouca biotita" },
  { name: "Granito cinza / pórfiro", coloracao: "Leuco a mesocrata", textura: "Fanerítica", minerais: "Ortoclásio, quartzo, biotita", estrutura: "Granular / porfirítica", silica: "Ácida", jazimento: "Intrusivo", obs: "—" },
  { name: "Granito a 2 feldspatos porfirítico", coloracao: "Leuco a mesocrata", textura: "Fanerítica", minerais: "Ortoclásio, plagioclásio, quartzo, biotita", estrutura: "Porfirítica", silica: "Ácida", jazimento: "Intrusivo", obs: "Ortoclásio pardacento e quartzo amarelado" },
  { name: "Pegmatito", coloracao: "Leuco a mesocrata", textura: "Fanerítica", minerais: "Ortoclásio, quartzo, turmalina", estrutura: "Pegmatítica", silica: "Ácida", jazimento: "Intrusivo", obs: "Maior granulação; cristais gigantes" },
  { name: "Sienito", coloracao: "Mesocrata", textura: "Fanerítica", minerais: "Ortoclásio, piroxênio, quartzo", estrutura: "Granular", silica: "Intermediária", jazimento: "Intrusivo", obs: "Feldspato associado ao quartzo = ortoclásio" },
  { name: "Vidro vulcânico", coloracao: "Melanocrata", textura: "Afanítica", minerais: "Matéria vítrea", estrutura: "Vítrea", silica: "Ácida", jazimento: "Extrusivo", obs: "Fraturas conchoidais marcantes" },
  { name: "Vitrófiro", coloracao: "Melanocrata", textura: "Afanítica", minerais: "Matéria vítrea", estrutura: "Vítrea", silica: "Ácida", jazimento: "Extrusivo", obs: "Fraturas conchoidais e microvesículas" },
  { name: "Basalto", coloracao: "Melanocrata", textura: "Afanítica", minerais: "Plagioclásio, piroxênio", estrutura: "Maciça", silica: "Básica", jazimento: "Extrusivo", obs: "Impossível ver os minerais a olho nu" },
  { name: "Basalto vesicular", coloracao: "Melanocrata", textura: "Afanítica", minerais: "Plagioclásio, piroxênio", estrutura: "Vesicular", silica: "Básica", jazimento: "Extrusivo", obs: "Algumas vesículas preenchidas por Qz, D, C, Z" },
  { name: "Basalto amigdaloidal", coloracao: "Melanocrata", textura: "Afanítica", minerais: "Plagioclásio, piroxênio", estrutura: "Amigdaloide", silica: "Básica", jazimento: "Extrusivo", obs: "A maioria das vesículas preenchidas" },
  { name: "Diabásio", coloracao: "Melanocrata", textura: "Subfanerítica", minerais: "Plagioclásio, piroxênio", estrutura: "Granular (fina a média)", silica: "Básica", jazimento: "Intrusivo hipoabissal", obs: "Alguns plagioclásios podem ser reconhecidos" },
  { name: "Gabro", coloracao: "Melanocrata", textura: "Fanerítica", minerais: "Plagioclásio, piroxênio", estrutura: "Granular (média)", silica: "Básica", jazimento: "Intrusivo", obs: "Ripas de plagioclásio cinza na massa escura do piroxênio" },
];

export const magmaRows = [
  { magma: "Basáltico", viscosidade: "Baixa (muito fluido)", silica: "50%", ocorrencia: "80%", gases: "Pequena quantidade", vulcanica: "Basalto", plutonica: "Gabro", cor: "Melanocrata (máfico)" },
  { magma: "Andesítico", viscosidade: "Média", silica: "60%", ocorrencia: "10%", gases: "Bastantes gases", vulcanica: "Andesito", plutonica: "Diorito", cor: "Mesocrata" },
  { magma: "Riolítico", viscosidade: "Alta (muito pastoso)", silica: "70%", ocorrencia: "10%", gases: "Grande quantidade", vulcanica: "Riolito", plutonica: "Granito", cor: "Leucocrata (félsico)" },
];

export const extrusiveVsIntrusive = [
  { criterio: "Onde resfria", extrusiva: "Na superfície (sobre a crosta)", intrusiva: "Dentro da crosta" },
  { criterio: "Outros nomes", extrusiva: "Efusivas, vulcânicas", intrusiva: "Plutônicas/abissais e hipoabissais" },
  { criterio: "Velocidade de esfriamento", extrusiva: "Rápida", intrusiva: "Lenta (plutônicas); mais rápida nas hipoabissais" },
  { criterio: "Tamanho dos minerais", extrusiva: "Afanítica (< 0,5 mm)", intrusiva: "Fanerítica (> 0,5 mm)" },
  { criterio: "Estruturas típicas", extrusiva: "Vítrea, maciça, vesicular", intrusiva: "Granulares finas/médias (hipoabissais); bem desenvolvidas (plutônicas)" },
  { criterio: "Formas de ocorrência", extrusiva: "Derrames, vulcanismos, depósitos piroclásticos", intrusiva: "Batólitos, stocks (plutônicas); diques, sills, lacólitos (hipoabissais)" },
  { criterio: "Exemplo do quadro da aula", extrusiva: "Basálticas", intrusiva: "Graníticas" },
];

export const rockTypes = [
  { criterio: "Processo formador", ignea: "Resfriamento e solidificação do magma", sedimentar: "Consolidação de material de rochas pré-existentes (processos exógenos)", metamorfica: "Transformação de rochas pré-existentes na fase sólida" },
  { criterio: "Agentes", ignea: "Calor do magma / resfriamento", sedimentar: "Água, vento e gelo", metamorfica: "Temperatura, pressão e fluidos" },
  { criterio: "Exemplos", ignea: "Granito, basalto, gabro", sedimentar: "Arenito, argilito, calcário", metamorfica: "Gnaisse, xisto, mármore, quartzito" },
];
