/**
 * CAMADA DOMAIN (back/domain/entities/SurvivorSheet.ts)
 * Contratos puros de domínio do Livro do Sobrevivente - Fim Velado.
 * Segregados por responsabilidade (ISP - Interface Segregation Principle).
 */

export interface SurvivorIdentity {
  id: string;
  name: string;
  age: number;
  occupation: string;
  level: number;
  status: "ATIVA" | "DESATIVADA";
}

export interface VitalResourcesData {
  health: {
    current: number;
    max: number;
    percentage: number;
    statusLabel: string;
    regenNote: string;
  };
  energy: {
    current: number;
    max: number;
    percentage: number;
    statusLabel: string;
    reserveNote: string;
  };
  /**
   * Fome: Valor máximo fixo de 20.
   * Estágios:
   * - 20 a 16: Saciado
   * - 15 a 11: Fome Leve
   * - 10 a 6: Com Fome
   * - 5 a 0: Faminto
   */
  hunger: {
    current: number;
    max: 20;
    percentage: number;
    stageLabel: "SACIADO" | "FOME LEVE" | "COM FOME" | "FAMINTO";
    statusLabel: string;
    penaltyNote: string;
  };
  /**
   * Sede: Valor máximo fixo de 20.
   * Estágios:
   * - 20 a 16: Hidratado
   * - 15 a 11: Sede Leve
   * - 10 a 6: Com Sede
   * - 5 a 0: Desidratado
   */
  thirst: {
    current: number;
    max: 20;
    percentage: number;
    stageLabel: "HIDRATADO" | "SEDE LEVE" | "COM SEDE" | "DESIDRATADO";
    statusLabel: string;
    penaltyNote: string;
  };
  carryWeight: {
    currentKg: number;
    maxKg: number;
    unequippedLimitKg: number;
    hasBackpack: boolean;
    backpackLabel: string;
    isOverloaded: boolean;
    statusNote: string;
  };
  movement: {
    squaresPerTurn: number;
    metersLabel: string;
    sprintNote: string;
  };
}

export interface AttributeItem {
  key: "FOR" | "AGI" | "INT" | "PER" | "CAR";
  name: string;
  isPrimary: boolean;
  isSpecializedStar?: boolean;
  trailName?: string;
  points: number;
  modifier: number;
  diceFormula: string;
  impactDescription: string;
  scopeDescription: string;
}

export interface AttributesSectionData {
  distributedPoints: number;
  maxPoints: number;
  primaryAttributes: AttributeItem[];
  secondaryAttributes: AttributeItem[];
}

export interface SkillItem {
  id: string;
  name: string;
  levelRequired: number;
  type: "Passiva" | "Ativa";
  energyCost?: number;
  isUnlocked: boolean;
  requirementsText: string;
  description: string;
}

export interface UtilityPassiveItem {
  id: string;
  attribute: "Percepção" | "Carisma";
  name: string;
  description: string;
}

export interface SkillsSectionData {
  activeTrailTitle: string;
  activeTrailSubtitle: string;
  trailSkills: SkillItem[];
  utilityPassives: UtilityPassiveItem[];
}

export interface InventoryItemData {
  id: string;
  name: string;
  category: string;
  quantity: number;
  totalWeightKg: number;
  unitWeightLabel?: string;
  isEquipped: boolean;
  actionLabel?: string;
  damageFormula?: string;
  durability?: string;
  effectNote?: string;
  requirementNote?: string;
}

export interface InventorySectionData {
  bodySlots: { slotNumber: number; itemName: string; weightKg: number }[];
  handSlots: {
    slotLabel: string;
    isEquipped: boolean;
    weapon?: InventoryItemData;
    emptyNote?: string;
  }[];
  backpackSlot: {
    name: string;
    isEquipped: boolean;
    bonusDescription: string;
  };
  items: InventoryItemData[];
}

export interface StressStageData {
  stageNumber: 1 | 2 | 3;
  name: string;
  marksRange: string;
  filledMarks: number;
  totalMarks: number;
  isActive: boolean;
  effectDescription: string;
}

export interface ConditionPenaltyData {
  id: string;
  name: string;
  sourceType: "Automático do Sistema" | "Inserida pelo Mestre";
  originDescription: string;
  effectDescription: string;
  removalCondition: string;
}

export interface StressSectionData {
  savingThrow: {
    successes: number;
    failures: number;
    isAvailable: boolean;
  };
  totalStressMarks: number;
  maxStressMarks: number;
  stages: StressStageData[];
  activeConditions: ConditionPenaltyData[];
}

export interface SessionLogEntry {
  id: string;
  sessionTitle: string;
  dateAndSector: string;
  tag: string;
  summary: string;
  mechanicalOutcome: string;
}

export interface BiographySectionData {
  originTag: string;
  backstory: string;
  sessionLogs: SessionLogEntry[];
  tacticalNotes: string;
  pointsOfInterestTags: string[];
}

export interface SurvivorSheet {
  identity: SurvivorIdentity;
  vitals: VitalResourcesData;
  attributes: AttributesSectionData;
  skills: SkillsSectionData;
  inventory: InventorySectionData;
  stress: StressSectionData;
  biography: BiographySectionData;
}
