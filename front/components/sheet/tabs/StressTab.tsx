import React from "react";
import {
  HeartPulse,
  Brain,
  AlertTriangle,
  Dices,
  Check,
  X,
} from "lucide-react";
import { StressSectionData } from "@/back/domain/entities/SurvivorSheet";
import { Card } from "@/front/components/ui/Card";
import { SectionTitle } from "@/front/components/ui/SectionTitle";
import { Badge } from "@/front/components/ui/Badge";
import { Button } from "@/front/components/ui/Button";

export interface StressTabProps {
  data: StressSectionData;
}

/**
 * ABA 4: StressTab
 * Exibe a Salvaguarda / Último Suspiro (3 caixas de Sucesso e 3 de Falha),
 * a Escala de Degradação Psicológica (9 marcas / 3 estágios) e as Penalidades.
 */
export function StressTab({ data }: StressTabProps) {
  return (
    <div className="space-y-4">
      {/* Seção 1: Salvaguarda / Último Suspiro */}
      <section className="space-y-2.5">
        <SectionTitle
          icon={<HeartPulse className="w-3.5 h-3.5" />}
          title="SALVAGUARDA / ÚLTIMO SUSPIRO (0 PV)"
        />

        <Card variant="default" className="space-y-3">
          <p className="text-[10px] font-mono text-outline">
            Liberado uma única vez quando o personagem chega a 0 de Vida (3d20
            sem modificador).
          </p>

          <div className="grid grid-cols-2 gap-2.5">
            {/* 3 Caixas de Sucesso */}
            <div className="p-2 rounded bg-surface-container-lowest border border-surface-variant space-y-1.5">
              <span className="font-mono text-[10px] font-bold text-tertiary uppercase block">
                Sucessos (10–19 | 20=3x)
              </span>
              <div className="flex items-center gap-2">
                {[1, 2, 3].map((box) => {
                  const isChecked = box <= data.savingThrow.successes;
                  return (
                    <div
                      key={box}
                      className={`w-7 h-7 rounded border flex items-center justify-center ${
                        isChecked
                          ? "bg-tertiary-container/40 border-tertiary text-tertiary"
                          : "bg-surface-container-low border-surface-variant text-outline"
                      }`}
                    >
                      {isChecked && <Check className="w-4 h-4" />}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3 Caixas de Falha */}
            <div className="p-2 rounded bg-surface-container-lowest border border-surface-variant space-y-1.5">
              <span className="font-mono text-[10px] font-bold text-primary uppercase block">
                Falhas (1–9 | 1=2x)
              </span>
              <div className="flex items-center gap-2">
                {[1, 2, 3].map((box) => {
                  const isFailed = box <= data.savingThrow.failures;
                  return (
                    <div
                      key={box}
                      className={`w-7 h-7 rounded border flex items-center justify-center ${
                        isFailed
                          ? "bg-primary-container/40 border-primary-container text-primary"
                          : "bg-surface-container-low border-surface-variant text-outline"
                      }`}
                    >
                      {isFailed && <X className="w-4 h-4" />}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <Button
            variant="secondary"
            disabled={!data.savingThrow.isAvailable}
            className="w-full py-2"
          >
            <Dices className="w-3.5 h-3.5 text-primary" />
            <span>Rolar Último Suspiro (3d20) — Stand-by (PV &gt; 0)</span>
          </Button>
        </Card>
      </section>

      {/* Seção 2: Escala de Degradação Psicológica (9 Marcas / 3 Estágios) */}
      <section className="space-y-2.5">
        <SectionTitle
          icon={<Brain className="w-3.5 h-3.5" />}
          title={`TRAUMAS & ESTRESSE (${data.totalStressMarks}/${data.maxStressMarks} MARCAS)`}
          rightAction={
            <Button variant="primary">
              <Dices className="w-3.5 h-3.5" />
              <span>1d20 Puro</span>
            </Button>
          }
        />

        <div className="space-y-2.5">
          {data.stages.map((stage) => (
            <Card
              key={stage.stageNumber}
              variant={stage.isActive ? "highlight" : "default"}
              className="space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-headline text-xs font-bold text-on-surface uppercase">
                    {stage.name}
                  </h3>
                  <span className="text-[9px] font-mono text-outline">
                    {stage.marksRange}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {[1, 2, 3].map((mark) => {
                    const isFilled = mark <= stage.filledMarks;
                    return (
                      <div
                        key={mark}
                        className={`w-4 h-4 rounded-sm border ${
                          isFilled
                            ? "bg-primary-container border-primary"
                            : "bg-surface-container-lowest border-surface-variant"
                        }`}
                      />
                    );
                  })}
                  <Badge variant={stage.isActive ? "danger" : "neutral"}>
                    {stage.isActive ? "Ativo" : "Inativo"}
                  </Badge>
                </div>
              </div>

              <p className="text-xs text-on-surface-variant leading-relaxed">
                {stage.effectDescription}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Seção 3: Penalidades e Condições */}
      <section className="space-y-2.5">
        <SectionTitle
          icon={<AlertTriangle className="w-3.5 h-3.5" />}
          title="PENALIDADES & CONDIÇÕES ATIVAS"
        />

        <div className="space-y-2.5">
          {data.activeConditions.map((cond) => (
            <Card key={cond.id} variant="default" className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-headline text-xs font-bold text-on-surface uppercase">
                  {cond.name}
                </h3>
                <Badge
                  variant={
                    cond.sourceType === "Automático do Sistema"
                      ? "warning"
                      : "danger"
                  }
                >
                  {cond.sourceType}
                </Badge>
              </div>
              <p className="text-[11px] font-mono text-on-surface-variant">
                • Efeito: {cond.effectDescription}
              </p>
              <p className="text-[10px] font-mono text-outline">
                • Origem: {cond.originDescription} | Remoção:{" "}
                {cond.removalCondition}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
