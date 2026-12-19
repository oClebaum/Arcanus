"use client";

import React, { useState } from "react";
import { apiClient } from "@/front/services/apiClient";
import { SheetLayout } from "@/front/components/sheet/SheetLayout";
import { SheetTabKey } from "@/front/components/sheet/BottomTabBar";
import { AttributesTab } from "@/front/components/sheet/tabs/AttributesTab";
import { SkillsTab } from "@/front/components/sheet/tabs/SkillsTab";
import { InventoryTab } from "@/front/components/sheet/tabs/InventoryTab";
import { StressTab } from "@/front/components/sheet/tabs/StressTab";
import { BiographyTab } from "@/front/components/sheet/tabs/BiographyTab";
import { PrintableSheetA4 } from "@/front/components/sheet/PrintableSheetA4";

export default function MobileSheetPage() {
  const sheet = apiClient.fetchSurvivorSheet();
  const [activeTab, setActiveTab] = useState<SheetTabKey>("atributos");

  return (
    <>
      {/* Interface Interativa Mobile-First (Oculta na impressão A4 via print:hidden) */}
      <div className="print:hidden">
        <SheetLayout
          sheet={sheet}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
        >
          {activeTab === "atributos" && (
            <AttributesTab data={sheet.attributes} />
          )}
          {activeTab === "pericias" && <SkillsTab data={sheet.skills} />}
          {activeTab === "inventario" && (
            <InventoryTab
              data={sheet.inventory}
              carryWeight={sheet.vitals.carryWeight}
            />
          )}
          {activeTab === "estresse" && <StressTab data={sheet.stress} />}
          {activeTab === "historico" && (
            <BiographyTab data={sheet.biography} />
          )}
        </SheetLayout>
      </div>

      {/* Folha A4 Oficial para Impressão Física (Exibida apenas no window.print) */}
      <PrintableSheetA4 sheet={sheet} />
    </>
  );
}
