import React from "react";
import { cn } from "@/front/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Variantes de botão padronizadas pela Aba 3:
   * - secondary: Botão discreto de topo/apoio (ex: botão "A4" com borda outline-variant)
   * - icon: Botão quadrado compacto p-1 (ex: botão "Menu / Opções da Ficha" na mesma altura do A4, ou lixeira de item)
   * - primary: Botão de ação principal em Vermelho Carmesim (#C92A2A)
   * - amber: Botão de ação secundária em Âmbar
   */
  variant?: "secondary" | "icon" | "primary" | "amber";
}

/**
 * Componente Base 5: Button
 * Trava a altura e o padding dos botões (como o p-1 do botão quadrado no topo).
 */
export function Button({
  variant = "secondary",
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const variantClasses = {
    secondary:
      "px-2 py-1 bg-surface-container-low hover:bg-surface-container border border-outline-variant rounded text-[10px] font-mono font-bold text-on-surface",
    icon:
      "p-1 bg-surface-container-low hover:bg-surface-container border border-outline-variant rounded text-primary flex items-center justify-center",
    primary:
      "px-3 py-1.5 bg-primary-container hover:bg-primary-container/90 border border-primary/30 rounded text-xs font-mono font-bold text-white shadow-sm",
    amber:
      "px-2.5 py-1 bg-secondary-container/20 hover:bg-secondary-container/30 border border-secondary-container/50 rounded text-[10px] font-mono font-bold text-secondary",
  };

  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
