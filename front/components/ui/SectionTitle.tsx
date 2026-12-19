import React from "react";
import { cn } from "@/front/lib/utils";

export interface SectionTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Ícone opcional renderizado à esquerda sempre em vermelho (text-primary) */
  icon?: React.ReactNode;
  /** Título principal da seção — sempre renderizado em h2 branco neutro (#E2E2E8) */
  title: string;
  /** Elemento opcional à direita (ex: contador ou botão "+ Adicionar Item") */
  rightAction?: React.ReactNode;
}

/**
 * Componente Base 2: SectionTitle
 * Garante que TODAS as 5 abas usem exatamente o mesmo título <h2> branco (#E2E2E8)
 * com fonte Space Grotesk 12px uppercase, impedindo desvios de cor.
 */
export function SectionTitle({
  icon,
  title,
  rightAction,
  className,
  ...props
}: SectionTitleProps) {
  return (
    <div
      className={cn("flex items-center justify-between gap-2", className)}
      {...props}
    >
      <h2 className="font-headline text-xs font-bold tracking-wider text-on-surface uppercase flex items-center gap-1.5">
        {icon && <span className="text-primary shrink-0 flex items-center">{icon}</span>}
        <span>{title}</span>
      </h2>
      {rightAction && <div className="shrink-0">{rightAction}</div>}
    </div>
  );
}
