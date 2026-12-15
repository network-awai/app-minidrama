import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitApprovedEpisode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    committedAt: {
      displayName: 'CommittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    finalScript: {
      displayName: 'FinalScript';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    finalShotList: {
      displayName: 'FinalShotList';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
  };

  /**
   * Commit a governance-approved episode plan to the append-only ledger.
   */
  export interface Params {
    readonly committedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly episodeId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalScript: ActionParam.PrimitiveType<'string'>;

    readonly finalShotList: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commit a governance-approved episode plan to the append-only ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitApprovedEpisode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitApprovedEpisode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commit a governance-approved episode plan to the append-only ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [committedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} episodeId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} finalScript
 * @param {ActionParam.PrimitiveType<"string">} finalShotList
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitApprovedEpisode extends ActionDefinition<commitApprovedEpisode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitApprovedEpisode';
    description: 'Commit a governance-approved episode plan to the append-only ledger.';
    displayName: 'Commit Approved Episode';
    modifiedEntities: {
      ApprovedEpisode: {
        created: true;
        modified: false;
      };
    };
    parameters: commitApprovedEpisode.ParamsDefinition;
    rid: 'ri.action.commit-approved-episode';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-approved-episode';

    signatures: commitApprovedEpisode.Signatures;
  };
  apiName: 'commitApprovedEpisode';
  type: 'action';
  unsanitizedApiName: 'commit-approved-episode';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitApprovedEpisode: commitApprovedEpisode = {
  apiName: 'commitApprovedEpisode',
  type: 'action',
  unsanitizedApiName: 'commit-approved-episode',
  osdkMetadata: $osdkMetadata,
};
