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
