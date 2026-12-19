import React from "react";
import { Medal, Star, Lock, Eye, Handshake, Dices } from "lucide-react";
import { AttributesSectionData } from "@/back/domain/entities/SurvivorSheet";
import { Card } from "@/front/components/ui/Card";
import { SectionTitle } from "@/front/components/ui/SectionTitle";
import { Badge } from "@/front/components/ui/Badge";
import { Button } from "@/front/components/ui/Button";

export interface AttributesTabProps {
  data: AttributesSectionData;
}

/**
 * ABA 1: AttributesTab
 * Constrói a matriz de Atributos Primários (com Estrela Nível 5 ⭐) e Secundários
 * usando exclusivamente os componentes base de front/components/ui/.
 */
export function AttributesTab({ data }: AttributesTabProps) {
  return (
    <div className="space-y-4">
      {/* Banner de Alocação de Pontos */}
      <Card variant="default" className="border-l-4 border-l-primary-container">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="font-headline text-xs font-bold text-on-surface uppercase">
              {data.distributedPoints} / {data.maxPoints} Pontos Distribuídos
            </div>
            <p className="text-[10px] font-mono text-outline mt-0.5 flex items-center gap-1">
              <Lock className="w-3 h-3 text-secondary shrink-0" />
              <span>Distribuição e Estrela de Nível 5 são IMUTÁVEIS após salvar</span>
            </p>
          </div>
          <Badge variant="warning">Nível 5</Badge>
        </div>
      </Card>

      {/* Atributos Primários (Com Estrela de Especialização Nível 5) */}
      <section className="space-y-2.5">
        <SectionTitle
          icon={<Medal className="w-3.5 h-3.5" />}
          title="ATRIBUTOS PRIMÁRIOS (TRILHA NÍVEL 5)"
        />

        <div className="space-y-2.5">
          {data.primaryAttributes.map((attr) => (
            <Card
              key={attr.key}
              variant={attr.isSpecializedStar ? "highlight" : "default"}
              className="space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-headline text-sm font-bold text-on-surface uppercase">
                      {attr.name} ({attr.key})
                    </h3>
                    {attr.isSpecializedStar ? (
                      <Badge variant="warning">
                        <Star className="w-3 h-3 fill-current" />
                        <span>Trilha Ativa</span>
                      </Badge>
                    ) : (
                      <Badge variant="neutral">
                        <Star className="w-3 h-3" />
                        <span>Bloqueada</span>
                      </Badge>
                    )}
                  </div>
                  {attr.trailName && (
                    <p className="text-[10px] font-mono text-secondary mt-0.5">
                      ★ {attr.trailName}
                    </p>
                  )}
                </div>

                {/* Pontos e Modificador */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="px-2 py-1 rounded bg-surface-container-lowest border border-surface-variant text-center">
                    <div className="text-[8px] font-mono text-outline uppercase">
                      Pontos
                    </div>
                    <div className="font-mono text-xs font-bold text-on-surface">
                      {attr.points} pts
                    </div>
                  </div>
                  <div className="px-2 py-1 rounded bg-surface-container-highest border border-surface-variant text-center">
                    <div className="text-[8px] font-mono text-outline uppercase">
                      Mod
                    </div>
                    <div className="font-mono text-xs font-bold text-primary">
                      +{attr.modifier}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-surface-variant/60">
                <div className="text-[10px] text-outline leading-snug">
                  <span className="text-on-surface-variant font-medium">
                    {attr.impactDescription}
                  </span>{" "}
                  • {attr.scopeDescription}
                </div>
                <Button variant="primary" className="shrink-0">
                  <Dices className="w-3.5 h-3.5" />
                  <span>{attr.diceFormula}</span>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Atributos Secundários (Sem Estrela) */}
      <section className="space-y-2.5">
        <SectionTitle
          icon={<Eye className="w-3.5 h-3.5" />}
          title="ATRIBUTOS SECUNDÁRIOS (UTILIDADE)"
        />

        <div className="space-y-2.5">
          {data.secondaryAttributes.map((attr) => (
            <Card key={attr.key} variant="default" className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {attr.key === "PER" ? (
                    <Eye className="w-4 h-4 text-primary shrink-0" />
                  ) : (
                    <Handshake className="w-4 h-4 text-secondary shrink-0" />
                  )}
                  <h3 className="font-headline text-sm font-bold text-on-surface uppercase">
                    {attr.name} ({attr.key})
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="px-2 py-1 rounded bg-surface-container-lowest border border-surface-variant text-center">
                    <div className="text-[8px] font-mono text-outline uppercase">
                      Pontos
                    </div>
                    <div className="font-mono text-xs font-bold text-on-surface">
                      {attr.points} pts
                    </div>
                  </div>
                  <div className="px-2 py-1 rounded bg-surface-container-highest border border-surface-variant text-center">
                    <div className="text-[8px] font-mono text-outline uppercase">
                      Mod
                    </div>
                    <div className="font-mono text-xs font-bold text-primary">
                      +{attr.modifier}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-surface-variant/60">
                <div className="text-[10px] text-outline leading-snug">
                  {attr.scopeDescription}
                </div>
                <Button variant="secondary" className="shrink-0">
                  <Dices className="w-3.5 h-3.5 text-primary" />
                  <span>{attr.diceFormula}</span>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
