export interface Resumo {
  id: number;
  title: string;
  file: string;
  description: string;
}

export const resumos: Resumo[] = [
  {
    id: 1,
    title: "Capítulo I: Minerais e Rochas",
    file: "/resumo-cap1-minerais-rochas.md",
    description: "Distinção entre mineral e rocha, materiais de origem dos solos, critérios de identificação."
  },
  {
    id: 2,
    title: "Capítulo II: Propriedades Macroscópicas de Minerais",
    file: "/resumo-cap2-propriedades-minerais.md",
    description: "Brilho, dureza (Escala de Mohs), clivagem, fratura, hábito, cor, traço, densidade, solubilidade."
  },
  {
    id: 3,
    title: "Capítulo III: Rochas Ígneas",
    file: "/resumo-cap3-rochas-igneas.md",
    description: "Classificação, textura, composição mineralógica, teor de sílica, estrutura, modo de jazimento."
  },
  {
    id: 4,
    title: "Capítulo IV: Rochas Sedimentares",
    file: "/resumo-cap4-rochas-sedimentares.md",
    description: "Ciclo sedimentar, classificação clástica/química/orgânica, composição e estrutura."
  },
  {
    id: 5,
    title: "Capítulo V: Rochas Metamórficas",
    file: "/resumo-cap5-rochas-metamorficas.md",
    description: "Metamorfismo, agentes, tipos, propriedades macroscópicas, classificação."
  }
];
