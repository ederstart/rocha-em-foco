import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageTitle } from "@/components/study/PageTitle";
import { Flashcard } from "@/components/study/Flashcard";
import { flashcards, categories, type Flashcard as FlashcardType } from "@/content/flashcards";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, RotateCcw, Filter } from "lucide-react";

// Componente de Flash Cards interativo - atualizado com melhorias

export const Route = createFileRoute("/flashcards")({
  head: () => ({
    meta: [
      { title: "Rocha Firme — flashcards" },
      { name: "description", content: "Estudo para a prova de Geologia." },
      { property: "og:title", content: "Rocha Firme — flashcards" },
      { property: "og:description", content: "Estudo para a prova de Geologia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [reviewQueue, setReviewQueue] = useState<number[]>([]);
  const [knownCards, setKnownCards] = useState<Set<number>>(new Set());

  const filteredCards = useMemo(() => {
    if (selectedCategory) {
      return flashcards.filter(f => f.category === selectedCategory);
    }
    return flashcards;
  }, [selectedCategory]);

  const currentCard = filteredCards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => Math.min(prev + 1, filteredCards.length - 1));
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleKnow = (known: boolean) => {
    if (known) {
      setKnownCards(prev => new Set(prev).add(currentCard.id));
    } else {
      setReviewQueue(prev => [...prev, currentCard.id]);
    }
    handleNext();
  };

  const handleReview = () => {
    if (reviewQueue.length > 0) {
      const reviewId = reviewQueue[0];
      const reviewIndex = flashcards.findIndex(f => f.id === reviewId);
      setSelectedCategory(null);
      setCurrentIndex(reviewIndex);
      setReviewQueue(prev => prev.slice(1));
      setIsFlipped(false);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setReviewQueue([]);
    setKnownCards(new Set());
  };

  const progress = knownCards.size / flashcards.length * 100;

  if (reviewQueue.length > 0 && currentIndex >= filteredCards.length) {
    return (
      <div>
        <PageTitle kicker="Flashcards" title="Revisão pendente">
          Você tem {reviewQueue.length} cartões para revisar.
        </PageTitle>

        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8 text-center">
            <RotateCcw className="h-16 w-16 mx-auto mb-4 text-primary" />
            <h3 className="text-2xl font-bold mb-2">Hora de revisar!</h3>
            <p className="text-muted-foreground mb-6">
              Revise os cartões que você marcou para estudar novamente.
            </p>
            <Button onClick={handleReview} size="lg">
              Começar revisão ({reviewQueue.length})
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (currentIndex >= filteredCards.length && filteredCards.length > 0) {
    return (
      <div>
        <PageTitle kicker="Flashcards" title="Parabéns!">
          Você completou todos os flashcards deste conjunto.
        </PageTitle>

        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8 text-center">
            <CheckCircle2 className="h-16 w-16 mx-auto mb-4 text-green-500" />
            <h3 className="text-2xl font-bold mb-2">Concluído!</h3>
            <p className="text-muted-foreground mb-2">
              Você aprendeu {knownCards.size} de {flashcards.length} cartões.
            </p>
            <div className="flex justify-center gap-3 mt-6">
              <Button onClick={handleReset} variant="outline">
                Recomeçar
              </Button>
              {reviewQueue.length > 0 && (
                <Button onClick={handleReview}>
                  Revisar ({reviewQueue.length})
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageTitle kicker="Flashcards" title="Estudo ativo">
        Vire a carta, responda e marque se sabe ou precisa revisar.
      </PageTitle>

      {/* Progress Overview */}
      <Card className="max-w-2xl mx-auto mb-6">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Progresso geral</span>
            <span className="text-sm text-muted-foreground">
              {knownCards.size} / {flashcards.length} cartões aprendidos
            </span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Category Filter */}
      <div className="max-w-2xl mx-auto mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Filtrar por capítulo:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge
            variant={selectedCategory === null ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => {
              setSelectedCategory(null);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
          >
            Todos ({flashcards.length})
          </Badge>
          {categories.map((cat) => (
            <Badge
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => {
              setSelectedCategory(cat);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            >
              {cat.split(": ")[1]} ({flashcards.filter(f => f.category === cat).length})
            </Badge>
          ))}
        </div>
      </div>

      {/* Flashcard */}
      {currentCard && (
        <Flashcard
          category={currentCard.category}
          question={currentCard.question}
          answer={currentCard.answer}
          currentIndex={currentIndex}
          total={filteredCards.length}
          onNext={handleNext}
          onPrevious={handlePrevious}
          onKnow={handleKnow}
          isFlipped={isFlipped}
          onFlip={() => setIsFlipped(!isFlipped)}
        />
      )}
    </div>
  );
}
