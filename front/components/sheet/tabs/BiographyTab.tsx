import React from "react";
import { ScrollText, CalendarClock, Radio } from "lucide-react";
import { BiographySectionData } from "@/back/domain/entities/SurvivorSheet";
import { Card } from "@/front/components/ui/Card";
import { SectionTitle } from "@/front/components/ui/SectionTitle";
import { Badge } from "@/front/components/ui/Badge";
import { Button } from "@/front/components/ui/Button";

export interface BiographyTabProps {
  data: BiographySectionData;
}

/**
 * ABA 5: BiographyTab
 * Usa os mesmos componentes base (SectionTitle branco #E2E2E8 e Card #1A1C20),
 * eliminando 100% a divergência de paleta e estrutura que havia no protótipo do Stitch.
 */
export function BiographyTab({ data }: BiographyTabProps) {
  return (
    <div className="space-y-4">
      {/* Seção 1: História do Personagem */}
      <section className="space-y-2.5">
        <SectionTitle
          icon={<ScrollText className="w-3.5 h-3.5" />}
          title="HISTÓRIA DO SOBREVIVENTE"
        />

        <Card variant="default" className="space-y-2">
          <div className="pb-2 border-b border-surface-variant/60 flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold text-on-surface-variant uppercase">
              {data.originTag}
            </span>
          </div>
          <p className="text-xs text-on-surface leading-relaxed">
            {data.backstory}
          </p>
        </Card>
      </section>

      {/* Seção 2: Acontecimentos da Sessão / Diário */}
      <section className="space-y-2.5">
        <SectionTitle
          icon={<CalendarClock className="w-3.5 h-3.5" />}
          title="ACONTECIMENTOS DA SESSÃO"
          rightAction={<Button variant="amber">+ Nova Nota</Button>}
        />

        <div className="space-y-2.5">
          {data.sessionLogs.map((log, index) => (
            <Card
              key={log.id}
              variant={index === 0 ? "highlight" : "default"}
              className="space-y-1.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-headline text-xs font-bold text-on-surface uppercase">
                    {log.sessionTitle}
                  </h3>
                  <span className="font-mono text-[9px] text-outline">
                    {log.dateAndSector}
                  </span>
                </div>
                <Badge variant="neutral">{log.tag}</Badge>
              </div>

              <p className="text-xs text-on-surface-variant leading-relaxed">
                {log.summary}
              </p>

              <div className="pt-1.5 border-t border-surface-variant/60 font-mono text-[10px] text-outline">
                Consequência: {log.mechanicalOutcome}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Seção 3: Anotações Táticas */}
      <section className="space-y-2.5">
        <SectionTitle
          icon={<Radio className="w-3.5 h-3.5" />}
          title="ANOTAÇÕES TÁTICAS & INTELIGÊNCIA"
        />

        <Card variant="default" className="space-y-2">
          <p className="text-xs text-on-surface-variant leading-relaxed">
            {data.tacticalNotes}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {data.pointsOfInterestTags.map((tag) => (
              <Badge key={tag} variant="neutral">
                {tag}
              </Badge>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
