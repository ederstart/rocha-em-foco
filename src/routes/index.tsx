import { createFileRoute, Link } from "@tanstack/react-router";
import { guide, guideNumbers } from "@/content/guide";
import { PageTitle, SourceTag } from "@/components/study/PageTitle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guia rápido da prova de Geologia — Rocha Firme" },
      { name: "description", content: "Os tópicos da prova de Geologia respondidos com base só na apostila e nos slides: ígneas, plutônicas, vulcânicas, sílica e esfriamento." },
      { property: "og:title", content: "Guia rápido da prova de Geologia" },
      { property: "og:description", content: "Tópicos da prova respondidos com base na apostila e nos slides." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const tools = [
  { to: "/matriz", title: "Matriz comparativa", text: "Filtre rochas ígneas por cor, textura, sílica e jazimento." },
  { to: "/atlas", title: "Atlas visual", text: "Os slides das aulas, recortados e legendados." },
  { to: "/flashcards", title: "Flashcards", text: "Vire a carta, diga se sabia e revise o que errou." },
  { to: "/resumos", title: "Resumos", text: "Minerais, ígneas, sedimentares e metamórficas." },
  { to: "/simulado", title: "Simulado", text: "30 questões com gabarito comentado." },
] as const;

function Index() {
  return (
    <div>
      <PageTitle kicker="Guia rápido da prova" title="O que cai, em uma página">
        Cada tópico que você anotou, respondido só com a apostila e os slides das aulas. Leia de cima para baixo antes da prova.
      </PageTitle>

      <section className="mb-10 rounded-lg bg-ink p-6 text-ink-foreground sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] opacity-70">Quadro da aula · Ambiente geológico</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <FlowCard where="Sobre a crosta" a="Extrusivas" b="Vulcânicas" c="Basálticas" note="Resfriamento rápido · afanítica · menos sílica · escura · lava fluida" />
          <FlowCard where="Dentro da crosta" a="Intrusivas" b="Plutônicas" c="Graníticas" note="Resfriamento lento · fanerítica · mais sílica · clara · magma viscoso" />
        </div>
      </section>

      <ol className="grid gap-4 md:grid-cols-2">
        {guide.map((g, i) => (
          <li key={g.topic} className="rounded-lg border border-border bg-card p-5 shadow-paper">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-display text-xl font-bold">{g.topic}</h2>
            </div>
            <p className="mt-2 leading-relaxed">{g.answer}</p>
            <div className="mt-3"><SourceTag>{g.source}</SourceTag></div>
          </li>
        ))}
      </ol>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold">Números para decorar</h2>
        <dl className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {guideNumbers.map((n) => (
            <div key={n.label} className="rounded-md border border-border bg-card p-3">
              <dt className="text-xs text-muted-foreground">{n.label}</dt>
              <dd className="mt-1 font-display text-lg font-bold">{n.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Continue estudando</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {tools.map((t) => (
            <Link key={t.to} to={t.to} className="group rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary">
              <h3 className="font-semibold group-hover:text-primary">{t.title} →</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.text}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function FlowCard({ where, a, b, c, note }: { where: string; a: string; b: string; c: string; note: string }) {
  return (
    <div className="rounded-md border border-ink-foreground/20 p-4">
      <p className="text-sm opacity-70">{where}</p>
      <p className="mt-1 font-display text-2xl font-bold">
        {a} <span className="text-primary">→</span> {b} <span className="text-primary">→</span> {c}
      </p>
      <p className="mt-2 text-sm opacity-80">{note}</p>
    </div>
  );
}
