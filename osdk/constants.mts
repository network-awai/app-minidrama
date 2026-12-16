export const REPO_FULL_NAME = "network-awai/app-minidrama" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-minidrama-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.minidramaproduction" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppMinidrama" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mini-Drama Production Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for vertical mini-drama production covering proposal generation, governance decisions, and publication of approved episodes." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "minidramaProductionToRepositoryAnchor",
    "fromObject": "DramaProfile",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "minidramaProductionToCanonicalParent",
    "fromObject": "DramaProfile",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/minidrama-production-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DramaProfile": "entityId",
  "EpisodeProposal": "entityId",
  "GovernanceDecision": "entityId",
  "ApprovedEpisode": "entityId",
  "PublicationRecord": "entityId",
  "ProductionPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "generate-episode-proposal": {
    "objectType": "EpisodeProposal",
    "primaryKey": "entityId"
  },
  "govern-episode-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "commit-approved-episode": {
    "objectType": "ApprovedEpisode",
    "primaryKey": "entityId"
  },
  "publish-approved-episode": {
    "objectType": "PublicationRecord",
    "primaryKey": "entityId"
  },
  "advance-production-phase": {
    "objectType": "ProductionPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
