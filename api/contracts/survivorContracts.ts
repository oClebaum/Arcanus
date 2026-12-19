import { SurvivorSheet } from "@/back/domain/entities/SurvivorSheet";

/**
 * PASTA API — CONTRATOS (api/contracts/survivorContracts.ts)
 * Define os DTOs trafegados pela ponte entre o Front e o Back.
 */
export interface GetSurvivorSheetResponseDTO {
  success: boolean;
  data: SurvivorSheet;
}
