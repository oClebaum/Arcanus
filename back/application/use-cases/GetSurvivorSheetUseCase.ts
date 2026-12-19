import { SurvivorSheet } from "@/back/domain/entities/SurvivorSheet";
import { ISurvivorRepository } from "@/back/application/ports/ISurvivorRepository";

/**
 * CAMADA APPLICATION — CASO DE USO (back/application/use-cases/GetSurvivorSheetUseCase.ts)
 * Princípio da Responsabilidade Única (SRP - "S" do SOLID):
 * Orquestra exclusivamente a leitura da ficha ativa do sobrevivente.
 */
export class GetSurvivorSheetUseCase {
  constructor(private readonly survivorRepository: ISurvivorRepository) {}

  execute(): SurvivorSheet {
    return this.survivorRepository.getActiveSurvivorSheet();
  }
}
