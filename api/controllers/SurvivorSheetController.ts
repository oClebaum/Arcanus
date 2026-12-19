import { GetSurvivorSheetResponseDTO } from "@/api/contracts/survivorContracts";
import { GetSurvivorSheetUseCase } from "@/back/application/use-cases/GetSurvivorSheetUseCase";
import { StaticSurvivorRepository } from "@/back/infrastructure/mocks/StaticSurvivorRepository";

/**
 * PASTA API — CONTROLLER / PONTE (api/controllers/SurvivorSheetController.ts)
 * Conecta as chamadas/botões do Front diretamente aos Casos de Uso do Back.
 */
export class SurvivorSheetController {
  static getActiveSheet(): GetSurvivorSheetResponseDTO {
    const repository = new StaticSurvivorRepository();
    const useCase = new GetSurvivorSheetUseCase(repository);
    const sheet = useCase.execute();

    return {
      success: true,
      data: sheet,
    };
  }
}
