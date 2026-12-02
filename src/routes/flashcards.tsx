import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/study/PageTitle";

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
  return <PageTitle kicker="Em breve" title="Esta seção ainda está sendo montada" />;
}
