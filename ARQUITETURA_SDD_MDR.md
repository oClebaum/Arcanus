# Arquitetura Spec-Driven Development (SDD) — Front (KISS) + API (Ponte) + Back (SOLID & Clean Architecture)

> **Documento de Auditoria Arquitetural (v3.0 — Front KISS + API Bridge + Back Clean Architecture & SOLID)**  
> **Projeto:** Mesa de RPG — Fim Velado (`MDR`)  
> **Fontes Auditadas:**
> - **Jira Epic (`MDR-4`):** *Aplicação Web Mobile-First: Mesa RPG - Fim Velado* (Propósito, Visão e Constituição Global)
> - **Jira User Story (`MDR-1`):** *Aplicação Web Mobile-First: Mesa RPG - Fim Velado* (Entrega 1: Esboço Visual Mobile-First, Desktop e Impressão A4 sem cálculos matemáticos)
> - **Confluence (`CwEB`):** *LIVRO DO SOBREVIVENTE - FIM VELADO* (Capítulos 1 a 10 — Fonte Canônica de Regras)

---

## Sumário

1. [Visão Macro da Arquitetura: `front/` (KISS) ↔ `api/` (Ponte) ↔ `back/` (SOLID & Clean Architecture)](#1-visão-macro-da-arquitetura-front-kiss--api-ponte--back-solid--clean-architecture)
2. [Árvore Oficial de Pastas do Projeto](#2-árvore-oficial-de-pastas-do-projeto)
3. [Detalhamento das 3 Camadas do Código (`front/`, `api/`, `back/`)](#3-detalhamento-das-3-camadas-do-código-front-api-back)
4. [Padrão Ouro Visual e Componentes Base do Front (`components/ui/`)](#4-padrão-ouro-visual-e-componentes-base-do-front-componentsui)
5. [Arquivo 1: `specs/constitution.md` (Conteúdo Integral)](#5-arquivo-1-specsconstitutionmd-conteúdo-integral)
6. [Arquivo 2: `specs/character-sheet/spec.md` — Referente à `MDR-1` (Conteúdo Integral)](#6-arquivo-2-specscharacter-sheetspecmd--referente-à-mdr-1-conteúdo-integral)
7. [Arquivo 3: `specs/character-sheet/tasks.md` — Referente à `MDR-1` (Conteúdo Integral)](#7-arquivo-3-specscharacter-sheettasksmd--referente-à-mdr-1-conteúdo-integral)
8. [Checklist de Auditoria para Aprovação](#8-checklist-de-auditoria-para-aprovação)

---

## 1. Visão Macro da Arquitetura: `front/` (KISS) ↔ `api/` (Ponte) ↔ `back/` (SOLID & Clean Architecture)

O projeto separa fisicamente as responsabilidades em **três pastas irmãs** (`front/`, `api/`, `back/`) governadas pela pasta `specs/`:

```mermaid
flowchart LR
    subgraph FRONT["1. Pasta front/ (Filosofia KISS)"]
        UI["Componentes Base (ui/)\nCard, Badge, ProgressBar,\nSectionTitle, Button"]
        SHEET["Casca & Telas (sheet/)\nSheetLayout + 5 Abas +\nFolha A4 (@media print)"]
        LS[("LocalStorage\n(Rascunho Não Salvo)")]
    end

    subgraph API["2. Pasta api/ (A Ponte)"]
        ROUTES["Rotas & Controllers\n(Recebe o clique do botão\ndo Front e aciona o Back)"]
        DTOS["Contratos & DTOs\n(Tipagem da requisição\ne resposta)"]
    end

    subgraph BACK["3. Pasta back/ (SOLID & Clean Architecture)"]
        APP["Application (Use Cases & Ports)\nSalvarFicha, RolarDados,\nCalcularAtributos, SubirNivel"]
        DOM["Domain (Núcleo Puro)\nEntidades e Regras do Livro\ndo Sobrevivente + Leis MDR-4"]
        INFRA["Infrastructure (Adapters)\nRepositórios Supabase / Auth /\nMocks Iniciais"]
    end

    SB[("Supabase Cloud\n(PostgreSQL + Auth + RLS)")]

    UI --> SHEET
    SHEET -.->|"Edição em andamento\n(Rascunho)"| LS
    SHEET -->|"Clique em Botão\n(Ex: Salvar, Rolar Dado)"| ROUTES
    ROUTES --> DTOS
    ROUTES -->|"Invoca Caso de Uso"| APP
    APP --> DOM
    INFRA -.->|"Implementa Porta (DIP)"| APP
    INFRA --> SB
```

### Por que essa divisão resolve todos os problemas?
1. **No `front/` reina o KISS (*Keep It Simple, Stupid*):**
   - O Front **não faz cálculos matemáticos** e **não processa regras complexas**. Ele apenas renderiza componentes React simples e bonitos (`ui/` e `sheet/`).
   - Como o Cabeçalho (`TopHeader`), o Card do Jogador (`SurvivorCard`), os Recursos Vitais (`VitalResources`) e a Barra Inferior (`BottomTabBar`) são componentes React únicos dentro de `SheetLayout.tsx`, **todas as 5 abas têm garantidamente o mesmo tamanho, a mesma estrutura de código e a mesma paleta de cores**.
2. **Na `api/` fica a Ponte explícita:**
   - Quando o jogador clica em um botão no `front/` (ex.: botão *"Salvar"*, *"Rolar 1d20 + Mod"*, *"Usar Item"* ou *"Subir Nível"*), o botão chama uma rota/função da pasta `api/`.
   - A `api/` traduz o clique do botão e aciona o *Use Case* correspondente dentro do `back/`.
3. **No `back/` reinam o SOLID e a Clean Architecture:**
   - Onde a lógica realmente exige rigor (fórmulas do *Livro do Sobrevivente*, travas de imutabilidade, validação das 7 leis constitucionais do Epic `MDR-4` e persistência oficial no **Supabase**), o código é organizado em `domain/`, `application/` e `infrastructure/` seguindo **S.O.L.I.D.** à risca.

---

## 2. Árvore Oficial de Pastas do Projeto

```text
Fim Velado/
├── ARQUITETURA_SDD_MDR.md                    # 📄 Este documento mestre de auditoria
│
├── specs/                                    # 🧭 NÚCLEO SPEC-DRIVEN DEVELOPMENT (Fonte de Verdade)
│   ├── constitution.md                       # Lei Maior Inviolável (MDR-4 + Front KISS + Back SOLID)
│   ├── character-sheet/                      # 📦 Domínio: Ficha de Sobrevivente (Inaugurado pela MDR-1)
│   │   ├── spec.md                           # Especificação funcional e visual da MDR-1
│   │   └── tasks.md                          # Plano de tarefas passo a passo da MDR-1
│   ├── dice-roller/                          # 🔜 [Futuras Stories do MDR-4] Rolagem de Dados e Histórico
│   ├── campaign-table/                       # 🔜 [Futuras Stories do MDR-4] Mesas, Mestre, Jogadores e Sync
│   └── rules-engine/                         # 🔜 [Futuras Stories do MDR-4] Motor Matemático do Livro
│
├── front/                                    # 🎨 1. FRONTEND (Padrão KISS — React + Next.js + Tailwind CSS)
│   ├── app/                                  # Rotas de página e estilos globais (layout.tsx, page.tsx, globals.css)
│   ├── components/
│   │   ├── ui/                               # 🧱 Componentes Base Essenciais (Padronizam tamanhos e cores!)
│   │   │   ├── Card.tsx                      # Card tático único (#1A1C20, borda #333539, rounded-lg, p-3)
│   │   │   ├── SectionTitle.tsx              # Título h2 único (branco #E2E2E8, text-xs, ícone vermelho)
│   │   │   ├── ProgressBar.tsx               # Barra fina h-1.5 (apenas 'health' #C92A2A ou 'energy' #D97707)
│   │   │   ├── Badge.tsx                     # Selos (Ficha Ativa, 81% Estável, 64% Operacional, Equipada)
│   │   │   └── Button.tsx                    # Botões táticos (A4, Emergência p-1, Ações)
│   │   │
│   │   └── sheet/                            # 📋 Componentes da Ficha de Sobrevivente
│   │       ├── SheetLayout.tsx               # Casca Única: renderiza 1 só vez o Topo, Nome, Recursos e BottomBar
│   │       ├── TopHeader.tsx                 # Barra fixa "FIM VELADO" + botão A4 + botão Emergência (p-1)
│   │       ├── SurvivorCard.tsx              # Card do Nome (text-xl), Idade/Ocupação e badge "FICHA ATIVA"
│   │       ├── VitalResources.tsx            # Grid 2x2 (Vida, Energia, Carga sem barra verde, Deslocamento)
│   │       ├── BottomTabBar.tsx              # Barra inferior fixa com as 5 abas (ícones text-lg mb-0.5)
│   │       ├── tabs/                         # Conteúdo específico de cada aba (usa exclusivamente components/ui/)
│   │       │   ├── AttributesTab.tsx         # Aba 1: Atributos Primários (FOR ⭐, AGI, INT) e Secundários (PER, CAR)
│   │       │   ├── SkillsTab.tsx             # Aba 2: Trilha Nível 5 e Passivas de Utilidade
│   │       │   ├── InventoryTab.tsx          # Aba 3: Carga, Slots de Recipientes e Lista de Itens
│   │       │   ├── StressTab.tsx             # Aba 4: Salvaguarda, Escala de Estresse 3/6/9 e Condições
│   │       │   └── BiographyTab.tsx          # Aba 5: Origem, Diário de Sessões e Notas de Rádio
│   │       └── PrintableSheetA4.tsx          # Folha A4 branca para impressão física (@media print)
│   ├── services/
│   │   └── apiClient.ts                      # Funções simples que os botões do Front chamam para falar com api/
│   ├── lib/
│   │   └── utils.ts                          # Utilitário cn() (clsx + tailwind-merge)
│   └── types/
│       └── viewTypes.ts                      # Tipagem simples das props visuais do Front
│
├── api/                                      # 🌉 2. API (A PONTE entre o botão no Front e a função no Back)
│   ├── contracts/                            # DTOs (Data Transfer Objects) de entrada e saída entre Front e Back
│   │   └── survivorContracts.ts              # Contratos de dados da ficha trafegados pela ponte
│   ├── controllers/                          # Recebem a ação do botão do Front e acionam o Use Case do Back
│   │   ├── SurvivorSheetController.ts        # Ponte: Obter Ficha / Salvar Ficha / Exportar Ficha
│   │   ├── DiceRollController.ts             # 🔜 [Futuro] Ponte: Botão "Rolar Dado" -> UseCase de Rolagem no Back
│   │   └── CampaignController.ts             # 🔜 [Futuro] Ponte: Botão "Vincular à Mesa" / "Subir Nível" -> Back
│   └── routes/                               # Endpoints HTTP / Handlers que expõem os controllers para o Front
│       └── survivorRoutes.ts
│
└── back/                                     # 🏛️ 3. BACKEND (Padrão SOLID & Clean Architecture)
    ├── domain/                               # Camada 1: Núcleo Puro de Regras (Sem dependências externas)
    │   ├── entities/                         # Entidades do Livro do Sobrevivente (Survivor, Attribute, Skill, Item...)
    │   ├── rules/                            # Regras puras do Livro e as 7 Leis Constitucionais do Epic MDR-4
    │   └── errors/                           # Erros de domínio e violações constitucionais
    │
    ├── application/                          # Camada 2: Casos de Uso e Portas (Orquestração & DIP)
    │   ├── ports/                            # Interfaces (Contratos que a Infrastructure deve implementar)
    │   │   └── ISurvivorRepository.ts        # Porta de acesso aos dados do sobrevivente
    │   └── use-cases/                        # Ações executadas quando a api/ é chamada
    │       └── GetSurvivorSheetUseCase.ts    # Caso de Uso da MDR-1 (retorna a ficha demonstrativa validada)
    │
    └── infrastructure/                       # Camada 3: Mundo Externo (Banco de Dados, Auth e Mocks)
        ├── mocks/
        │   └── StaticSurvivorRepository.ts   # [Ativo na MDR-1] Implementa ISurvivorRepository com dados estáticos
        └── supabase/                         # 🔜 [Futuras Stories do MDR-4]
            ├── SupabaseClient.ts             # Conexão oficial com o Supabase
            └── SupabaseSurvivorRepository.ts # Persistência definitiva quando o jogador clica em "Salvar"
```

---

## 3. Detalhamento das 3 Camadas do Código (`front/`, `api/`, `back/`)

### 3.1. Como funciona o fluxo de ponta a ponta (Exemplo prático)
1. **Na `MDR-1` (Visualização da Ficha):**
   - O `front/` carrega a tela e pede os dados da ficha para a ponte `api/` (`SurvivorSheetController.getSheet()`).
   - A `api/` aciona o `GetSurvivorSheetUseCase` dentro de `back/application/use-cases/`.
   - O `back/` busca os dados através da interface `ISurvivorRepository` (implementada na `MDR-1` pelo `StaticSurvivorRepository` com o sobrevivente *Davi "Marreta" Queiroz*) e devolve para o `front/` desenhar as 5 abas e a folha A4.
2. **Nas próximas Stories do `MDR-4` (Clique em Botões de Ação):**
   - Enquanto o jogador altera pontos na tela sem salvar, o `front/` guarda o rascunho no `LocalStorage`.
   - Quando o jogador clica no botão **"Salvar"** no `front/`, o botão dispara `apiClient.saveSheet()` ➔ bate na pasta `api/` (`SurvivorSheetController.save()`) ➔ aciona `SaveSurvivorSheetUseCase` no `back/` ➔ valida as regras do `domain/` (travando atributos imutáveis e checando se a ficha está `ATIVA`) ➔ grava no **Supabase** via `infrastructure/supabase/`.

### 3.2. Como o SOLID é aplicado exclusivamente no `back/`
- **`[S]` Single Responsibility:** Cada ação do sistema é um Caso de Uso isolado em `back/application/use-cases/` (ex.: `GetSurvivorSheetUseCase`, futuramente `SaveSurvivorSheetUseCase`, `RollDiceUseCase`, `LevelUpSurvivorUseCase`).
- **`[O]` Open/Closed:** Novas habilidades do Capítulo 8 ou novos efeitos de armas do Capítulo 10 são adicionados em `back/domain/rules/` estendendo contratos sem quebrar cálculos existentes.
- **`[L]` Liskov Substitution:** `StaticSurvivorRepository` (usado agora na `MDR-1`) e `SupabaseSurvivorRepository` (usado nas próximas histórias) implementam a mesma interface `ISurvivorRepository` e são 100% intercambiáveis.
- **`[I]` Interface Segregation:** As interfaces do repositório e entidades são divididas por contexto (identificação, atributos, inventário, estresse) sem forçar dependências inúteis.
- **`[D]` Dependency Inversion:** Os Casos de Uso em `back/application/` nunca importam o SDK do Supabase diretamente; eles dependem apenas das interfaces em `back/application/ports/`.

---

## 4. Padrão Ouro Visual e Componentes Base do Front (`front/components/ui/`)

Para construirmos as telas do celular aos poucos sem nunca despadronizar cores ou tamanhos, o `front/` nasce com **5 Componentes Base (`front/components/ui/`)** e **4 Componentes de Casca (`front/components/sheet/`)** baseados na paleta aprovada da **Aba 3**:

### 4.1. Os 5 Componentes Essenciais de `front/components/ui/`
1. **`Card.tsx`:**
   - Renderiza sempre o container tático padrão: fundo `#1A1C20` (`bg-surface-container-low`), borda `#333539` (`border-surface-variant`), cantos `rounded-lg` e padding `p-3` (ou `p-2.5` na variante compacta).
2. **`SectionTitle.tsx`:**
   - Renderiza sempre o cabeçalho de seção em `<h2>` com fonte `Space Grotesk`, tamanho `text-xs`, negrito, caixa alta e cor **Branco Neutro `#E2E2E8`** (`text-on-surface`), acompanhado do ícone à esquerda em vermelho (`text-primary`). *Impede que abas como a Aba 5 pintem títulos de rosa ou laranja.*
3. **`ProgressBar.tsx`:**
   - Renderiza sempre a trilha escura retangular `h-1.5 rounded-sm border border-surface-variant bg-surface-container-lowest`.
   - Aceita apenas a prop `variant: 'health' | 'energy'` (`'health'` = Vermelho Carmesim `#C92A2A`; `'energy'` = Âmbar `#D97707`).
4. **`Badge.tsx`:**
   - Padroniza os selos de status (`FICHA ATIVA` em verde com ponto pulsante, `81% ESTÁVEL` e `64% OPERACIONAL` em duas linhas, `Equipada`, `6m Padrão` e `BLOQUEADO`).
5. **`Button.tsx`:**
   - Padroniza os botões do sistema (botão `A4` com ícone de impressora vermelho, botão quadrado `Menu / Opções da Ficha` com `p-1` compacto, e botões de ação tática).

### 4.2. Os 4 Componentes Fixos da Casca Mobile (`front/components/sheet/`)
Renderizados **uma única vez** dentro de `SheetLayout.tsx`:
1. **`TopHeader.tsx`:** Barra fixa superior com escudo + `"FIM VELADO"` à esquerda e botões `A4` + `Menu / Opções da Ficha` (`p-1`) à direita (exibindo *"Entrar"* quando deslogado e, após o login, ocultando *"Entrar"* para exibir *"Rolar dados"*, *"Entrar na mesa"*, *"Criar uma mesa"*, etc.).
2. **`SurvivorCard.tsx`:** Card de identificação com nome em `text-xl` (sem `leading-none`), idade/ocupação e badge `● FICHA ATIVA`.
3. **`VitalResources.tsx`:** Grid **3x2 (6 cards)** com `VIDA` (barra `#C92A2A`), `ENERGIA` (barra `#D97707`), `FOME` (máximo fixo `20/20`, barra Laranja/Ferrugem `#EA580C`, 4 estágios: *Saciado [20-16], Fome Leve [15-11], Com Fome [10-6], Faminto [5-0]*), `SEDE` (máximo fixo `20/20`, barra Azul/Ciano `#0284C7`, 4 estágios: *Hidratado [20-16], Sede Leve [15-11], Com Sede [10-6], Desidratado [5-0]*), `CARGA` (**sem barra verde**) e `DESLOCAMENTO`.
4. **`BottomTabBar.tsx`:** Barra inferior fixa com as 5 abas (`Atributos`, `Perícias`, `Inventário`, `Estresse`, `Histórico`) e ícones `text-lg mb-0.5`.

---

## 5. Arquivo 1: `specs/constitution.md` (Conteúdo Integral)

> *Este arquivo deve ser salvo em `specs/constitution.md`.*

```markdown
---
doc_type: constitution
project: "Fim Velado — Aplicação Web de Mesa de RPG"
epic_ref: "MDR-4"
canonical_book: "https://ctechinc.atlassian.net/wiki/x/CwEB"
version: "3.0.0"
last_updated: "2026-11-24"
---

# Constituição do Projeto — RPG Fim Velado (`MDR-4`)

> **[!CAUTION] CLÁUSULA PÉTREA DE GOVERNANÇA AGÊNTICA (LEI SUPREMA):**  
> Este documento é a **Lei Maior do projeto**, inquestionável e imutável via Prompt ou decisão autônoma do Agente. **O código (e qualquer `spec.md` ou `tasks.md`) se molda à Constituição, e não o contrário.**  
> Se o código, uma tarefa ou até mesmo um arquivo Markdown de arquitetura (auditado de forma descuidada) violar qualquer uma das leis abaixo, o Agente DEVE:
> 1. **Tratar imediatamente como um ERRO CRÍTICO;**
> 2. **CANCELAR/ABORTAR a implementação na hora;**
> 3. **Retornar ao responsável:** *"É necessário uma correção, pois a implementação/especificação viola a Regra [X] da Constituição: [Descrição da Regra]."*  
> Somente a partir desse alerta o responsável humano avaliará se o código/spec tentou burlar a Constituição ou se a própria Constituição deve passar por emenda formal.

---

## 1. Propósito e Visão Geral
Desenvolver uma aplicação web **Mobile-First** para gerenciar mesas de RPG do sistema próprio **Fim Velado** (cenário pós-colapso em Fortaleza, março de 2020), fiel ao **Livro do Sobrevivente - Fim Velado** no Confluence.

---

## 2. Princípios Arquiteturais Inegociáveis

### 2.1. Separação Física em Três Camadas (`front/`, `api/`, `back/`)
1. **`front/` (Filosofia KISS — *Keep It Simple, Stupid*):**
   - Contém exclusivamente a interface visual React/Next.js e Tailwind CSS.
   - Organizado de forma simples em `components/ui/` (componentes base reutilizáveis) e `components/sheet/` (casca única `SheetLayout` + as 5 abas + impressão A4).
   - O `front/` **nunca** executa cálculos matemáticos de regras de RPG nem acessa o banco de dados diretamente; seus botões apenas acionam a pasta `api/`.
   - **Proibição de Duplicação:** O cabeçalho (`TopHeader`), o card do personagem (`SurvivorCard`), os recursos vitais (`VitalResources`) e a barra inferior (`BottomTabBar`) existem **uma única vez** no `SheetLayout`, sendo compartilhados por todas as abas.
2. **`api/` (A Ponte):**
   - Responsável exclusivamente por conectar as ações/botões do `front/` às funções/Casos de Uso do `back/` através de Controllers, Rotas e Contratos (DTOs).
3. **`back/` (Filosofia SOLID & Clean Architecture):**
   - Contém toda a inteligência, regras do Livro, validações constitucionais e acesso a dados, dividido estritamente em `domain/` (entidades e regras puras), `application/` (`ports/` e `use-cases/`) e `infrastructure/` (`mocks/` e `supabase/`).

### 2.2. Padrão Ouro Visual do Front
- Paleta **"Sangue Seco & Concreto Urbano"**: Fundo `#111317`, Cards `#1A1C20` com borda `#333539`, Barra de Vida em `#C92A2A`, Barra de Energia em `#D97707`, Status Ativo/Carga em `#4AE176`, e títulos de seção (`SectionTitle`) sempre em branco neutro `#E2E2E8`.
- Cards de Carga e Deslocamento no resumo superior **não possuem barra de progresso**.

### 2.3. Arquitetura de Persistência Dual (`LocalStorage` vs. `Supabase`)
1. **`LocalStorage` (No `front/` — Informações Não Salvas):** Armazena temporariamente informações inseridas em tela que ainda não foram salvas oficialmente.
2. **`Supabase` (Via `api/` ➔ `back/` — Ação "Salvar"):** Quando o jogador clica no botão **"Salvar"** no `front/`, a `api/` aciona o `back/` para validar e sincronizar a ficha oficial no **Supabase**.

---

## 3. Leis de Negócio e Governança da Mesa (Regras Constitucionais `MDR-4`)

1. **Privacidade entre Jogadores:** Jogadores **não podem** acessar ou visualizar a ficha de outros jogadores da mesa, a não ser que o Mestre permita explicitamente.
2. **Soberania do Mestre:** O Mestre da Mesa possui acesso total às fichas vinculadas à sua mesa, podendo visualizar e editar qualquer ficha de seus jogadores.
3. **Unicidade de Ficha Ativa por Mesa:** O Jogador pode ter **uma única ficha `ATIVA`** vinculada por Mesa.
4. **Multiplicidade de Fichas Pessoais:** O Jogador pode ter várias fichas criadas, mas só pode vincular **uma ficha `ATIVA` por Mesa**.
5. **Ciclo de Vida da Ficha (`ATIVA` ➔ `DESATIVADA`):** Uma ficha é `ATIVA` enquanto o personagem estiver vivo. Caso morra, torna-se `DESATIVADA` e o jogador pode vincular uma nova ficha à mesa.
6. **Imutabilidade de Ficha `DESATIVADA`:** Uma ficha `DESATIVADA` **só pode ser exportada** pelo Jogador (edição bloqueada para o jogador; apenas o Mestre pode editar se necessário).
7. **Autenticação e Vínculo à Mesa:** Para vincular uma ficha a uma mesa, o Jogador deve se **cadastrar com E-mail e Senha** e inserir o **Código da Mesa** do Mestre.
```

---

## 6. Arquivo 2: `specs/character-sheet/spec.md` — Referente à `MDR-1` (Conteúdo Integral)

> *Este arquivo deve ser salvo em `specs/character-sheet/spec.md`.*

```markdown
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
3. `<ProgressBar />`: Barra retangular `h-1.5 rounded-sm border border-surface-variant` com variantes `'health'` (`#C92A2A`) e `'energy'` (`#D97707`).
4. `<Badge />`: Selos táticos padronizados (`FICHA ATIVA`, `81% ESTÁVEL`, `64% OPERACIONAL`, `Equipada`, `6m Padrão`).
5. `<Button />`: Botões padronizados (`A4`, `emergency` com `p-1`, e botões de seção).

### Etapa 2: A Casca Fixa do Celular (`front/components/sheet/`)
Montada uma única vez em `SheetLayout.tsx`:
1. `<TopHeader />`: Ícone escudo + `"FIM VELADO"` à esquerda; botões `A4` e `emergency` (`p-1`) à direita.
2. `<SurvivorCard />`: Nome em `text-xl` (sem `leading-none`), subtítulo `34 anos • Ex-Bombeiro Militar (CBMCE)` e divisor com `● FICHA ATIVA`.
3. `<VitalResources />`: Grid 2x2 com `VIDA` (`26 / 32 PV`), `ENERGIA` (`18 / 28 ST`), `CARGA` (`22.4kg / 52.0kg`, sem barra verde) e `DESLOCAMENTO` (`3 Quad/Turno`).
4. `<BottomTabBar />`: Barra fixa inferior com as 5 abas (`Atributos`, `Perícias`, `Inventário`, `Estresse`, `Histórico`).

### Etapa 3: As 5 Abas e a Folha A4 (`front/components/sheet/tabs/` e `PrintableSheetA4.tsx`)
1. `AttributesTab.tsx` (Aba 1): Contador `24/24 Pontos`, Primários (`FOR ⭐`, `AGI`, `INT`) e Secundários (`PER`, `CAR`).
2. `SkillsTab.tsx` (Aba 2): Trilha da Força (*Mão Pesada* ativa; Níveis 6, 7, 10 e 13 bloqueados com cadeado 🔒) e Passivas PER/CAR.
3. `InventoryTab.tsx` (Aba 3): Diagnóstico de Carga (Cap. 5), Slots (Roupa do Corpo, Mãos com *Taco Reforçado*, Mochila Tática) e Lista de 7 Itens.
4. `StressTab.tsx` (Aba 4): Salvaguarda / Último Suspiro (3 caixas Sucesso / 3 Falha), Escala de Estresse 3/9 (*Tremores Motores* ativo) e Condições/Penalidades.
5. `BiographyTab.tsx` (Aba 5): História do Sobrevivente, Diário de Sessões 01–03 e Anotações Táticas (usando `<SectionTitle />` branco e `<Card />` padrão).
6. `PrintableSheetA4.tsx`: Folha A4 em fundo branco (`hidden print:block`) acionada pelo botão `A4` (`window.print()`).
```

---

## 7. Arquivo 3: `specs/character-sheet/tasks.md` — Referente à `MDR-1` (Conteúdo Integral)

> *Este arquivo deve ser salvo em `specs/character-sheet/tasks.md`.*

```markdown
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
- [ ] **TASK-0.1:** Auditar `specs/character-sheet/spec.md` e `specs/character-sheet/tasks.md` contra `specs/constitution.md`.

## Fase 1: Estrutura Base (`back/` SOLID + `api/` Ponte)
- [ ] **TASK-1.1:** Criar em `back/domain/entities/` as entidades da ficha do *Livro do Sobrevivente* (`SurvivorSheet.ts`).
- [ ] **TASK-1.2:** Criar em `back/application/` a porta `ISurvivorRepository.ts` e o caso de uso `GetSurvivorSheetUseCase.ts`.
- [ ] **TASK-1.3:** Criar em `back/infrastructure/mocks/StaticSurvivorRepository.ts` os dados estáticos canônicos de *Davi "Marreta" Queiroz (Nível 5)*.
- [ ] **TASK-1.4:** Criar na pasta `api/` o contrato `survivorContracts.ts` e o controller `SurvivorSheetController.ts` fazendo a ponte entre o `front/` e o `GetSurvivorSheetUseCase` do `back/`.

## Fase 2: Componentes Essenciais de UI (`front/components/ui/` — KISS)
- [ ] **TASK-2.1:** Configurar Tailwind CSS e criar `front/lib/utils.ts` (`cn`).
- [ ] **TASK-2.2:** Criar os 5 componentes base essenciais em `front/components/ui/`:
  - `Card.tsx`
  - `SectionTitle.tsx`
  - `ProgressBar.tsx`
  - `Badge.tsx`
  - `Button.tsx`

## Fase 3: Casca Fixa do Celular (`front/components/sheet/` — KISS)
- [ ] **TASK-3.1:** Criar `TopHeader.tsx` (`FIM VELADO` + botões `A4` e `emergency` com `p-1`).
- [ ] **TASK-3.2:** Criar `SurvivorCard.tsx` (Nome `text-xl`, ocupação e badge `● FICHA ATIVA`).
- [ ] **TASK-3.3:** Criar `VitalResources.tsx` (Grid 2x2: Vida, Energia, Carga sem barra verde e Deslocamento).
- [ ] **TASK-3.4:** Criar `BottomTabBar.tsx` (5 abas com ícones `text-lg mb-0.5`).
- [ ] **TASK-3.5:** Criar `SheetLayout.tsx` unindo os 4 componentes fixos acima em uma única casca compartilhada (Mobile por abas e Desktop em Grid).

## Fase 4: As 5 Abas e a Folha de Impressão A4
- [ ] **TASK-4.1:** Criar `AttributesTab.tsx` (Aba 1) usando os componentes de `ui/`.
- [ ] **TASK-4.2:** Criar `SkillsTab.tsx` (Aba 2) usando os componentes de `ui/`.
- [ ] **TASK-4.3:** Criar `InventoryTab.tsx` (Aba 3) usando os componentes de `ui/`.
- [ ] **TASK-4.4:** Criar `StressTab.tsx` (Aba 4) usando os componentes de `ui/`.
- [ ] **TASK-4.5:** Criar `BiographyTab.tsx` (Aba 5) usando os componentes de `ui/`.
- [ ] **TASK-4.6:** Criar `PrintableSheetA4.tsx` para impressão A4 (`window.print()`).
```

---

## 8. Checklist de Auditoria para Aprovação

1. **Separação `front/`, `api/` e `back/`:** O código está dividido nas 3 pastas solicitadas, com **KISS** no `front/`, **Ponte de Controllers/Rotas** na `api/` e **SOLID + Clean Architecture** no `back/`.
2. **Criação Incremental de Componentes:** O plano da `MDR-1` constrói primeiro os **5 componentes essenciais (`ui/`)** e os **4 componentes de casca (`sheet/`)** antes de montar as abas.
3. **Pronto para Auditar:** Revise este arquivo e me informe se aprova a estrutura para começarmos a criar o primeiro componente essencial!
