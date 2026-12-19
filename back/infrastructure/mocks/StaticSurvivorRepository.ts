import { ISurvivorRepository } from "@/back/application/ports/ISurvivorRepository";
import { SurvivorSheet } from "@/back/domain/entities/SurvivorSheet";

/**
 * CAMADA INFRASTRUCTURE (back/infrastructure/mocks/StaticSurvivorRepository.ts)
 * Implementa ISurvivorRepository para a User Story MDR-1 (dados estáticos canônicos
 * extraídos do Livro do Sobrevivente - Fim Velado no Confluence).
 */
export class StaticSurvivorRepository implements ISurvivorRepository {
  getActiveSurvivorSheet(): SurvivorSheet {
    return {
      identity: {
        id: "survivor-davi-08",
        name: 'Davi "Marreta" Queiroz',
        age: 34,
        occupation: "Ex-Bombeiro Militar (CBMCE)",
        level: 5,
        status: "ATIVA",
      },
      vitals: {
        health: {
          current: 26,
          max: 32,
          percentage: 81,
          statusLabel: "81%\nESTÁVEL",
          regenNote: "REGEN: 1 PV/DESCANSO",
        },
        energy: {
          current: 18,
          max: 28,
          percentage: 64,
          statusLabel: "64%\nOPERACIONAL",
          reserveNote: "RESERVA TÁTICA ATIVA",
        },
        hunger: {
          current: 17,
          max: 20,
          percentage: 85,
          stageLabel: "SACIADO",
          statusLabel: "SACIADO\n(16-20)",
          penaltyNote: "ESTÁGIO 1/4: SEM PENALIDADE",
        },
        thirst: {
          current: 14,
          max: 20,
          percentage: 70,
          stageLabel: "SEDE LEVE",
          statusLabel: "SEDE LEVE\n(11-15)",
          penaltyNote: "ESTÁGIO 2/4: ATENÇÃO HÍDRICA",
        },
        carryWeight: {
          currentKg: 22.4,
          maxKg: 52.0,
          unequippedLimitKg: 10.4,
          hasBackpack: true,
          backpackLabel: "Equipada",
          isOverloaded: false,
          statusNote: "✓ Sem penalidade de sobrepeso",
        },
        movement: {
          squaresPerTurn: 3,
          metersLabel: "6m Padrão",
          sprintNote: "Corrida: 6 Quad (+10 ST)",
        },
      },
      attributes: {
        distributedPoints: 24,
        maxPoints: 24,
        primaryAttributes: [
          {
            key: "FOR",
            name: "Força",
            isPrimary: true,
            isSpecializedStar: true,
            trailName: "Trilha Imparável e Colossal",
            points: 8,
            modifier: 4,
            diceFormula: "1d20 + 4",
            impactDescription: "+2 Vida e +2 Energia por ponto",
            scopeDescription: "Armas pesadas, contundentes e capacidade de carga",
          },
          {
            key: "AGI",
            name: "Agilidade",
            isPrimary: true,
            isSpecializedStar: false,
            points: 4,
            modifier: 2,
            diceFormula: "1d20 + 2",
            impactDescription: "+1 Vida e +3 Energia por ponto",
            scopeDescription: "Armas cortantes, perfurantes, furtividade e velocidade",
          },
          {
            key: "INT",
            name: "Inteligência",
            isPrimary: true,
            isSpecializedStar: false,
            points: 4,
            modifier: 2,
            diceFormula: "1d20 + 2",
            impactDescription: "+1 Vida e +1 Energia por ponto",
            scopeDescription: "Balística, armas de fogo, improviso e criação técnica",
          },
        ],
        secondaryAttributes: [
          {
            key: "PER",
            name: "Percepção",
            isPrimary: false,
            points: 5,
            modifier: 2,
            diceFormula: "1d20 + 2",
            impactDescription: "Passivas por modificador",
            scopeDescription: "Esquiva, defesa passiva e precisão de disparos",
          },
          {
            key: "CAR",
            name: "Carisma",
            isPrimary: false,
            points: 3,
            modifier: 1,
            diceFormula: "1d20 + 1",
            impactDescription: "Passivas por modificador",
            scopeDescription: "Barganha, manutenção de moral e diplomacia sob tensão",
          },
        ],
      },
      skills: {
        activeTrailTitle: "TRILHA DA FORÇA — IMPARÁVEL E COLOSSAL",
        activeTrailSubtitle: "Especialização Nível 5 Ativa ⭐ (Escolha Imutável)",
        trailSkills: [
          {
            id: "mao-pesada",
            name: "Mão Pesada",
            levelRequired: 5,
            type: "Passiva",
            isUnlocked: true,
            requirementsText: "MOD. FOR +5 & MOD. PER +2",
            description:
              "Golpes críticos corpo a corpo desarmados ou com armas contundentes causam dano extra (+1d4) e atordoam o alvo por um turno.",
          },
          {
            id: "hipertrofia",
            name: "Vantagem I — Hipertrofia Funcional",
            levelRequired: 6,
            type: "Passiva",
            isUnlocked: false,
            requirementsText: "Nível 6 da Trilha da Força",
            description:
              "O custo de Energia não é mais dobrado por sobrepeso e o custo para carregar companheiros é reduzido pela metade.",
          },
          {
            id: "rompe-bloqueio",
            name: "Rompe-Bloqueio",
            levelRequired: 7,
            type: "Ativa",
            energyCost: 10,
            isUnlocked: false,
            requirementsText: "MOD. FOR +7 & MOD. AGI +2",
            description:
              "Permite investir contra grupos de infectados (até 5 quadrados), derrubando até 3 alvos ou barricadas no caminho.",
          },
          {
            id: "ignorar-dano",
            name: "Ignorar Dano",
            levelRequired: 10,
            type: "Ativa",
            energyCost: 30,
            isUnlocked: false,
            requirementsText: "MOD. FOR +10",
            description:
              "Uma vez por combate ou cena de perigo, anula completamente o dano de um golpe letal ou ataque crítico recebido.",
          },
        ],
        utilityPassives: [
          {
            id: "vigilancia",
            attribute: "Percepção",
            name: "Vigilância de Combate",
            description:
              "Atenção constante a ângulos mortos. Soma o Modificador de Percepção (+2) diretamente nos testes de Iniciativa.",
          },
          {
            id: "presenca",
            attribute: "Carisma",
            name: "Presença Firme",
            description:
              "Capacidade de manter a compostura e estabilizar a moral de aliados durante cercos urbanos.",
          },
        ],
      },
      inventory: {
        bodySlots: [
          { slotNumber: 1, itemName: "Isqueiro de Metal & Fita Silver Tape", weightKg: 0.2 },
          { slotNumber: 2, itemName: "Bandagem Esterilizada x2", weightKg: 0.4 },
        ],
        handSlots: [
          {
            slotLabel: "Mão Primária (Equipada)",
            isEquipped: true,
            weapon: {
              id: "taco-pregos",
              name: "Taco de Beisebol Reforçado com Pregos",
              category: "Arma Média",
              quantity: 1,
              totalWeightKg: 2.5,
              isEquipped: true,
              damageFormula: "1d8 + 4",
              durability: "8 / 10",
              requirementNote: "Exige MOD. FOR 4-7 (Atendido ✓)",
              effectNote: "Contusão (Dano do alvo reduzido pela metade)",
              actionLabel: "Atacar (1d8+4)",
            },
          },
          {
            slotLabel: "Mão Secundária",
            isEquipped: false,
            emptyNote: "Vazio / Livre para manobra ou apoio",
          },
        ],
        backpackSlot: {
          name: "Mochila Tática de Lona",
          isEquipped: true,
          bonusDescription: "+10kg de capacidade e +4 Slots úteis. Não rasga facilmente.",
        },
        items: [
          {
            id: "item-1",
            name: "Taco Reforçado com Pregos",
            category: "Arma Média",
            quantity: 1,
            totalWeightKg: 2.5,
            isEquipped: true,
            actionLabel: "Atacar",
          },
          {
            id: "item-2",
            name: "Mochila Tática de Lona",
            category: "Recipiente",
            quantity: 1,
            totalWeightKg: 1.5,
            isEquipped: true,
            actionLabel: "Em Uso",
          },
          {
            id: "item-3",
            name: "Sucata Elétrica",
            category: "Recurso",
            quantity: 5,
            totalWeightKg: 1.0,
            unitWeightLabel: "0.200kg/UN",
            isEquipped: false,
          },
          {
            id: "item-4",
            name: "Produtos de Limpeza (Amoníaco)",
            category: "Recurso Químico",
            quantity: 2,
            totalWeightKg: 2.0,
            unitWeightLabel: "1.0kg/UN",
            isEquipped: false,
          },
          {
            id: "item-5",
            name: "Bandagem Esterilizada",
            category: "Consumível",
            quantity: 3,
            totalWeightKg: 0.6,
            unitWeightLabel: "0.200kg/UN",
            isEquipped: false,
            actionLabel: "Usar",
          },
          {
            id: "item-6",
            name: "Garrafa de Água Mineral (1.5L)",
            category: "Consumível",
            quantity: 2,
            totalWeightKg: 3.0,
            unitWeightLabel: "1.5kg/UN",
            isEquipped: false,
            actionLabel: "Hidratar",
          },
          {
            id: "item-7",
            name: "Grade Metálica Retorcida",
            category: "Sucata Pesada",
            quantity: 1,
            totalWeightKg: 4.0,
            isEquipped: false,
            actionLabel: "Barricada",
          },
        ],
      },
      stress: {
        savingThrow: {
          successes: 1,
          failures: 0,
          isAvailable: false,
        },
        totalStressMarks: 3,
        maxStressMarks: 9,
        stages: [
          {
            stageNumber: 1,
            name: "1º Estágio — Tremores Motores",
            marksRange: "Marcas 1 a 3",
            filledMarks: 3,
            totalMarks: 3,
            isActive: true,
            effectDescription:
              "O estresse afeta a coordenação fina. Penalidade em testes de precisão manual, disparos balísticos e ferramentas delicadas.",
          },
          {
            stageNumber: 2,
            name: "2º Estágio — Insônia e Paranoia",
            marksRange: "Marcas 4 a 6",
            filledMarks: 0,
            totalMarks: 3,
            isActive: false,
            effectDescription:
              "O sono deixa de ser reparador; o personagem não recupera PV nem Energia ao dormir até que o estresse caia.",
          },
          {
            stageNumber: 3,
            name: "3º Estágio — Colapso Mental Agudo",
            marksRange: "Marcas 7 a 9",
            filledMarks: 0,
            totalMarks: 3,
            isActive: false,
            effectDescription:
              "Ruptura psicológica severa. Catatonia ou surto violento. Inoperante até sedação ou estabilização externa.",
          },
        ],
        activeConditions: [
          {
            id: "cond-1",
            name: "Tremores Motores",
            sourceType: "Automático do Sistema",
            originDescription: "Estresse acumulado (3 Marcas)",
            effectDescription: "-2 em pontaria balística e manuseio fino.",
            removalCondition: "Reduzir marcas de estresse para menos de 3.",
          },
          {
            id: "cond-2",
            name: "Contusão no Ombro Esquerdo",
            sourceType: "Inserida pelo Mestre",
            originDescription: "Ataque de infectado na incursão ao Meireles",
            effectDescription: "+1 custo de Energia (ST) em manobras de duas mãos.",
            removalCondition: "Bandagem com analgésico + 16h de repouso seguro.",
          },
        ],
      },
      biography: {
        originTag: "ORIGEM: FORTALEZA (CENTRO / MEIRELES) | RESISTÊNCIA CIVIL",
        backstory:
          "Davi Queiroz serviu por 12 anos no 1º Batalhão de Bombeiros Militares do Ceará (Quartel Central, Fortaleza). Quando os decretos sanitários e o colapso estrutural tomaram a cidade em março de 2020, os hospitais do Meireles foram os primeiros a sucumbir. Equipado com a marreta e o machado de arrombamento do caminhão de resgate, Davi liderou a evacuação de condomínios na Av. Beira-Mar e no Papicu. Após o apagão geral, protege um grupo de cinco sobreviventes entrincheirados em uma antiga oficina mecânica.",
        sessionLogs: [
          {
            id: "log-3",
            sessionTitle: "Sessão 03 — Incursão à Farmácia na Av. Santos Dumont",
            dateAndSector: "Setor Aldeota • Madrugada",
            tag: "COMBATE & INCURSÃO",
            summary:
              "O alarme disparou e atraiu uma horda. Recuperamos 3 bandagens e amoníaco, mas sofri contusão no ombro ao segurar o portão basculante.",
            mechanicalOutcome: "Debuff: Contusão no Ombro (+1 ST) | +3 Bandagens, +2 Amoníaco",
          },
          {
            id: "log-2",
            sessionTitle: "Sessão 02 — Condomínio Barão de Studart",
            dateAndSector: "Setor Meireles • Tarde",
            tag: "NEGOCIAÇÃO",
            summary:
              "Sobreviventes nos telhados exigiram pedágio. Trocamos água por sucata elétrica de geradores.",
            mechanicalOutcome: "+5 Sucata Elétrica",
          },
          {
            id: "log-1",
            sessionTitle: "Sessão 01 — A Queda da Beira-Mar",
            dateAndSector: "Av. Beira-Mar • Noite",
            tag: "EVACUAÇÃO",
            summary:
              "Fuga do quartel durante o apagão em cascata. Retirada estratégica para a oficina mecânica.",
            mechanicalOutcome: "Base estabelecida na Oficina",
          },
        ],
        tacticalNotes:
          "Alerta do grupo: Evitar o perímetro do Parque do Cocó à noite (relatos de aberrações velozes). Buscar pilhas e gasolina em postos da Av. Abolição.",
        pointsOfInterestTags: ["#ParqueDoCocó", "#AvAbolição", "#OficinaSegura"],
      },
    };
  }
}
