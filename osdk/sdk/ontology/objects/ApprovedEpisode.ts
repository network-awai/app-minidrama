import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
import type { PublicationRecord } from './PublicationRecord.js';
import type { ProductionPhase } from './ProductionPhase.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ApprovedEpisode {
  export type PropertyKeys =
    | 'committedAt'
    | 'createdAt'
    | 'decisionId'
    | 'egressPermitted'
    | 'episodeId'
    | 'executionMode'
    | 'finalScript'
    | 'finalShotList'
    | 'governanceStatus'
    | 'isPublished'
    | 'phaseId'
    | 'title'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governanceDecision: $SingleLinkAccessor<GovernanceDecision>;
    readonly productionPhase: $SingleLinkAccessor<ProductionPhase>;
    readonly publications: PublicationRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommittedAt'
     */
    readonly committedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EpisodeId'
     */
    readonly episodeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FinalScript'
     */
    readonly finalScript: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FinalShotList'
     */
    readonly finalShotList: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ApprovedEpisode, ApprovedEpisode.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApprovedEpisode.Props = keyof ApprovedEpisode.Props,
  > = $Osdk.Instance<ApprovedEpisode, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApprovedEpisode.Props = keyof ApprovedEpisode.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ApprovedEpisode extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ApprovedEpisode';
  primaryKeyApiName: 'episodeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ApprovedEpisode.ObjectSet;
    props: ApprovedEpisode.Props;
    linksType: ApprovedEpisode.Links;
    strictProps: ApprovedEpisode.StrictProps;
    requiredProps: 'episodeId';
    apiName: 'ApprovedEpisode';
    description: 'An episode plan that has passed governance and been committed to the append-only ledger.';
    displayName: 'Approved Episode';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governanceDecision: $ObjectMetadata.Link<GovernanceDecision, false>;
      productionPhase: $ObjectMetadata.Link<ProductionPhase, false>;
      publications: $ObjectMetadata.Link<PublicationRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'episodeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommittedAt'
       */
      committedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EpisodeId'
       */
      episodeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FinalScript'
       */
      finalScript: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FinalShotList'
       */
      finalShotList: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ApprovedEpisode';
    status: 'ACTIVE';
    titleProperty: 'episodeId';
    type: 'object';
    visibility: undefined;
  };
}

export const ApprovedEpisode = {
  type: 'object',
  apiName: 'ApprovedEpisode',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'episodeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ApprovedEpisode',
  },
} satisfies ApprovedEpisode & { internalDoNotUseMetadata: { rid: string } } as ApprovedEpisode;
