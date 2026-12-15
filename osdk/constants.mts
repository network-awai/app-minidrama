export const REPO_FULL_NAME = "network-awai/app-minidrama" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-minidrama-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.minidramaepisodeproduction" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppMinidrama" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mini-Drama Episode Production Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the vertical mini-drama production pipeline covering episode proposals, governance decisions, shot lists, and publication records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/minidrama-episode-production-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EpisodeProposal": "proposalId",
  "GovernanceDecision": "decisionId",
  "ApprovedEpisode": "episodeId",
  "PublicationRecord": "publicationId",
  "ProductionPhase": "phaseId",
  "DramaProfile": "profileId"
} as const;
export const ACTION_BINDINGS = {
  "generate-episode-proposal": {
    "objectType": "EpisodeProposal",
    "primaryKey": "proposalId"
  },
  "govern-episode-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "commit-approved-episode": {
    "objectType": "ApprovedEpisode",
    "primaryKey": "episodeId"
  },
  "publish-approved-episode": {
    "objectType": "PublicationRecord",
    "primaryKey": "publicationId"
  },
  "advance-production-phase": {
    "objectType": "ProductionPhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
