import type { ReactNode } from "react";

export function PageTitle({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-8 border-b border-border pb-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{kicker}</p>
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
      {children ? <div className="mt-3 max-w-2xl text-muted-foreground">{children}</div> : null}
    </div>
  );
}

export function SourceTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-sm bg-secondary px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-secondary-foreground">
      Fonte: {children}
    </span>
  );
}
