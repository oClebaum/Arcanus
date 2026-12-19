---
doc_type: implementation-tasks
domain: character-sheet
jira_issue: "MDR-1"
spec_ref: "specs/character-sheet/spec.md"
constitution_ref: "specs/constitution.md"
status: pending
version: "3.0.0"
last_updated: "2026-11-24"
---

# Plano de Tarefas (`tasks.md`) — Implementação `MDR-1`

> **Instrução para o Agente Executor:**  
> 1. **Gate Constitucional:** Leia `specs/constitution.md` antes de iniciar. Qualquer violação às regras constitucionais ou à separação `front/` (KISS), `api/` (Ponte) e `back/` (SOLID) deve abortar a execução imediatamente.  
> 2. Construa os componentes visuais aos poucos (primeiro `ui/`, depois a casca `sheet/`, depois as abas).

---

## Fase 0: Gate de Conformidade Constitucional
- [x] **TASK-0.1:** Auditar `specs/character-sheet/spec.md` e `specs/character-sheet/tasks.md` contra `specs/constitution.md`.

## Fase 1: Estrutura Base (`back/` SOLID + `api/` Ponte)
- [x] **TASK-1.1:** Criar em `back/domain/entities/` as entidades da ficha do *Livro do Sobrevivente* (`SurvivorSheet.ts`).
- [x] **TASK-1.2:** Criar em `back/application/` a porta `ISurvivorRepository.ts` e o caso de uso `GetSurvivorSheetUseCase.ts`.
- [x] **TASK-1.3:** Criar em `back/infrastructure/mocks/StaticSurvivorRepository.ts` os dados estáticos canônicos de *Davi "Marreta" Queiroz (Nível 5)*.
- [x] **TASK-1.4:** Criar na pasta `api/` o contrato `survivorContracts.ts` e o controller `SurvivorSheetController.ts` fazendo a ponte entre o `front/` e o `GetSurvivorSheetUseCase` do `back/`.

## Fase 2: Componentes Essenciais de UI (`front/components/ui/` — KISS)
- [x] **TASK-2.1:** Configurar Tailwind CSS e criar `front/lib/utils.ts` (`cn`).
- [x] **TASK-2.2:** Criar os 5 componentes base essenciais em `front/components/ui/`:
  - `Card.tsx`
  - `SectionTitle.tsx`
  - `ProgressBar.tsx`
  - `Badge.tsx`
  - `Button.tsx`

## Fase 3: Casca Fixa do Celular (`front/components/sheet/` — KISS)
- [x] **TASK-3.1:** Criar `TopHeader.tsx` (`FIM VELADO` + botões `A4` e `Menu / Opções da Ficha` com `p-1` e menu dropdown para *"Entrar"* / opções logadas).
- [x] **TASK-3.2:** Criar `SurvivorCard.tsx` (Nome `text-xl`, ocupação e badge `● FICHA ATIVA`).
- [x] **TASK-3.3:** Criar `VitalResources.tsx` (Grid 3x2: Vida, Energia, Fome, Sede, Carga sem barra verde e Deslocamento).
- [x] **TASK-3.4:** Criar `BottomTabBar.tsx` (5 abas com ícones `text-lg mb-0.5`).
- [x] **TASK-3.5:** Criar `SheetLayout.tsx` unindo os 4 componentes fixos acima em uma única casca compartilhada (Mobile por abas e Desktop em Grid).

## Fase 4: As 5 Abas e a Folha de Impressão A4
- [x] **TASK-4.1:** Criar `AttributesTab.tsx` (Aba 1) usando os componentes de `ui/`.
- [x] **TASK-4.2:** Criar `SkillsTab.tsx` (Aba 2) usando os componentes de `ui/`.
- [x] **TASK-4.3:** Criar `InventoryTab.tsx` (Aba 3) usando os componentes de `ui/`.
- [x] **TASK-4.4:** Criar `StressTab.tsx` (Aba 4) usando os componentes de `ui/`.
- [x] **TASK-4.5:** Criar `BiographyTab.tsx` (Aba 5) usando os componentes de `ui/`.
- [x] **TASK-4.6:** Criar `PrintableSheetA4.tsx` para impressão A4 (`window.print()`).
