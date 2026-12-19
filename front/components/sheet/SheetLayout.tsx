"use client";

import React, { useState } from "react";
import { SurvivorSheet } from "@/back/domain/entities/SurvivorSheet";
import { TopHeader } from "@/front/components/sheet/TopHeader";
import { SurvivorCard } from "@/front/components/sheet/SurvivorCard";
import { VitalResources } from "@/front/components/sheet/VitalResources";
import {
  BottomTabBar,
  SheetTabKey,
} from "@/front/components/sheet/BottomTabBar";

export interface SheetLayoutProps {
  sheet: SurvivorSheet;
  activeTab: SheetTabKey;
  onSelectTab: (tab: SheetTabKey) => void;
  children: React.ReactNode;
}

/**
 * COMPONENTE DE CASCA ÚNICA: SheetLayout
 * Renderiza UMA SÓ VEZ:
 * 1. TopHeader ("FIM VELADO", A4, Menu / Opções da Ficha)
 * 2. SurvivorCard (Nome text-xl, Idade/Ocupação, FICHA ATIVA)
 * 3. VitalResources (Grid 2x2: Vida, Energia, Carga, Deslocamento)
 * 4. {children} (Conteúdo da aba ativa no meio)
 * 5. BottomTabBar (Barra inferior com as 5 abas)
 */
export function SheetLayout({
  sheet,
  activeTab,
  onSelectTab,
  children,
}: SheetLayoutProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div className="min-h-screen bg-background text-on-surface font-body antialiased pb-24">
      <TopHeader
        isAuthenticated={isAuthenticated}
        onToggleAuth={() => setIsAuthenticated((prev) => !prev)}
      />

      <main className="max-w-md mx-auto px-3 pt-3 space-y-4 grid-bg">
        <SurvivorCard identity={sheet.identity} />
        <VitalResources vitals={sheet.vitals} />

        {/* Slot dinâmico onde entra o conteúdo da Aba Ativa */}
        <div className="space-y-4">{children}</div>
      </main>

      <BottomTabBar activeTab={activeTab} onSelectTab={onSelectTab} />
    </div>
  );
}
