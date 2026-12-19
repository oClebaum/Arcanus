import { SurvivorSheetController } from "@/api/controllers/SurvivorSheetController";
import { SurvivorSheet } from "@/back/domain/entities/SurvivorSheet";

/**
 * Cliente simples do Front (KISS) que conversa exclusivamente com a pasta api/
 */
export const apiClient = {
  fetchSurvivorSheet(): SurvivorSheet {
    const response = SurvivorSheetController.getActiveSheet();
    return response.data;
  },
};
