// Correção do simulado: compara as respostas marcadas com o gabarito.
export interface Gradable {
  id: string;
  answer: number;
}

export interface QuizResult {
  correct: number;
  answered: number;
  total: number;
  percent: number;
}

export function scoreQuiz(questions: Gradable[], answers: Record<string, number>): QuizResult {
  let correct = 0;
  let answered = 0;
  for (const q of questions) {
    const a = answers[q.id];
    if (a === undefined) continue;
    answered += 1;
    if (a === q.answer) correct += 1;
  }
  const total = questions.length;
  return { correct, answered, total, percent: total === 0 ? 0 : Math.round((correct / total) * 100) };
}

/** Embaralha de forma determinística a partir de uma semente (sem Math.random no SSR). */
export function seededShuffle<T>(items: T[], seed: number): T[] {
  const out = items.slice();
  let s = seed >>> 0 || 1;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = out[i]!;
    out[i] = out[j]!;
    out[j] = tmp;
  }
  return out;
}
