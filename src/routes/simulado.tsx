import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/study/PageTitle";
import { useState } from "react";
import { questoes } from "@/content/questoes";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, RotateCcw, ChevronLeft } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/simulado")({
  head: () => ({
    meta: [
      { title: "Rocha Firme — simulado" },
      { name: "description", content: "Estudo para a prova de Geologia." },
      { property: "og:title", content: "Rocha Firme — simulado" },
      { property: "og:description", content: "Estudo para a prova de Geologia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [completed, setCompleted] = useState(false);

  const currentQuestao = questoes[currentIndex];
  const isCorrect = selectedAnswer === currentQuestao.gabarito;

  const handleAnswer = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);

    if (index === currentQuestao.gabarito) {
      setCorrectCount(prev => prev + 1);
    }

    setAnswers(prev => ({ ...prev, [currentQuestao.id]: index }));
  };

  const handleNext = () => {
    if (currentIndex < questoes.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setCompleted(true);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      const prevAnswer = answers[questoes[currentIndex - 1].id];
      setSelectedAnswer(prevAnswer ?? null);
      setShowResult(prevAnswer !== undefined);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setCorrectCount(0);
    setAnswers({});
    setCompleted(false);
  };

  const progress = ((currentIndex + 1) / questoes.length) * 100;
  const score = Math.round((correctCount / questoes.length) * 100);

  if (completed) {
    return (
      <div>
        <PageTitle kicker="Simulado" title="Resultado final">
          Você completou todas as {questoes.length} questões.
        </PageTitle>

        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8 text-center">
            <div className="text-6xl font-bold mb-4">{score}%</div>
            <p className="text-xl mb-2">
              Você acertou {correctCount} de {questoes.length} questões
            </p>
            <p className="text-muted-foreground mb-6">
              {score >= 70 ? "Parabéns! Você está preparado para a prova." : score >= 50 ? "Bom trabalho! Revise os erros para melhorar." : "Você precisa estudar mais. Tente novamente!"}
            </p>
            <Button onClick={handleReset} size="lg">
              <RotateCcw className="h-4 w-4 mr-2" />
              Refazer simulado
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageTitle kicker="Simulado" title="Questões de prova">
        Teste seus conhecimentos com {questoes.length} questões baseadas na apostila.
      </PageTitle>

      {/* Progress */}
      <Card className="max-w-2xl mx-auto mb-6">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Questão {currentIndex + 1} de {questoes.length}</span>
            <Badge variant="outline">Acertos: {correctCount}</Badge>
          </div>
          <Progress value={progress} />
        </CardContent>
      </Card>

      {/* Questão */}
      <Card className="max-w-2xl mx-auto mb-6">
        <CardHeader>
          <CardTitle className="text-lg">{currentQuestao.pergunta}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {currentQuestao.opcoes.map((opcao, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={showResult}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  showResult
                    ? index === currentQuestao.gabarito
                      ? "border-green-500 bg-green-50 dark:bg-green-950"
                      : selectedAnswer === index && index !== currentQuestao.gabarito
                      ? "border-red-500 bg-red-50 dark:bg-red-950"
                      : "border-border opacity-50"
                    : "border-border hover:border-primary hover:bg-primary/5"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-medium">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{opcao}</span>
                  {showResult && index === currentQuestao.gabarito && (
                    <CheckCircle2 className="h-5 w-5 text-green-500 ml-auto" />
                  )}
                  {showResult && selectedAnswer === index && index !== currentQuestao.gabarito && (
                    <XCircle className="h-5 w-5 text-red-500 ml-auto" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {showResult && (
            <div className={`mt-4 p-4 rounded-lg ${
              isCorrect ? "bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800" : "bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800"
            }`}>
              <div className="flex items-center gap-2 font-medium mb-1">
                {isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500" />
                )}
                {isCorrect ? "Correto!" : "Incorreto"}
              </div>
              {!isCorrect && (
                <p className="text-sm text-muted-foreground">
                  Resposta correta: {String.fromCharCode(65 + currentQuestao.gabarito)}) - {currentQuestao.opcoes[currentQuestao.gabarito]}
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between max-w-2xl mx-auto">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Anterior
        </Button>

        {showResult ? (
          <Button onClick={handleNext}>
            {currentIndex === questoes.length - 1 ? "Ver resultado" : "Próxima"}
          </Button>
        ) : (
          <Button disabled={selectedAnswer === null}>
            Responder
          </Button>
        )}
      </div>
    </div>
  );
}
