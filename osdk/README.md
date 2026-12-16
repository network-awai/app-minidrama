<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-minidrama — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-minidrama-v1`
- **Display Name**: Mini-Drama Production Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `minidramaProductionToRepositoryAnchor` -> `gov.RepositoryAnchor`, `minidramaProductionToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DramaProfile` (PK: `entityId`) — Top-level profile defining a mini-drama series including theme, format constraints, and production metadata.
- `EpisodeProposal` (PK: `entityId`) — A DramaLLM-generated proposal containing script, shot list, and production plan for a single episode.
- `GovernanceDecision` (PK: `entityId`) — A DramaGovernor decision record that approves, holds, or rejects an episode proposal.
- `ApprovedEpisode` (PK: `entityId`) — An append-only ledger entry for a governance-approved episode, serving as a work order for the video engine.
- `PublicationRecord` (PK: `entityId`) — A record of an approved episode being published to the Aozora creator surface via app-aozora /videos.
- `ProductionPhase` (PK: `entityId`) — A phase tracking record within the production pipeline for an approved episode.
