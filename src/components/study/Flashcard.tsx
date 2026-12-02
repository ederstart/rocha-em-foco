import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface FlashcardProps {
  category: string;
  question: string;
  answer: string;
  currentIndex: number;
  total: number;
  onNext: () => void;
  onPrevious: () => void;
  onKnow: (known: boolean) => void;
  isFlipped: boolean;
  onFlip: () => void;
}

export function Flashcard({
  category,
  question,
  answer,
  currentIndex,
  total,
  onNext,
  onPrevious,
  onKnow,
  isFlipped,
  onFlip,
}: FlashcardProps) {
  return (
    <div className="flex flex-col items-center gap-6">
      {/* Progress Bar */}
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">
            Cartão {currentIndex + 1} de {total}
          </span>
          <Badge variant="outline">{category}</Badge>
        </div>
        <Progress value={((currentIndex + 1) / total) * 100} />
      </div>

      {/* Flashcard */}
      <div
        className="relative w-full max-w-2xl h-80"
        style={{ perspective: "1400px" }}
      >
        <div
          className={`relative w-full h-full cursor-pointer transition-transform duration-500 ${
            isFlipped ? "rotate-y-180" : ""
          }`}
          onClick={onFlip}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Front */}
          <Card
            className="absolute inset-0 flex items-center justify-center p-8 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]"
            style={{ backfaceVisibility: "hidden" }}
          >
            <CardContent className="text-center">
              <p className="text-sm text-muted-foreground mb-4">Pergunta</p>
              <p className="text-xl font-medium leading-relaxed">{question}</p>
              <p className="text-xs text-muted-foreground mt-6">Clique para ver a resposta</p>
            </CardContent>
          </Card>

          {/* Back */}
          <Card
            className="absolute inset-0 flex items-center justify-center p-8 bg-primary text-primary-foreground [transform:rotateY(180deg)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]"
            style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
          >
            <CardContent className="text-center">
              <p className="text-sm opacity-80 mb-4">Resposta</p>
              <p className="text-xl font-medium leading-relaxed">{answer}</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={onPrevious}
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        <Button variant="outline" onClick={onFlip}>
          <RotateCcw className="h-4 w-4 mr-2" />
          Virar
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={onNext}
          disabled={currentIndex === total - 1}
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      {/* Know buttons */}
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => onKnow(false)}
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Revisar depois
        </Button>
        <Button
          className="flex-1"
          onClick={() => onKnow(true)}
        >
          Eu sei
        </Button>
      </div>
    </div>
  );
}
