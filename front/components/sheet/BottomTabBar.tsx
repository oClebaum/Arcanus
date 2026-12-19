"use client";

import React from "react";
import {
  Medal,
  Zap,
  Backpack,
  Brain,
  ScrollText,
} from "lucide-react";
import { cn } from "@/front/lib/utils";

export type SheetTabKey =
  | "atributos"
  | "pericias"
  | "inventario"
  | "estresse"
  | "historico";

export interface BottomTabBarProps {
  activeTab: SheetTabKey;
  onSelectTab: (tab: SheetTabKey) => void;
}

const TABS: {
  key: SheetTabKey;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: "atributos", label: "Atributos", Icon: Medal },
  { key: "pericias", label: "Perícias", Icon: Zap },
  { key: "inventario", label: "Inventário", Icon: Backpack },
  { key: "estresse", label: "Estresse", Icon: Brain },
  { key: "historico", label: "Histórico", Icon: ScrollText },
];

/**
 * COMPONENTE DA CASCA 4: BottomTabBar
 * Renderizado UMA ÚNICA VEZ no rodapé fixo do celular.
 */
export function BottomTabBar({ activeTab, onSelectTab }: BottomTabBarProps) {
  return (
    <nav
      aria-label="Navegação Principal da Ficha"
      className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-1 py-1 bg-surface-container-lowest border-t border-outline-variant lg:hidden print:hidden"
    >
      {TABS.map(({ key, label, Icon }) => {
        const isActive = activeTab === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelectTab(key)}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex flex-col items-center justify-center py-1 px-2 transition-transform duration-75 active:scale-90",
              isActive
                ? "text-primary border-t-2 border-primary"
                : "text-outline hover:bg-surface-container-low hover:text-on-surface"
            )}
          >
            <Icon
              className={cn(
                "w-[18px] h-[18px] mb-0.5",
                isActive ? "text-primary" : "text-outline"
              )}
            />
            <span
              className={cn(
                "font-label text-[10px] tracking-widest uppercase",
                isActive ? "font-bold" : "font-semibold"
              )}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
