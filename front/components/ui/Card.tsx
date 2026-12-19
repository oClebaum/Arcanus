import React from "react";
import { cn } from "@/front/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Define a variante visual do Card:
   * - default: Card padrão (#1A1C20 com borda #333539 e padding p-3)
   * - compact: Card compacto para grids 3x2 como Recursos Vitais (padding p-2.5)
   * - highlight: Card com destaque carmesim (ex: Atributo Principal ⭐ ou Arma Equipada)
   * - locked: Card opaco com borda tracejada (ex: Habilidades bloqueadas com cadeado 🔒)
   */
  variant?: "default" | "compact" | "highlight" | "locked";
}

export function Card({
  variant = "default",
  className,
  children,
  ...props
}: CardProps) {
  const variantClasses = {
    default:
      "bg-surface-container-low border border-surface-variant rounded-lg p-3 shadow-sm",
    compact:
      "bg-surface-container-low border border-surface-variant rounded-lg p-2.5 shadow-sm",
    highlight:
      "bg-surface-container-low border border-primary-container rounded-lg p-3 shadow-[inset_0_0_12px_rgba(201,42,42,0.12)]",
    locked:
      "bg-surface-container-lowest/70 border border-dashed border-surface-variant rounded-lg p-3 opacity-70",
  };

  return (
    <div
      className={cn("relative overflow-hidden", variantClasses[variant], className)}
      {...props}
    >
      {children}
    </div>
  );
}
