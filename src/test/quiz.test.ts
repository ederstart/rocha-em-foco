import { describe, expect, it } from "vitest";
import { scoreQuiz, seededShuffle } from "@/lib/quiz";
import { questions } from "@/content/questions";

describe("simulado", () => {
  it("conta acertos pelo gabarito e calcula a nota sobre o total", () => {
    const qs = [{ id: "a", answer: 1 }, { id: "b", answer: 0 }, { id: "c", answer: 2 }, { id: "d", answer: 3 }];
    const r = scoreQuiz(qs, { a: 1, b: 2, c: 2 });
    expect(r).toEqual({ correct: 2, answered: 3, total: 4, percent: 50 });
  });

  it("toda questão do banco tem gabarito entre as alternativas", () => {
    for (const q of questions) {
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
    }
  });

  it("embaralhar mantém as mesmas questões", () => {
    const ids = questions.map((q) => q.id);
    expect(seededShuffle(ids, 7).slice().sort()).toEqual(ids.slice().sort());
  });
});
