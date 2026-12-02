import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { extrusiveVsIntrusive, igneousRocks, magmaRows, rockTypes, type IgneousRock } from "@/content/matrix";
import { PageTitle, SourceTag } from "@/components/study/PageTitle";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "igneas", label: "Rochas ígneas" },
  { id: "magmas", label: "Magmas" },
  { id: "jazimento", label: "Extrusiva × intrusiva" },
  { id: "tipos", label: "Tipos de rocha" },
] as const;
type TabId = (typeof tabs)[number]["id"];

export const Route = createFileRoute("/matriz")({
  validateSearch: (search: Record<string, unknown>): { tab: string } => ({
    tab: typeof search["tab"] === "string" ? search["tab"] : "igneas",
  }),
  head: () => ({
    meta: [
      { title: "Matriz comparativa de rochas — Rocha Firme" },
      { name: "description", content: "Compare rochas ígneas, magmas e rochas extrusivas e intrusivas lado a lado, com filtros." },
      { property: "og:title", content: "Matriz comparativa de rochas" },
      { property: "og:description", content: "Rochas ígneas, magmas e jazimento lado a lado." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Matriz,
});

type FilterKey = "coloracao" | "textura" | "silica" | "jazimento";
const filterDefs: { key: FilterKey; label: string }[] = [
  { key: "coloracao", label: "Coloração" },
  { key: "textura", label: "Textura" },
  { key: "silica", label: "Sílica" },
  { key: "jazimento", label: "Jazimento" },
];

function Matriz() {
  const { tab } = Route.useSearch();
  const active: TabId = (tabs.find((t) => t.id === tab)?.id ?? "igneas");
  return (
    <div>
      <PageTitle kicker="Matriz comparativa interativa" title="Compare lado a lado">
        Clique nas características para filtrar. A tabela de rochas ígneas é o Quadro 2 da apostila.
      </PageTitle>
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Link
            key={t.id}
            to="/matriz"
            search={{ tab: t.id }}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium",
              active === t.id ? "border-ink bg-ink text-ink-foreground" : "border-border bg-card hover:border-primary",
            )}
          >
            {t.label}
          </Link>
        ))}
      </div>
      {active === "igneas" && <IgneasMatrix />}
      {active === "magmas" && <MagmaMatrix />}
      {active === "jazimento" && <SimpleTable cols={["Critério", "Extrusiva (vulcânica)", "Intrusiva (plutônica/hipoabissal)"]} rows={extrusiveVsIntrusive.map((r) => [r.criterio, r.extrusiva, r.intrusiva])} source="Apostila 3.2.6 · slides de rochas extrusivas e intrusivas · quadro da aula" />}
      {active === "tipos" && <SimpleTable cols={["Critério", "Ígnea", "Sedimentar", "Metamórfica"]} rows={rockTypes.map((r) => [r.criterio, r.ignea, r.sedimentar, r.metamorfica])} source="Apostila caps. III, IV e V" />}
    </div>
  );
}

function IgneasMatrix() {
  const [filters, setFilters] = useState<Partial<Record<FilterKey, string>>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const values = (k: FilterKey) => Array.from(new Set(igneousRocks.map((r) => r[k])));
  const visible = igneousRocks.filter((r) => filterDefs.every((f) => !filters[f.key] || r[f.key] === filters[f.key]));
  const toggle = (k: FilterKey, v: string) =>
    setFilters((prev) => {
      const next = { ...prev };
      if (next[k] === v) delete next[k];
      else next[k] = v;
      return next;
    });
  const sel: IgneousRock | undefined = igneousRocks.find((r) => r.name === selected);

  return (
    <div>
      <div className="grid gap-3 rounded-lg border border-border bg-card p-4 md:grid-cols-2">
        {filterDefs.map((f) => (
          <div key={f.key}>
            <p className="mb-1.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{f.label}</p>
            <div className="flex flex-wrap gap-1.5">
              {values(f.key).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => toggle(f.key, v)}
                  className={cn(
                    "rounded-md border px-2.5 py-1 text-sm",
                    filters[f.key] === v ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary",
                  )}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        {visible.length} de {igneousRocks.length} rochas
        {Object.keys(filters).length > 0 && (
          <button type="button" className="ml-3 underline" onClick={() => setFilters({})}>limpar filtros</button>
        )}
      </p>
      <div className="mt-3 overflow-x-auto rounded-lg border border-border bg-card">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="bg-secondary font-mono text-[11px] uppercase tracking-wider">
            <tr>{["Rocha", "Coloração", "Textura", "Minerais", "Estrutura", "Sílica", "Jazimento"].map((h) => <th key={h} className="px-3 py-2">{h}</th>)}</tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr
                key={r.name}
                onClick={() => setSelected(r.name === selected ? null : r.name)}
                className={cn("cursor-pointer border-t border-border hover:bg-muted", selected === r.name && "bg-muted")}
              >
                <td className="px-3 py-2 font-semibold">{r.name}</td>
                <td className="px-3 py-2">{r.coloracao}</td>
                <td className="px-3 py-2">{r.textura}</td>
                <td className="px-3 py-2">{r.minerais}</td>
                <td className="px-3 py-2">{r.estrutura}</td>
                <td className="px-3 py-2">{r.silica}</td>
                <td className="px-3 py-2">{r.jazimento}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sel && (
        <div className="mt-4 rounded-lg border-l-4 border-primary bg-card p-4">
          <p className="font-display text-lg font-bold">{sel.name}</p>
          <p className="text-sm">Outras observações: {sel.obs}</p>
        </div>
      )}
      <div className="mt-3"><SourceTag>Apostila Quadro 2</SourceTag></div>
    </div>
  );
}

function MagmaMatrix() {
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3">
        {magmaRows.map((m, i) => (
          <div key={m.magma} className="overflow-hidden rounded-lg border border-border bg-card">
            <div className="bg-magma px-4 py-3 text-primary-foreground" style={{ opacity: 0.55 + i * 0.22 }}>
              <p className="font-display text-xl font-bold">{m.magma}</p>
            </div>
            <dl className="divide-y divide-border text-sm">
              {[
                ["Sílica", m.silica],
                ["Viscosidade", m.viscosidade],
                ["Ocorrência", m.ocorrencia],
                ["Gases dissolvidos", m.gases],
                ["Cor da rocha", m.cor],
                ["Vulcânica", m.vulcanica],
                ["Plutônica", m.plutonica],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-2 gap-2 px-4 py-2">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-lg bg-ink p-5 text-ink-foreground">
        <p className="font-mono text-xs uppercase tracking-widest opacity-70">Regra de ouro</p>
        <p className="mt-1 font-display text-2xl">Basáltico → Andesítico → Riolítico: <span className="text-primary">mais sílica</span>, mais viscoso, mais claro.</p>
      </div>
      <div className="mt-3"><SourceTag>Slides Tipos de Magmas, Magma e rochas derivadas, Classificação segundo a composição</SourceTag></div>
    </div>
  );
}

function SimpleTable({ cols, rows, source }: { cols: string[]; rows: string[][]; source: string }) {
  return (
    <div>
      <div className="overflow-x-auto rounded-lg border border-border bg-card">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-secondary font-mono text-[11px] uppercase tracking-wider">
            <tr>{cols.map((c) => <th key={c} className="px-4 py-2">{c}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-t border-border align-top">
                {r.map((c, i) => <td key={i} className={cn("px-4 py-3", i === 0 && "font-semibold")}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3"><SourceTag>{source}</SourceTag></div>
    </div>
  );
}
