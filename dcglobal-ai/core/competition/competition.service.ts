import type {
  CompetitionTeamRules,
  CompetitionValidationResult,
} from "./competition.types";
import { validateCompetitionTeamRules } from "./competition.validation";

export function validateTeamRules(
  teamRules: CompetitionTeamRules | null,
): CompetitionValidationResult {
  return validateCompetitionTeamRules(teamRules);
}
