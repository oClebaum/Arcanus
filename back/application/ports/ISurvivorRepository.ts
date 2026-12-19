import { SurvivorSheet } from "@/back/domain/entities/SurvivorSheet";

/**
 * CAMADA APPLICATION — PORTA (back/application/ports/ISurvivorRepository.ts)
 * Princípio da Inversão de Dependência (DIP - "D" do SOLID):
 * Os Casos de Uso dependem desta interface abstrata, nunca do Supabase ou Mock diretamente.
 */
export interface ISurvivorRepository {
  getActiveSurvivorSheet(): SurvivorSheet;
}
