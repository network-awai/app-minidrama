import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ApprovedEpisode } from './ApprovedEpisode.js';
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

export namespace PublicationRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'episodeId'
    | 'executionMode'
    | 'governanceStatus'
    | 'publicationId'
    | 'publishedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'videoUrl'
    | 'viewCount';

  export interface Links {
    readonly approvedEpisode: $SingleLinkAccessor<ApprovedEpisode>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
    readonly episodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationId'
     */
    readonly publicationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PublishedAt'
     */
    readonly publishedAt: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VideoUrl'
     */
    readonly videoUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ViewCount'
     */
    readonly viewCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PublicationRecord, PublicationRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PublicationRecord.Props = keyof PublicationRecord.Props,
  > = $Osdk.Instance<PublicationRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PublicationRecord.Props = keyof PublicationRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PublicationRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PublicationRecord';
  primaryKeyApiName: 'publicationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PublicationRecord.ObjectSet;
    props: PublicationRecord.Props;
    linksType: PublicationRecord.Links;
    strictProps: PublicationRecord.StrictProps;
    requiredProps: 'publicationId';
    apiName: 'PublicationRecord';
    description: 'A record of an approved episode being published to the Aozora video surface.';
    displayName: 'Publication Record';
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
      approvedEpisode: $ObjectMetadata.Link<ApprovedEpisode, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'publicationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      episodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationId'
       */
      publicationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishedAt'
       */
      publishedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VideoUrl'
       */
      videoUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ViewCount'
       */
      viewCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.PublicationRecord';
    status: 'ACTIVE';
    titleProperty: 'publicationId';
    type: 'object';
    visibility: undefined;
  };
}

export const PublicationRecord = {
  type: 'object',
  apiName: 'PublicationRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'publicationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PublicationRecord',
  },
} satisfies PublicationRecord & { internalDoNotUseMetadata: { rid: string } } as PublicationRecord;
