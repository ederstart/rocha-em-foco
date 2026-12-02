// Atlas visual: fotos das aulas recortadas no slide. Legendas transcritas dos próprios slides.
const pointers = import.meta.glob<{ url: string }>("../assets/aulas/*.asset.json", {
  eager: true,
  import: "default",
});

function img(n: number): string {
  const key = `../assets/aulas/aula_${String(n).padStart(3, "0")}.webp.asset.json`;
  return pointers[key]?.url ?? "";
}

export type AtlasTopic = "Ígneas" | "Sedimentares" | "Metamórficas" | "Minerais" | "Falhas";

export interface AtlasItem {
  n: number;
  title: string;
  topic: AtlasTopic;
  caption: string;
  src: string;
}

const raw: Omit<AtlasItem, "src">[] = [
  { n: 74, topic: "Ígneas", title: "Quadro da aula: ambiente geológico", caption: "Ígneas/Magmáticas — processo formador. Extrusivas (sobre a crosta) → Vulcânicas → Basálticas. Intrusivas (dentro da crosta) → Plutônicas → Graníticas." },
  { n: 76, topic: "Ígneas", title: "Classificação pela forma de ocorrência", caption: "Rochas extrusivas: resultantes do resfriamento das lavas em contato com a atmosfera. Rochas intrusivas: resultantes do resfriamento do magma em contato com outras rochas." },
  { n: 73, topic: "Ígneas", title: "Rochas extrusivas", caption: "Só ocorrem quando o magma mais fluido (lava) chega à superfície. Derrames: lava flui por fendas em grandes extensões. Vulcanismos: lava flui por canais formando cones. Depósitos piroclásticos: explosões em vulcões obstruídos." },
  { n: 72, topic: "Ígneas", title: "Rochas ígneas intrusivas", caption: "Plutônicas ou abissais: magma resfria em grandes profundidades, por ascensão lenta (batólitos e stocks). Hipoabissais: profundidades menores, resfriamento mais rápido (diques, sills e lacólitos)." },
  { n: 71, topic: "Ígneas", title: "Vulcanismo e plutonismo", caption: "Fluxo de lava, cone vulcânico de material piroclástico, neck vulcânico, lacólito, sill, dique, conduto e batólito." },
  { n: 8, topic: "Ígneas", title: "Vulcanismo", caption: "Cinzas vulcânicas, lava, fissura, dique ou filão de magma, lacólito, sill (deposição do magma entre camadas de rocha) e câmara magmática." },
  { n: 69, topic: "Ígneas", title: "Classificação segundo a composição", caption: "Leucocrata (riolito/granito), mesocrata (traquito/sienito, andesito/diorito), melanocrata (basalto/gabro), holomelanocrata (komatito/peridotito). Eixo: percentagem de sílica de 70 a 40 — rochas ácidas, intermediárias, básicas e ultrabásicas." },
  { n: 77, topic: "Ígneas", title: "Tipos de magmas", caption: "Basáltico: viscosidade baixa (muito fluido), 50% de sílica, 80% de ocorrência. Andesítico: média, 60%, 10%. Riolítico: alta (muito pastoso), 70%, 10%." },
  { n: 78, topic: "Ígneas", title: "Magma e rochas derivadas", caption: "Basáltico: ~50% SiO₂, pouco gás → gabro e basalto. Andesítico: ~60% SiO₂, bastante gás → diorito e andesito. Riolítico: ~70% SiO₂, muito gás → granito e riolito." },
  { n: 81, topic: "Ígneas", title: "Magmas e rochas ígneas", caption: "Piroclastos (cinza vulcânica, pomito), rochas extrusivas (basalto máfico, riolito félsico), rochas intrusivas (gabro, granito) e pórfiro com fenocristais." },
  { n: 79, topic: "Ígneas", title: "Classificação das rochas", caption: "Exemplos mostrados: arenito, argilito, basalto, xisto, granito, mármore, quartzito e siltito." },
  { n: 45, topic: "Ígneas", title: "Rochas magmáticas", caption: "Basalto (formado na superfície) e granito (formado em profundidade)." },
  { n: 9, topic: "Ígneas", title: "Andesito", caption: "Amostra de andesito mostrada em aula." },
  { n: 70, topic: "Ígneas", title: "Escória vulcânica e pedra-pomes", caption: "Rochas com muitas cavidades (vesículas) do resfriamento rápido da lava." },
  { n: 11, topic: "Ígneas", title: "Traquito", caption: "Amostras de traquito mostradas em aula." },
  { n: 12, topic: "Ígneas", title: "Riolito", caption: "Amostras de riolito mostradas em aula." },
  { n: 48, topic: "Sedimentares", title: "Rochas sedimentares clásticas/terrígenas", caption: "Arenito, siltito, folhelho e argilito." },
  { n: 49, topic: "Sedimentares", title: "Conglomerado e arenito", caption: "Clastos arredondados podem indicar distância de transporte considerável da fonte; essa distância varia com a litologia do clasto (calcário arredonda em curta distância, quartzito exige transporte muito maior)." },
  { n: 51, topic: "Sedimentares", title: "Rochas evaporíticas", caption: "0% de evaporação: sem precipitação. 50%: carbonatos (CaCO₃, CaMg(CO₃)₂). 80%: sulfatos (CaSO₄·2H₂O). 90%: halita (NaCl). >95%: sais de K e Mg." },
  { n: 52, topic: "Sedimentares", title: "Classificação das sedimentares (gênese)", caption: "Detríticas (não consolidadas / consolidadas) e não detríticas (quimiogênicas / biogênicas). Exemplos: conglomerado e fosforita." },
  { n: 54, topic: "Sedimentares", title: "Sedimentos e rochas derivadas", caption: "Cascalho (>2 mm) → conglomerados; areia (2–0,062 mm) → arenitos; silte (0,062–0,004 mm) → siltitos; argila (<0,004 mm) → argilitos." },
  { n: 67, topic: "Metamórficas", title: "As rochas metamórficas", caption: "Formadas a partir da modificação de rochas pré-existentes (ígneas, sedimentares ou metamórficas). O processo é o metamorfismo: alteração das características ao longo do tempo." },
  { n: 66, topic: "Metamórficas", title: "Os processos de metamorfismo", caption: "Agentes: temperatura, pressão e fluidos — e o tempo." },
  { n: 62, topic: "Metamórficas", title: "Os tipos de metamorfismo", caption: "Regional, contato, hidrotermal, soterramento (diagenético), impacto e deformacional." },
  { n: 63, topic: "Metamórficas", title: "O quanto uma rocha pode mudar?", caption: "Depende do grau de metamorfismo, da duração do metamorfismo e da composição da rocha." },
  { n: 65, topic: "Metamórficas", title: "Reações metamórficas", caption: "Mudanças mineralógicas: novo arranjo cristalino dando novos minerais (ex.: argila vira mica). Mudanças texturais: recristalização e foliação." },
  { n: 64, topic: "Metamórficas", title: "Metamorfismo de contato", caption: "Grandes volumes de magma resfriam na crosta perdendo calor para a rocha encaixante; restrito ao redor da intrusão; minerais de mais alta temperatura próximos ao corpo intrusivo." },
  { n: 60, topic: "Metamórficas", title: "Metamorfismo regional", caption: "Extensas regiões e níveis profundos; aumento extremo de temperatura e pressão; protólitos deformados, dobrados e falhados; estrutura foliada; forma a maioria das rochas metamórficas da crosta." },
  { n: 59, topic: "Metamórficas", title: "Metamorfismo hidrotermal", caption: "Percolação de águas quentes ao longo de fraturas e espaços intergranulares; bordas de intrusões graníticas e áreas de vulcanismo basáltico." },
  { n: 61, topic: "Metamórficas", title: "Soterramento ou compactação", caption: "Soterramento de espessas camadas sedimentares e vulcânicas (T < 300 °C), com baixo grau de metamorfismo (metassedimentos)." },
  { n: 56, topic: "Metamórficas", title: "Metamorfismo de impacto", caption: "Impactos de grandes meteoritos; a energia se dissipa em ondas, fratura e desloca a rocha formando a cratera (ex.: cratera de Barringer, Arizona)." },
  { n: 55, topic: "Metamórficas", title: "Metamorfismo deformacional", caption: "Ocorre em áreas de falhas de rejeito direcional; a movimentação tritura os minerais, destruindo suas estruturas originais." },
  { n: 58, topic: "Metamórficas", title: "Intensidade do metamorfismo", caption: "Grau baixo → alto: aumentam o tamanho dos cristais e a espessura da foliação. Ardósia → filito → xisto → gnaisse → migmatito." },
  { n: 53, topic: "Metamórficas", title: "Classificação das metamórficas", caption: "Baseada na textura e composição. Baixo grau: ardósia, filito. Alto grau: xisto, gnaisse, migmatito." },
  { n: 98, topic: "Minerais", title: "Mineralogia e mineral", caption: "Mineral: elemento ou composto químico, resultante de processos inorgânicos, de composição química definida, encontrado naturalmente na crosta (Leinz & Amaral, 1978). Só a água e o mercúrio são minerais líquidos nas CNTP." },
  { n: 97, topic: "Minerais", title: "Mineraloide", caption: "Compostos semelhantes a minerais que não atendem a todas as condições. Ex.: obsidiana e carvão mineral." },
  { n: 96, topic: "Minerais", title: "Vamos simplificar: mineral", caption: "Um sólido cristalino formado por processos físico-químicos em ambientes geológicos (ex.: granada)." },
  { n: 94, topic: "Minerais", title: "Propriedades dos minerais", caption: "Hábito, clivagem, brilho, transparência, dureza, cor e cor do traço, densidade relativa, propriedades organolépticas, magnéticas e elétricas." },
  { n: 93, topic: "Minerais", title: "Hábito", caption: "Aparência externa geral; reflete a estrutura cristalina. O tamanho das faces varia, mas o ângulo entre elas não (Steno, 1669)." },
  { n: 95, topic: "Minerais", title: "Exemplos de hábito", caption: "Acicular, tabular, lamelar, foliáceo/micáceo, lenticular, colunar/prismático, fibroso, granular, botrioidal, reniforme, radiado, maciço, pulverulento, bandado." },
  { n: 82, topic: "Minerais", title: "Dureza", caption: "Resistência relativa ao ser riscado. Escala de Mohs não representa intervalos iguais." },
  { n: 83, topic: "Minerais", title: "Transparência", caption: "Transparentes: absorvem pouca luz. Translúcidos: absorvem consideravelmente. Opacos: absorvem toda a luz (metálicos, óxidos e sulfetos)." },
  { n: 84, topic: "Minerais", title: "Brilho", caption: "Qualidade e intensidade de luz refletida. Metálico; não metálico: vítreo, resinoso, gorduroso, adamantino, perláceo, sedoso." },
  { n: 85, topic: "Minerais", title: "Cor", caption: "Resulta da absorção seletiva da luz; principal fator: composição química (Fe, Cu, Ni, Cr, V...)." },
  { n: 87, topic: "Minerais", title: "Fratura e partição", caption: "Fratura: plano de quebra irregular (conchoidal no quartzo). Partição: plano de menor resistência estrutural, sem continuidade." },
  { n: 89, topic: "Minerais", title: "Clivagem", caption: "Tendência de quebrar em direções preferenciais. Mica tem clivagem perfeita; fluorita em 4 direções (octaedro); feldspato potássico em 2 planos perpendiculares." },
  { n: 92, topic: "Minerais", title: "Planos de clivagem", caption: "1 plano: moscovita. 2 planos: feldspato. 3 planos: halita e calcita." },
  { n: 90, topic: "Minerais", title: "Geminação", caption: "Intercrescimento mineral regular, controlado cristalograficamente; pode ser diagnóstico." },
  { n: 91, topic: "Minerais", title: "Polimorfismo: diamante e grafite", caption: "Ambos são carbono puro, com organização cristalina diferente: o diamante é o mais duro; a grafite é macia a ponto de riscar papel." },
  { n: 100, topic: "Falhas", title: "Elementos de uma falha", caption: "Plano de falha, zona/espelho de falha, linha de falha, rejeito, capa ou teto (bloco acima) e lapa ou muro (bloco abaixo)." },
  { n: 99, topic: "Falhas", title: "Detalhamento do rejeito", caption: "Rejeito vertical, horizontal, direcional, total e de mergulho." },
];

export const atlas: AtlasItem[] = raw.map((r) => ({ ...r, src: img(r.n) }));
export const atlasTopics: AtlasTopic[] = ["Ígneas", "Sedimentares", "Metamórficas", "Minerais", "Falhas"];
