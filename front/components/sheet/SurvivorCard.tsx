import React from "react";
import { SurvivorIdentity } from "@/back/domain/entities/SurvivorSheet";
import { Card } from "@/front/components/ui/Card";
import { Badge } from "@/front/components/ui/Badge";

export interface SurvivorCardProps {
  identity: SurvivorIdentity;
}

/**
 * COMPONENTE DA CASCA 2: SurvivorCard
 * Renderizado UMA ÚNICA VEZ abaixo do TopHeader.
 * Mantém o tamanho text-xl (sem leading-none) idêntico em todas as 5 abas.
 */
export function SurvivorCard({ identity }: SurvivorCardProps) {
  return (
    <Card variant="default">
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary-container/5 rounded-full blur-xl pointer-events-none" />
      <div className="flex justify-between items-start mb-2">
        <div>
          <h1 className="font-headline text-xl font-bold tracking-tight text-on-surface uppercase">
            {identity.name}
          </h1>
          <p className="text-xs text-on-surface-variant font-medium mt-0.5">
            {identity.age} anos • {identity.occupation}
          </p>
        </div>
      </div>

      {/* Divisor inferior com Badge de Status da Ficha */}
      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-surface-variant/60">
        <Badge variant={identity.status === "ATIVA" ? "active" : "neutral"}>
          FICHA {identity.status}
        </Badge>
      </div>
    </Card>
  );
}
