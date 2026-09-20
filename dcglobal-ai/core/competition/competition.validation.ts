import type {
  CompetitionTeamRules,
  CompetitionValidationResult,
} from "./competition.types";

export function validateCompetitionTeamRules(
  teamRules: CompetitionTeamRules | null,
): CompetitionValidationResult {
  if (teamRules === null) {
    return {
      validity: true,
      reason: "No team cardinality rule is declared.",
    };
  }

  if (!Number.isInteger(teamRules.minParticipants)) {
    return {
      validity: false,
      reason: "minParticipants must be an integer.",
    };
  }

  if (teamRules.minParticipants < 1) {
    return {
      validity: false,
      reason: "minParticipants must be at least 1.",
    };
  }

  if (teamRules.maxParticipants === undefined) {
    return {
      validity: true,
      reason: "Team cardinality has no declared upper bound.",
    };
  }

  if (!Number.isInteger(teamRules.maxParticipants)) {
    return {
      validity: false,
      reason: "maxParticipants must be an integer.",
    };
  }

  if (teamRules.maxParticipants < 1) {
    return {
      validity: false,
      reason: "maxParticipants must be at least 1.",
    };
  }

  if (teamRules.maxParticipants < teamRules.minParticipants) {
    return {
      validity: false,
      reason: "maxParticipants must be greater than or equal to minParticipants.",
    };
  }

  return {
    validity: true,
    reason: "Team cardinality is valid.",
  };
}
