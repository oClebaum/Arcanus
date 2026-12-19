import React from "react";
import { SurvivorSheet } from "@/back/domain/entities/SurvivorSheet";

export interface PrintableSheetA4Props {
  sheet: SurvivorSheet;
}

/**
 * COMPONENTE DE IMPRESSÃO A4: PrintableSheetA4
 * Oculto na tela interativa (hidden) e exibido exclusivamente ao imprimir (print:block).
 * Diagramado em fundo branco e alto contraste preto/cinza para folha A4 física.
 */
export function PrintableSheetA4({ sheet }: PrintableSheetA4Props) {
  const { identity, vitals, attributes, skills, inventory, stress, biography } =
    sheet;

  return (
    <div className="hidden print:block bg-white text-black p-6 font-body text-xs max-w-[210mm] mx-auto space-y-4">
      {/* Cabeçalho A4 */}
      <header className="border-b-2 border-black pb-3 flex items-start justify-between">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-600">
            FICHA OFICIAL DE SOBREVIVENTE • RPG FIM VELADO (FORTALEZA 2020)
          </div>
          <h1 className="font-headline text-2xl font-bold uppercase mt-0.5">
            {identity.name}
          </h1>
          <p className="text-xs text-neutral-700">
            {identity.age} anos • {identity.occupation}
          </p>
        </div>
        <div className="text-right font-mono">
          <div className="border border-black px-2 py-1 font-bold text-sm">
            NÍVEL {identity.level}
          </div>
          <div className="text-[10px] mt-1">STATUS: [{identity.status}]</div>
        </div>
      </header>

      {/* Recursos Vitais 3x2 para Marcação a Lápis */}
      <section className="grid grid-cols-3 gap-2 font-mono">
        <div className="border border-black p-2">
          <div className="text-[10px] font-bold uppercase">1. VIDA (PV)</div>
          <div className="text-base font-bold">
            {vitals.health.current} / {vitals.health.max} PV
          </div>
        </div>
        <div className="border border-black p-2">
          <div className="text-[10px] font-bold uppercase">2. ENERGIA (ST)</div>
          <div className="text-base font-bold">
            {vitals.energy.current} / {vitals.energy.max} ST
          </div>
        </div>
        <div className="border border-black p-2">
          <div className="text-[10px] font-bold uppercase">
            3. FOME ({vitals.hunger.stageLabel})
          </div>
          <div className="text-base font-bold">
            {vitals.hunger.current} / {vitals.hunger.max}
          </div>
        </div>
        <div className="border border-black p-2">
          <div className="text-[10px] font-bold uppercase">
            4. SEDE ({vitals.thirst.stageLabel})
          </div>
          <div className="text-base font-bold">
            {vitals.thirst.current} / {vitals.thirst.max}
          </div>
        </div>
        <div className="border border-black p-2">
          <div className="text-[10px] font-bold uppercase">5. CARGA</div>
          <div className="text-base font-bold">
            {vitals.carryWeight.currentKg}kg / {vitals.carryWeight.maxKg}kg
          </div>
        </div>
        <div className="border border-black p-2">
          <div className="text-[10px] font-bold uppercase">6. DESLOCAMENTO</div>
          <div className="text-base font-bold">
            {vitals.movement.squaresPerTurn} Quad/Turno
          </div>
        </div>
      </section>

      {/* Corpo A4 em 2 Colunas */}
      <div className="grid grid-cols-2 gap-4">
        {/* Coluna Esquerda: Atributos, Salvaguarda e Estresse */}
        <div className="space-y-3">
          <div className="border border-black p-2.5 space-y-1.5">
            <h2 className="font-headline font-bold uppercase border-b border-black pb-1">
              ATRIBUTOS ({attributes.distributedPoints}/{attributes.maxPoints} PTS)
            </h2>
            {[
              ...attributes.primaryAttributes,
              ...attributes.secondaryAttributes,
            ].map((attr) => (
              <div
                key={attr.key}
                className="flex items-center justify-between font-mono py-0.5 border-b border-neutral-200"
              >
                <span>
                  {attr.isSpecializedStar ? "★ " : ""}
                  <strong>{attr.name}</strong> ({attr.key})
                </span>
                <span>
                  {attr.points} pts | <strong>MOD +{attr.modifier}</strong> (
                  {attr.diceFormula})
                </span>
              </div>
            ))}
          </div>

          <div className="border border-black p-2.5 space-y-1.5">
            <h2 className="font-headline font-bold uppercase border-b border-black pb-1">
              SALVAGUARDA & ESTRESSE ({stress.totalStressMarks}/9 MARCAS)
            </h2>
            <div className="font-mono text-[11px]">
              Último Suspiro (0 PV): Sucessos [{stress.savingThrow.successes}/3]
              • Falhas [{stress.savingThrow.failures}/3]
            </div>
            {stress.stages.map((st) => (
              <div key={st.stageNumber} className="text-[11px]">
                <strong>{st.name}:</strong> [{st.filledMarks}/{st.totalMarks}] —{" "}
                {st.effectDescription}
              </div>
            ))}
          </div>
        </div>

        {/* Coluna Direita: Habilidades, Inventário e História */}
        <div className="space-y-3">
          <div className="border border-black p-2.5 space-y-1.5">
            <h2 className="font-headline font-bold uppercase border-b border-black pb-1">
              {skills.activeTrailTitle}
            </h2>
            {skills.trailSkills.map((sk) => (
              <div key={sk.id} className="text-[11px]">
                <strong>
                  [Nv.{sk.levelRequired}] {sk.name}:
                </strong>{" "}
                {sk.description}
              </div>
            ))}
          </div>

          <div className="border border-black p-2.5 space-y-1.5">
            <h2 className="font-headline font-bold uppercase border-b border-black pb-1">
              INVENTÁRIO ({inventory.items.length} ITENS)
            </h2>
            {inventory.items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between font-mono text-[11px] border-b border-neutral-200 py-0.5"
              >
                <span>
                  {item.isEquipped ? "[EQP] " : ""}
                  {item.name} (x{item.quantity})
                </span>
                <span>{item.totalWeightKg}kg</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Biografia no Rodapé A4 */}
      <div className="border border-black p-2.5 space-y-1">
        <h2 className="font-headline font-bold uppercase border-b border-black pb-1">
          HISTÓRIA & DIÁRIO DE SESSÃO
        </h2>
        <p className="text-[11px] leading-snug">{biography.backstory}</p>
      </div>
    </div>
  );
}
