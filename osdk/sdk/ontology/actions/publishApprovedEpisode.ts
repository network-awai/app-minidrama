import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishApprovedEpisode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    episodeId: {
      displayName: 'EpisodeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationId: {
      displayName: 'PublicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    videoUrl: {
      displayName: 'VideoUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    viewCount: {
      displayName: 'ViewCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Publish a committed episode to the Aozora video surface.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly episodeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly publicationId: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly videoUrl: ActionParam.PrimitiveType<'string'>;

    readonly viewCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish a committed episode to the Aozora video surface.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishApprovedEpisode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishApprovedEpisode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publish a committed episode to the Aozora video surface.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [episodeId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} publicationId
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} videoUrl
 * @param {ActionParam.PrimitiveType<"integer">} viewCount
 */
export interface publishApprovedEpisode extends ActionDefinition<publishApprovedEpisode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishApprovedEpisode';
    description: 'Publish a committed episode to the Aozora video surface.';
    displayName: 'Publish Approved Episode';
    modifiedEntities: {
      PublicationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: publishApprovedEpisode.ParamsDefinition;
    rid: 'ri.action.publish-approved-episode';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-approved-episode';

    signatures: publishApprovedEpisode.Signatures;
  };
  apiName: 'publishApprovedEpisode';
  type: 'action';
  unsanitizedApiName: 'publish-approved-episode';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishApprovedEpisode: publishApprovedEpisode = {
  apiName: 'publishApprovedEpisode',
  type: 'action',
  unsanitizedApiName: 'publish-approved-episode',
  osdkMetadata: $osdkMetadata,
};
