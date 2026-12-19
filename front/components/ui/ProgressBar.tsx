import React from "react";
import { cn } from "@/front/lib/utils";

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Variantes de cor padronizadas para os 4 recursos biológicos:
   * - health: Vermelho Carmesim (#C92A2A / bg-primary-container)
   * - energy: Âmbar Forte (#D97707 / bg-secondary-container)
   * - hunger: Laranja Ferrugem (#EA580C / bg-hunger-container)
   * - thirst: Azul Ciano Tático (#0284C7 / bg-thirst-container)
   */
  variant: "health" | "energy" | "hunger" | "thirst";
  /** Porcentagem de preenchimento (0 a 100) */
  percentage: number;
}

/**
 * Componente Base 3: ProgressBar
 * Trava a trilha retangular fina (h-1.5 rounded-sm border border-surface-variant)
 * para Vida, Energia, Fome e Sede.
 */
export function ProgressBar({
  variant,
  percentage,
  className,
  ...props
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percentage));

  const fillClasses = {
    health: "bg-primary-container",
    energy: "bg-secondary-container",
    hunger: "bg-hunger-container",
    thirst: "bg-thirst-container",
  };

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn(
        "w-full bg-surface-container-lowest h-1.5 rounded-sm overflow-hidden border border-surface-variant",
        className
      )}
      {...props}
    >
      <div
        className={cn("h-full rounded-sm transition-all duration-300", fillClasses[variant])}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
