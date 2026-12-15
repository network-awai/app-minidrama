import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateEpisodeProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationSeconds: {
      displayName: 'DurationSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    profileId: {
      displayName: 'ProfileId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scriptDraft: {
      displayName: 'ScriptDraft';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shotList: {
      displayName: 'ShotList';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    theme: {
      displayName: 'Theme';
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
   * Invoke DramaLLM to produce a new episode proposal from a given theme.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly profileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly scriptDraft: ActionParam.PrimitiveType<'string'>;

    readonly shotList: ActionParam.PrimitiveType<'string'>;

    readonly theme: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invoke DramaLLM to produce a new episode proposal from a given theme.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateEpisodeProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateEpisodeProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invoke DramaLLM to produce a new episode proposal from a given theme.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [durationSeconds]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [profileId]
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"string">} scriptDraft
 * @param {ActionParam.PrimitiveType<"string">} shotList
 * @param {ActionParam.PrimitiveType<"string">} theme
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateEpisodeProposal extends ActionDefinition<generateEpisodeProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateEpisodeProposal';
    description: 'Invoke DramaLLM to produce a new episode proposal from a given theme.';
    displayName: 'Generate Episode Proposal';
    modifiedEntities: {
      EpisodeProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: generateEpisodeProposal.ParamsDefinition;
    rid: 'ri.action.generate-episode-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-episode-proposal';

    signatures: generateEpisodeProposal.Signatures;
  };
  apiName: 'generateEpisodeProposal';
  type: 'action';
  unsanitizedApiName: 'generate-episode-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateEpisodeProposal: generateEpisodeProposal = {
  apiName: 'generateEpisodeProposal',
  type: 'action',
  unsanitizedApiName: 'generate-episode-proposal',
  osdkMetadata: $osdkMetadata,
};
