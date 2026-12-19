import React from "react";
import {
  Backpack,
  Swords,
  Package,
  Trash2,
  Dices,
  Check,
} from "lucide-react";
import {
  InventorySectionData,
  VitalResourcesData,
} from "@/back/domain/entities/SurvivorSheet";
import { Card } from "@/front/components/ui/Card";
import { SectionTitle } from "@/front/components/ui/SectionTitle";
import { Badge } from "@/front/components/ui/Badge";
import { Button } from "@/front/components/ui/Button";

export interface InventoryTabProps {
  data: InventorySectionData;
  carryWeight: VitalResourcesData["carryWeight"];
}

/**
 * ABA 3: InventoryTab
 * Exibe o diagnóstico de Carga, os Recipientes (Roupa do Corpo, Mãos e Mochila)
 * e a Lista de Itens com pesos unitários e ações.
 */
export function InventoryTab({ data, carryWeight }: InventoryTabProps) {
  return (
    <div className="space-y-4">
      {/* Diagnóstico de Carga (Capítulo 5) */}
      <Card variant="default" className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="font-headline text-xs font-bold text-on-surface uppercase">
            CAPÍTULO 5 • DIAGNÓSTICO DE CARGA
          </span>
          <Badge variant={carryWeight.isOverloaded ? "danger" : "success"}>
            {carryWeight.isOverloaded ? "SOBRECARGA" : "SEM SOBRECARGA"}
          </Badge>
        </div>

        <div className="flex items-baseline justify-between font-mono text-xs">
          <span className="text-on-surface font-bold">
            {carryWeight.currentKg}kg / {carryWeight.maxKg.toFixed(1)}kg
          </span>
          <span className="text-[10px] text-outline">
            Limite sem mochila (1/5): {carryWeight.unequippedLimitKg}kg
          </span>
        </div>

        <p className="text-[10px] font-mono text-outline leading-relaxed">
          Fórmula: 20 + (4 × FOR). Exceder o limite dobra o custo de Energia
          (ST); exceder em +50% impede correr ou esquivar.
        </p>
      </Card>

      {/* Slots de Recipientes & Equipados */}
      <section className="space-y-2.5">
        <SectionTitle
          icon={<Swords className="w-3.5 h-3.5" />}
          title="SLOTS DE RECIPIENTES & EQUIPADOS"
        />

        {/* Roupa do Corpo (2 Slots) */}
        <Card variant="default" className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-xs font-bold text-on-surface uppercase">
              Roupa do Corpo (2 Slots Padrões)
            </h3>
            <Badge variant="neutral">Acesso Rápido</Badge>
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {data.bodySlots.map((slot) => (
              <div
                key={slot.slotNumber}
                className="px-2.5 py-1.5 rounded bg-surface-container-lowest border border-surface-variant flex items-center justify-between text-xs font-mono"
              >
                <span className="text-on-surface">
                  Slot {slot.slotNumber}: {slot.itemName}
                </span>
                <span className="text-outline text-[10px]">
                  {slot.weightKg}kg
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Mãos de Combate (2 Slots de Arma) */}
        {data.handSlots.map((hand) => (
          <Card
            key={hand.slotLabel}
            variant={hand.isEquipped ? "highlight" : "default"}
            className="space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-outline uppercase font-bold">
                {hand.slotLabel}
              </span>
              {hand.weapon && (
                <Badge variant="danger">{hand.weapon.category}</Badge>
              )}
            </div>

            {hand.weapon ? (
              <>
                <div>
                  <h3 className="font-headline text-sm font-bold text-on-surface">
                    {hand.weapon.name}
                  </h3>
                  <p className="text-[10px] font-mono text-tertiary mt-0.5">
                    {hand.weapon.requirementNote} • Durabilidade:{" "}
                    {hand.weapon.durability}
                  </p>
                </div>
                <p className="text-[11px] text-on-surface-variant">
                  {hand.weapon.effectNote}
                </p>
                <div className="pt-1 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-on-surface">
                    Dano: {hand.weapon.damageFormula}
                  </span>
                  <Button variant="primary">
                    <Dices className="w-3.5 h-3.5" />
                    <span>{hand.weapon.actionLabel}</span>
                  </Button>
                </div>
              </>
            ) : (
              <p className="text-xs font-mono text-outline italic">
                {hand.emptyNote}
              </p>
            )}
          </Card>
        ))}

        {/* Slot Exclusivo de Mochila */}
        <Card variant="default" className="space-y-1.5">
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-xs font-bold text-on-surface uppercase flex items-center gap-1.5">
              <Backpack className="w-3.5 h-3.5 text-tertiary" />
              <span>Slot de Mochila: {data.backpackSlot.name}</span>
            </h3>
            <Badge variant="success">Equipada ✓</Badge>
          </div>
          <p className="text-xs text-on-surface-variant">
            {data.backpackSlot.bonusDescription}
          </p>
        </Card>
      </section>

      {/* Tabela / Lista de Itens Carregados */}
      <section className="space-y-2.5">
        <SectionTitle
          icon={<Package className="w-3.5 h-3.5" />}
          title={`ITENS CARREGADOS (${data.items.length})`}
          rightAction={<Button variant="amber">+ Adicionar Item</Button>}
        />

        <div className="space-y-2">
          {data.items.map((item) => (
            <Card
              key={item.id}
              variant="compact"
              className="flex items-center justify-between gap-2"
            >
              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center gap-1.5">
                  {item.isEquipped && (
                    <Badge variant="success">
                      <Check className="w-2.5 h-2.5" />
                      <span>EQP</span>
                    </Badge>
                  )}
                  <span className="font-mono text-xs font-semibold text-on-surface truncate">
                    {item.name}
                  </span>
                </div>
                <div className="font-mono text-[10px] text-outline">
                  {item.category} • QTD: {item.quantity} • Peso:{" "}
                  {item.totalWeightKg.toFixed(1)}kg
                  {item.unitWeightLabel ? ` (${item.unitWeightLabel})` : ""}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {item.actionLabel && (
                  <Button variant="secondary">{item.actionLabel}</Button>
                )}
                <Button variant="icon" title="Excluir item">
                  <Trash2 className="w-3.5 h-3.5 text-outline hover:text-primary" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
