import React from "react";
import {
  Heart,
  Zap,
  Utensils,
  Droplets,
  Weight,
  Footprints,
} from "lucide-react";
import { VitalResourcesData } from "@/back/domain/entities/SurvivorSheet";
import { Card } from "@/front/components/ui/Card";
import { Badge } from "@/front/components/ui/Badge";
import { ProgressBar } from "@/front/components/ui/ProgressBar";

export interface VitalResourcesProps {
  vitals: VitalResourcesData;
}

/**
 * COMPONENTE DA CASCA 3: VitalResources (Grid 3x2 — 6 Cards)
 * Renderizado UMA ÚNICA VEZ para todas as abas.
 * Linha 1: VIDA (PV) | ENERGIA (ST)
 * Linha 2: FOME      | SEDE
 * Linha 3: CARGA     | DESLOCAMENTO
 */
export function VitalResources({ vitals }: VitalResourcesProps) {
  return (
    <section aria-label="Recursos Vitais" className="grid grid-cols-2 gap-2">
      {/* Card 1: VIDA (PV) */}
      <Card variant="compact" className="flex flex-col justify-between">
        <div className="flex items-center justify-between mb-1">
          <span className="font-label text-[10px] uppercase font-bold tracking-wider text-on-surface-variant flex items-center gap-1">
            <Heart className="w-3 h-3 text-primary shrink-0" />
            <span>VIDA</span>
          </span>
          <Badge variant="danger" className="text-right whitespace-pre-line">
            {vitals.health.statusLabel}
          </Badge>
        </div>

        <div className="flex items-baseline gap-1 my-1">
          <span className="font-mono text-xl font-bold text-on-surface">
            {vitals.health.current}
          </span>
          <span className="font-mono text-xs text-outline">
            / {vitals.health.max} PV
          </span>
        </div>

        <ProgressBar
          variant="health"
          percentage={vitals.health.percentage}
          className="mb-1.5"
        />

        <div className="text-[9px] font-mono text-outline uppercase tracking-tight flex items-center gap-1">
          <span className="w-1 h-1 bg-primary rounded-full shrink-0" />
          <span>{vitals.health.regenNote}</span>
        </div>
      </Card>

      {/* Card 2: ENERGIA (ST) */}
      <Card variant="compact" className="flex flex-col justify-between">
        <div className="flex items-center justify-between mb-1">
          <span className="font-label text-[10px] uppercase font-bold tracking-wider text-on-surface-variant flex items-center gap-1">
            <Zap className="w-3 h-3 text-secondary-container shrink-0" />
            <span>ENERGIA</span>
          </span>
          <Badge variant="warning" className="text-right whitespace-pre-line">
            {vitals.energy.statusLabel}
          </Badge>
        </div>

        <div className="flex items-baseline gap-1 my-1">
          <span className="font-mono text-xl font-bold text-on-surface">
            {vitals.energy.current}
          </span>
          <span className="font-mono text-xs text-outline">
            / {vitals.energy.max} ST
          </span>
        </div>

        <ProgressBar
          variant="energy"
          percentage={vitals.energy.percentage}
          className="mb-1.5"
        />

        <div className="text-[9px] font-mono text-outline uppercase tracking-tight flex items-center gap-1">
          <span className="w-1 h-1 bg-secondary rounded-full shrink-0" />
          <span>{vitals.energy.reserveNote}</span>
        </div>
      </Card>

      {/* Card 3: FOME (Barra Laranja/Ferrugem #EA580C) */}
      <Card variant="compact" className="flex flex-col justify-between">
        <div className="flex items-center justify-between mb-1">
          <span className="font-label text-[10px] uppercase font-bold tracking-wider text-on-surface-variant flex items-center gap-1">
            <Utensils className="w-3 h-3 text-hunger shrink-0" />
            <span>FOME</span>
          </span>
          <Badge variant="hunger" className="text-right whitespace-pre-line">
            {vitals.hunger.statusLabel}
          </Badge>
        </div>

        <div className="flex items-baseline gap-1 my-1">
          <span className="font-mono text-xl font-bold text-on-surface">
            {vitals.hunger.current}
          </span>
          <span className="font-mono text-xs text-outline">
            / {vitals.hunger.max}
          </span>
        </div>

        <ProgressBar
          variant="hunger"
          percentage={vitals.hunger.percentage}
          className="mb-1.5"
        />

        <div className="text-[9px] font-mono text-outline uppercase tracking-tight flex items-center gap-1">
          <span className="w-1 h-1 bg-hunger rounded-full shrink-0" />
          <span>{vitals.hunger.penaltyNote}</span>
        </div>
      </Card>

      {/* Card 4: SEDE (Barra Azul/Ciano #0284C7) */}
      <Card variant="compact" className="flex flex-col justify-between">
        <div className="flex items-center justify-between mb-1">
          <span className="font-label text-[10px] uppercase font-bold tracking-wider text-on-surface-variant flex items-center gap-1">
            <Droplets className="w-3 h-3 text-thirst shrink-0" />
            <span>SEDE</span>
          </span>
          <Badge variant="thirst" className="text-right whitespace-pre-line">
            {vitals.thirst.statusLabel}
          </Badge>
        </div>

        <div className="flex items-baseline gap-1 my-1">
          <span className="font-mono text-xl font-bold text-on-surface">
            {vitals.thirst.current}
          </span>
          <span className="font-mono text-xs text-outline">
            / {vitals.thirst.max}
          </span>
        </div>

        <ProgressBar
          variant="thirst"
          percentage={vitals.thirst.percentage}
          className="mb-1.5"
        />

        <div className="text-[9px] font-mono text-outline uppercase tracking-tight flex items-center gap-1">
          <span className="w-1 h-1 bg-thirst rounded-full shrink-0" />
          <span>{vitals.thirst.penaltyNote}</span>
        </div>
      </Card>

      {/* Card 5: CARGA (Sem barra de progresso verde, idêntico à Aba 3!) */}
      <Card variant="compact" className="flex flex-col justify-between">
        <div className="flex items-center justify-between mb-1">
          <span className="font-label text-[10px] uppercase font-bold tracking-wider text-on-surface-variant flex items-center gap-1">
            <Weight className="w-3 h-3 text-tertiary shrink-0" />
            <span>CARGA</span>
          </span>
          <Badge variant="success">{vitals.carryWeight.backpackLabel}</Badge>
        </div>

        <div className="flex items-baseline gap-1 my-1">
          <span className="font-mono text-lg font-bold text-on-surface">
            {vitals.carryWeight.currentKg}
            <span className="text-xs font-normal text-outline">kg</span>
          </span>
          <span className="font-mono text-[11px] text-outline">
            / {vitals.carryWeight.maxKg.toFixed(1)}kg
          </span>
        </div>

        <div className="text-[9px] font-mono text-tertiary tracking-tight truncate">
          {vitals.carryWeight.statusNote}
        </div>
      </Card>

      {/* Card 6: DESLOCAMENTO (Sem barra de progresso, idêntico à Aba 3!) */}
      <Card variant="compact" className="flex flex-col justify-between">
        <div className="flex items-center justify-between mb-1">
          <span className="font-label text-[10px] uppercase font-bold tracking-wider text-on-surface-variant flex items-center gap-1">
            <Footprints className="w-3 h-3 text-outline shrink-0" />
            <span>DESLOCAMENTO</span>
          </span>
          <Badge variant="neutral">{vitals.movement.metersLabel}</Badge>
        </div>

        <div className="flex items-baseline gap-1 my-1">
          <span className="font-mono text-lg font-bold text-on-surface">
            {vitals.movement.squaresPerTurn}{" "}
            <span className="text-xs text-outline font-normal">Quad/Turno</span>
          </span>
        </div>

        <div className="text-[9px] font-mono text-outline tracking-tight truncate">
          {vitals.movement.sprintNote}
        </div>
      </Card>
    </section>
  );
}
