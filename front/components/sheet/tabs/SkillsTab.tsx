import React from "react";
import { Zap, Lock, CheckCircle2, Eye, Handshake } from "lucide-react";
import { SkillsSectionData } from "@/back/domain/entities/SurvivorSheet";
import { Card } from "@/front/components/ui/Card";
import { SectionTitle } from "@/front/components/ui/SectionTitle";
import { Badge } from "@/front/components/ui/Badge";

export interface SkillsTabProps {
  data: SkillsSectionData;
}

/**
 * ABA 2: SkillsTab
 * Exibe a Trilha de Especialização Nível 5 (desbloqueadas vs. bloqueadas com cadeado 🔒)
 * e as Passivas de Utilidade (Percepção e Carisma).
 */
export function SkillsTab({ data }: SkillsTabProps) {
  return (
    <div className="space-y-4">
      {/* Cabeçalho da Trilha Especializada */}
      <Card variant="highlight">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="font-headline text-xs font-bold text-on-surface uppercase">
              {data.activeTrailTitle}
            </h3>
            <p className="text-[10px] font-mono text-secondary mt-0.5">
              {data.activeTrailSubtitle}
            </p>
          </div>
          <Badge variant="warning">Nível 5+</Badge>
        </div>
      </Card>

      {/* Lista de Habilidades da Trilha */}
      <section className="space-y-2.5">
        <SectionTitle
          icon={<Zap className="w-3.5 h-3.5" />}
          title="HABILIDADES DA TRILHA (CAPÍTULO 8)"
        />

        <div className="space-y-2.5">
          {data.trailSkills.map((skill) => (
            <Card
              key={skill.id}
              variant={skill.isUnlocked ? "default" : "locked"}
              className="space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {skill.isUnlocked ? (
                    <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-outline shrink-0" />
                  )}
                  <div>
                    <h3 className="font-headline text-xs font-bold text-on-surface uppercase">
                      Nível {skill.levelRequired} • {skill.name}
                    </h3>
                    <span className="text-[9px] font-mono text-outline">
                      Requisito: {skill.requirementsText}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {skill.energyCost && (
                    <Badge variant="warning">{skill.energyCost} ST</Badge>
                  )}
                  <Badge variant={skill.isUnlocked ? "success" : "neutral"}>
                    {skill.isUnlocked ? skill.type : "Bloqueada"}
                  </Badge>
                </div>
              </div>

              <p className="text-xs text-on-surface-variant leading-relaxed">
                {skill.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Passivas de Utilidade (Percepção e Carisma) */}
      <section className="space-y-2.5">
        <SectionTitle
          icon={<Eye className="w-3.5 h-3.5" />}
          title="PASSIVAS DE UTILIDADE (PERCEPÇÃO & CARISMA)"
        />

        <div className="space-y-2.5">
          {data.utilityPassives.map((passive) => (
            <Card key={passive.id} variant="default" className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {passive.attribute === "Percepção" ? (
                    <Eye className="w-4 h-4 text-primary shrink-0" />
                  ) : (
                    <Handshake className="w-4 h-4 text-secondary shrink-0" />
                  )}
                  <h3 className="font-headline text-xs font-bold text-on-surface uppercase">
                    {passive.name}
                  </h3>
                </div>
                <Badge variant="neutral">{passive.attribute}</Badge>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {passive.description}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
