import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-minidrama under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEpisodeProposal = defineObject({
  apiName: "EpisodeProposal",
  displayName: "Episode Proposal",
  pluralDisplayName: "Episode Proposals",
  description: "A DramaLLM-generated proposal for a vertical mini-drama episode containing theme, script draft, and shot list.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    theme: str(),
    scriptDraft: str(),
    shotList: str(),
    durationSeconds: int(),
    profileId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A DramaGovernor decision record that approves or holds an episode proposal.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    verdict: str(),
    rationale: str(),
    decidedAt: ts(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApprovedEpisode = defineObject({
  apiName: "ApprovedEpisode",
  displayName: "Approved Episode",
  pluralDisplayName: "Approved Episodes",
  description: "An episode plan that has passed governance and been committed to the append-only ledger.",
  primaryKeyPropertyApiName: "episodeId",
  titlePropertyApiName: "episodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    episodeId: str(),
    title: str(),
    finalScript: str(),
    finalShotList: str(),
    committedAt: ts(),
    isPublished: bool(),
    decisionId: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "A record of an approved episode being published to the Aozora video surface.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    videoUrl: str(),
    publishedAt: ts(),
    viewCount: int(),
    episodeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionPhase = defineObject({
  apiName: "ProductionPhase",
  displayName: "Production Phase",
  pluralDisplayName: "Production Phases",
  description: "A phase marker in the production pipeline tracking state transitions.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    enteredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDramaProfile = defineObject({
  apiName: "DramaProfile",
  displayName: "Drama Profile",
  pluralDisplayName: "Drama Profiles",
  description: "Configuration profile for a drama production actor including mesh and deployment settings.",
  primaryKeyPropertyApiName: "profileId",
  titlePropertyApiName: "profileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    profileId: str(),
    actorIdentity: str(),
    meshManifest: str(),
    isScheduled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProposalGovernanceDecision = defineLink({
  apiName: "proposalGovernanceDecision",
  one: {
    object: objEpisodeProposal,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkGovernanceApprovedEpisode = defineLink({
  apiName: "governanceApprovedEpisode",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "approvedEpisodes",
      displayName: "approvedEpisodes",
      pluralDisplayName: "approvedEpisodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApprovedEpisode,
    metadata: {
      apiName: "governanceDecision",
      displayName: "governanceDecision",
      pluralDisplayName: "governanceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkApprovedEpisodePublication = defineLink({
  apiName: "approvedEpisodePublication",
  one: {
    object: objApprovedEpisode,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationRecord,
    metadata: {
      apiName: "approvedEpisode",
      displayName: "approvedEpisode",
      pluralDisplayName: "approvedEpisode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "episodeId",
});

export const linkProductionPhaseEpisode = defineLink({
  apiName: "productionPhaseEpisode",
  one: {
    object: objProductionPhase,
    metadata: {
      apiName: "episodes",
      displayName: "episodes",
      pluralDisplayName: "episodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApprovedEpisode,
    metadata: {
      apiName: "productionPhase",
      displayName: "productionPhase",
      pluralDisplayName: "productionPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkDramaProfileProposal = defineLink({
  apiName: "dramaProfileProposal",
  one: {
    object: objDramaProfile,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEpisodeProposal,
    metadata: {
      apiName: "dramaProfile",
      displayName: "dramaProfile",
      pluralDisplayName: "dramaProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "profileId",
});

export const actionGenerateEpisodeProposal = defineCreateObjectAction({
  objectType: objEpisodeProposal,
  apiName: "generate-episode-proposal",
  displayName: "Generate Episode Proposal",
  description: "Invoke DramaLLM to produce a new episode proposal from a given theme.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    theme: reqStr(),
    scriptDraft: reqStr(),
    shotList: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernEpisodeDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "govern-episode-decision",
  displayName: "Govern Episode Decision",
  description: "Apply DramaGovernor review to an episode proposal and record approve/hold/reject.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    verdict: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitApprovedEpisode = defineCreateObjectAction({
  objectType: objApprovedEpisode,
  apiName: "commit-approved-episode",
  displayName: "Commit Approved Episode",
  description: "Commit a governance-approved episode plan to the append-only ledger.",
  status: "active",
  parameterConfiguration: {
    episodeId: reqStr(),
    title: reqStr(),
    finalScript: reqStr(),
    finalShotList: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishApprovedEpisode = defineCreateObjectAction({
  objectType: objPublicationRecord,
  apiName: "publish-approved-episode",
  displayName: "Publish Approved Episode",
  description: "Publish a committed episode to the Aozora video surface.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    videoUrl: reqStr(),
    publishedAt: reqTs(),
    viewCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProductionPhase = defineCreateObjectAction({
  objectType: objProductionPhase,
  apiName: "advance-production-phase",
  displayName: "Advance Production Phase",
  description: "Transition the production pipeline to the next phase.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    enteredAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
