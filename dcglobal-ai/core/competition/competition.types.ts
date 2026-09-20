export interface CompetitionTeamRules {
  minParticipants: number;
  maxParticipants?: number;
}

export interface CompetitionValidationResult {
  validity: boolean;
  reason: string;
}
