---
doc_type: feature-specification
domain: character-sheet
jira_issue: "MDR-1"
epic_ref: "MDR-4"
title: "Esboço Visual da Ficha de RPG Mobile-First, Desktop e Impressa (Front KISS + API + Back SOLID)"
status: ready-for-implementation
version: "3.0.0"
last_updated: "2026-11-24"
---

# Especificação Funcional e Visual (`spec.md`) — `MDR-1`

## 1. Objetivo da História (`MDR-1`)
> **Descrição no Jira (`MDR-1`):**  
> *"Preciso de um esboço de uma ficha de RPG Mobile First que atenda que está escrito no Livro no Confluence. Inicialmente não deve ter cálculos matemáticos, por agora, eu quero apenas a ficha impressa e responsiva tanto para o Computador, mas, principalmente para o celular/tablet."*

Construir a **Ficha de Sobrevivente — Fim Velado** passo a passo a partir dos **componentes essenciais do React** em `front/components/`, consumindo os dados demonstrativos através da ponte `api/` conectada ao `back/` (sem cálculos matemáticos nesta etapa).

---

## 2. Construção Incremental por Componentes (Do Zero no `front/`)

### Etapa 1: Os 5 Componentes Base (`front/components/ui/`)
Antes de montar qualquer tela completa, devem existir os 5 blocos fundamentais:
1. `<Card />`: Container `#1A1C20` com borda `#333539` e cantos `rounded-lg`.
2. `<SectionTitle />`: Título `<h2>` em branco `#E2E2E8`, `text-xs`, uppercase, `Space Grotesk`, com ícone vermelho à esquerda.
3. `<ProgressBar />`: Barra retangular `h-1.5 rounded-sm border border-surface-variant` com variantes `'health'` (`#C92A2A`), `'energy'` (`#D97707`), `'hunger'` (`#EA580C`) e `'thirst'` (`#0284C7`).
4. `<Badge />`: Selos táticos padronizados (`FICHA ATIVA`, `81% ESTÁVEL`, `64% OPERACIONAL`, `75% SACIADO`, `60% HIDRATADO`, `Equipada`, `6m Padrão`).
5. `<Button />`: Botões padronizados (`A4`, `Menu / Opções da Ficha` com `p-1`, e botões de seção).

### Etapa 2: A Casca Fixa do Celular (`front/components/sheet/`)
Montada uma única vez em `SheetLayout.tsx`:
1. `<TopHeader />`: Ícone escudo + `"FIM VELADO"` à esquerda; à direita, botão `A4` e botão `Menu / Opções da Ficha` (`p-1`).
   - **Comportamento do Menu de Opções:** Quando deslogado, exibe a opção **"Entrar"**. Após o login, a opção **"Entrar"** desaparece e dá lugar às opções autenticadas (**"Rolar dados"**, **"Entrar na mesa"**, **"Criar uma mesa"**, etc.).
2. `<SurvivorCard />`: Nome em `text-xl` (sem `leading-none`), subtítulo `34 anos • Ex-Bombeiro Militar (CBMCE)` e divisor com `● FICHA ATIVA`.
3. `<VitalResources />`: Grid **3x2 (6 cards)**:
   - Linha 1: `VIDA` (`26 / 32 PV`, barra Carmesim `#C92A2A`) e `ENERGIA` (`18 / 28 ST`, barra Âmbar `#D97707`).
   - Linha 2: `FOME` (máximo fixo de `20`, ex.: `17 / 20`, barra Laranja/Ferrugem `#EA580C`) e `SEDE` (máximo fixo de `20`, ex.: `14 / 20`, barra Azul/Ciano `#0284C7`), ambas divididas em **4 estágios**:
     1. **De `20/20` até `16/20`:** `Saciado` / `Hidratado`
     2. **De `15/20` até `11/20`:** `Fome Leve` / `Sede Leve`
     3. **De `10/20` até `6/20`:** `Com Fome` / `Com Sede`
     4. **De `5/20` até `0/20`:** `Faminto` / `Desidratado`
   - Linha 3: `CARGA` (`22.4kg / 52.0kg`, sem barra verde) e `DESLOCAMENTO` (`3 Quad/Turno`, sem barra).
4. `<BottomTabBar />`: Barra fixa inferior com as 5 abas (`Atributos`, `Perícias`, `Inventário`, `Estresse`, `Histórico`).

### Etapa 3: As 5 Abas e a Folha A4 (`front/components/sheet/tabs/` e `PrintableSheetA4.tsx`)
1. `AttributesTab.tsx` (Aba 1): Contador `24/24 Pontos`, Primários (`FOR ⭐`, `AGI`, `INT`) e Secundários (`PER`, `CAR`).
2. `SkillsTab.tsx` (Aba 2): Trilha da Força (*Mão Pesada* ativa; Níveis 6, 7, 10 e 13 bloqueados com cadeado 🔒) e Passivas PER/CAR.
3. `InventoryTab.tsx` (Aba 3): Diagnóstico de Carga (Cap. 5), Slots (Roupa do Corpo, Mãos com *Taco Reforçado*, Mochila Tática) e Lista de 7 Itens.
4. `StressTab.tsx` (Aba 4): Salvaguarda / Último Suspiro (3 caixas Sucesso / 3 Falha), Escala de Estresse 3/9 (*Tremores Motores* ativo) e Condições/Penalidades.
5. `BiographyTab.tsx` (Aba 5): História do Sobrevivente, Diário de Sessões 01–03 e Anotações Táticas (usando `<SectionTitle />` branco e `<Card />` padrão).
6. `PrintableSheetA4.tsx`: Folha A4 em fundo branco (`hidden print:block`) acionada pelo botão `A4` (`window.print()`).
