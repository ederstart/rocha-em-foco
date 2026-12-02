import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Flashcard } from "@/components/study/Flashcard";

describe("Flashcard", () => {
  it("vira a carta entre pergunta e resposta", () => {
    const onFlip = vi.fn();
    const props = {
      category: "Capítulo I",
      question: "Pergunta de teste",
      answer: "Resposta de teste",
      currentIndex: 0,
      total: 1,
      onNext: vi.fn(),
      onPrevious: vi.fn(),
      onKnow: vi.fn(),
      isFlipped: false,
      onFlip,
    };
    const { container, rerender } = render(
      <Flashcard {...props} />,
    );

    expect(screen.getByText("Pergunta de teste")).toBeInTheDocument();
    expect(screen.getByText("Resposta de teste")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /virar/i }));
    expect(onFlip).toHaveBeenCalledOnce();

    rerender(
      <Flashcard
        {...props}
        isFlipped
      />,
    );
    expect(container.querySelector(".rotate-y-180")).toBeInTheDocument();
  });
});
