import React from "react";
import { cn } from "@/front/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * Variantes semânticas baseadas na Aba 3 + Fome/Sede:
   * - active: Verde com ponto pulsante (ex: "FICHA ATIVA")
   * - success: Verde estático (ex: "Equipada", "SEM SOBRECARGA")
   * - danger: Vermelho carmesim (ex: "81% ESTÁVEL", "DEBUFF ATIVO")
   * - warning: Âmbar (ex: "64% OPERACIONAL", "Nível 5")
   * - hunger: Laranja Ferrugem (ex: "75% SACIADO")
   * - thirst: Azul Ciano (ex: "60% HIDRATADO")
   * - neutral: Cinza tático (ex: "6m Padrão", "BLOQUEADO")
   */
  variant?:
    | "active"
    | "success"
    | "danger"
    | "warning"
    | "hunger"
    | "thirst"
    | "neutral";
}

/**
 * Componente Base 4: Badge
 * Padroniza tipografia monospace, bordas e cores de todos os selos da ficha.
 */
export function Badge({
  variant = "neutral",
  className,
  children,
  ...props
}: BadgeProps) {
  const variantClasses = {
    active:
      "bg-tertiary-container/30 border border-tertiary/40 text-tertiary px-2 py-0.5 text-[10px]",
    success:
      "bg-tertiary-container/30 border border-tertiary/40 text-tertiary px-1.5 py-0.5 text-[9px]",
    danger:
      "bg-primary-container/20 border border-primary-container/50 text-primary-fixed-dim px-1.5 py-0.5 text-[9px]",
    warning:
      "bg-secondary-container/20 border border-secondary-container/50 text-secondary-fixed px-1.5 py-0.5 text-[9px]",
    hunger:
      "bg-hunger-container/20 border border-hunger-container/50 text-hunger-fixed px-1.5 py-0.5 text-[9px]",
    thirst:
      "bg-thirst-container/20 border border-thirst-container/50 text-thirst-fixed px-1.5 py-0.5 text-[9px]",
    neutral:
      "bg-surface-container-highest border border-surface-variant text-outline px-1.5 py-0.5 text-[9px]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded font-mono font-bold tracking-wide leading-tight",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {variant === "active" && (
        <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse shrink-0" />
      )}
      {children}
    </span>
  );
}
