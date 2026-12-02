import { Link } from "@tanstack/react-router";

const links = [
  { to: "/", label: "Guia rápido" },
  { to: "/matriz", label: "Matriz" },
  { to: "/atlas", label: "Atlas" },
  { to: "/flashcards", label: "Flashcards" },
  { to: "/resumos", label: "Resumos" },
  { to: "/simulado", label: "Simulado" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-ink font-display text-lg font-bold text-ink-foreground">R</span>
          <span className="font-display text-xl font-bold tracking-tight">Rocha Firme</span>
          <span className="hidden font-mono text-[11px] uppercase tracking-widest text-muted-foreground md:inline">· prova de geologia</span>
        </Link>
        <nav className="-mx-1 flex gap-1 overflow-x-auto pb-1 sm:pb-0">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className="shrink-0 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "bg-ink text-ink-foreground hover:bg-ink hover:text-ink-foreground" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
