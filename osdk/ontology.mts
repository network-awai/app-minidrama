import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDramaProfile = defineObject({
  apiName: "DramaProfile",
  displayName: "Drama Profile",
  pluralDisplayName: "Drama Profiles",
  description: "Top-level profile defining a mini-drama series including theme, format constraints, and production metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    seriesTitle: str(),
    theme: str(),
    targetDurationSeconds: int(),
    resolutionWidth: int(),
    resolutionHeight: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEpisodeProposal = defineObject({
  apiName: "EpisodeProposal",
  displayName: "Episode Proposal",
  pluralDisplayName: "Episode Proposals",
  description: "A DramaLLM-generated proposal containing script, shot list, and production plan for a single episode.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    episodeTitle: str(),
    scriptText: str(),
    shotListJson: str(),
    estimatedDurationSeconds: int(),
    proposalTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A DramaGovernor decision record that approves, holds, or rejects an episode proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    rationale: str(),
    isApproved: bool(),
    decisionTimestamp: ts(),
    reviewerIdentity: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApprovedEpisode = defineObject({
  apiName: "ApprovedEpisode",
  displayName: "Approved Episode",
  pluralDisplayName: "Approved Episodes",
  description: "An append-only ledger entry for a governance-approved episode, serving as a work order for the video engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    episodeTitle: str(),
    productionPhase: str(),
    commitTimestamp: ts(),
    renderingComplete: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "A record of an approved episode being published to the Aozora creator surface via app-aozora /videos.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    videoUrl: str(),
    publishedAt: ts(),
    isLive: bool(),
    viewCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionPhase = defineObject({
  apiName: "ProductionPhase",
  displayName: "Production Phase",
  pluralDisplayName: "Production Phases",
  description: "A phase tracking record within the production pipeline for an approved episode.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasEpisodeProposal = defineLink({
  apiName: "hasEpisodeProposal",
  one: {
    object: objDramaProfile,
    metadata: {
      apiName: "episodeProposals",
      displayName: "episodeProposals",
      pluralDisplayName: "episodeProposals",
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
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByDecision = defineLink({
  apiName: "governedByDecision",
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
      apiName: "episodeProposal",
      displayName: "episodeProposal",
      pluralDisplayName: "episodeProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApprovedAsEpisode = defineLink({
  apiName: "approvedAsEpisode",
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
  manyForeignKeyProperty: "entityId",
});

export const linkPublishedAsRecord = defineLink({
  apiName: "publishedAsRecord",
  one: {
    object: objApprovedEpisode,
    metadata: {
      apiName: "publicationRecords",
      displayName: "publicationRecords",
      pluralDisplayName: "publicationRecords",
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
  manyForeignKeyProperty: "entityId",
});

export const linkHasProductionPhase = defineLink({
  apiName: "hasProductionPhase",
  one: {
    object: objApprovedEpisode,
    metadata: {
      apiName: "productionPhases",
      displayName: "productionPhases",
      pluralDisplayName: "productionPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionPhase,
    metadata: {
      apiName: "approvedEpisode",
      displayName: "approvedEpisode",
      pluralDisplayName: "approvedEpisode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "minidramaProductionToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "minidramaProductionGovernedRecords",
      displayName: "minidramaProductionGovernedRecords",
      pluralDisplayName: "minidramaProductionGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDramaProfile,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "minidramaProductionToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "minidramaProductionDomainItems",
      displayName: "minidramaProductionDomainItems",
      pluralDisplayName: "minidramaProductionDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDramaProfile,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionGenerateEpisodeProposal = defineCreateObjectAction({
  objectType: objEpisodeProposal,
  apiName: "generate-episode-proposal",
  displayName: "Generate Episode Proposal",
  description: "Invoke DramaLLM to produce a new episode proposal under a drama profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    episodeTitle: reqStr(),
    scriptText: reqStr(),
    shotListJson: reqStr(),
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
  description: "DramaGovernor reviews and renders a governance decision on an episode proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    isApproved: reqBool(),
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
  description: "Append an approved episode to the production ledger as a work order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    episodeTitle: reqStr(),
    productionPhase: reqStr(),
    commitTimestamp: reqTs(),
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
  description: "Publish a committed approved episode to the Aozora creator surface.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    videoUrl: reqStr(),
    publishedAt: reqTs(),
    isLive: reqBool(),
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
  description: "Transition an approved episode to the next production phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
