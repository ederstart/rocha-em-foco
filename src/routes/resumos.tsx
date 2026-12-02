import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/study/PageTitle";
import { useState } from "react";
import { resumos } from "@/content/resumos";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, FileText } from "lucide-react";

export const Route = createFileRoute("/resumos")({
  head: () => ({
    meta: [
      { title: "Rocha Firme — resumos" },
      { name: "description", content: "Estudo para a prova de Geologia." },
      { property: "og:title", content: "Rocha Firme — resumos" },
      { property: "og:description", content: "Estudo para a prova de Geologia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const [selectedResumo, setSelectedResumo] = useState<number | null>(null);
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const loadResumo = async (resumo: typeof resumos[0]) => {
    setLoading(true);
    setSelectedResumo(resumo.id);
    try {
      const response = await fetch(resumo.file);
      const text = await response.text();
      setContent(text);
    } catch (error) {
      setContent("Erro ao carregar o resumo.");
    }
    setLoading(false);
  };

  if (selectedResumo !== null) {
    const currentResumo = resumos.find(r => r.id === selectedResumo);
    return (
      <div>
        <Button
          variant="ghost"
          onClick={() => {
            setSelectedResumo(null);
            setContent("");
          }}
          className="mb-4"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Voltar para resumos
        </Button>

        <PageTitle kicker="Resumo" title={currentResumo?.title || ""}>
          {currentResumo?.description}
        </PageTitle>

        {loading ? (
          <p className="text-muted-foreground">Carregando...</p>
        ) : (
          <Card>
            <CardContent className="p-6">
              <div className="prose prose-sm max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                  {content}
                </pre>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div>
      <PageTitle kicker="Resumos" title="Conteúdo dos capítulos">
        Resumos detalhados dos 5 capítulos da apostila de Geologia.
      </PageTitle>

      <div className="grid gap-4 md:grid-cols-2">
        {resumos.map((resumo) => (
          <Card
            key={resumo.id}
            className="cursor-pointer hover:border-primary transition-colors"
            onClick={() => loadResumo(resumo)}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="h-5 w-5" />
                {resumo.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{resumo.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
