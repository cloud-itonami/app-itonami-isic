import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMutationEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliedAt: {
      displayName: 'AppliedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    appliedBy: {
      displayName: 'AppliedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    entityId: {
      displayName: 'EntityId';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReversible: {
      displayName: 'IsReversible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    mutationType: {
      displayName: 'MutationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetCode: {
      displayName: 'TargetCode';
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
   * Logs a mutation against a classification node for audit and replay purposes.
   */
  export interface Params {
    readonly appliedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly appliedBy: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReversible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly mutationType: ActionParam.PrimitiveType<'string'>;

    readonly targetCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a mutation against a classification node for audit and replay purposes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMutationEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMutationEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a mutation against a classification node for audit and replay purposes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [appliedAt]
 * @param {ActionParam.PrimitiveType<"string">} appliedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReversible]
 * @param {ActionParam.PrimitiveType<"string">} mutationType
 * @param {ActionParam.PrimitiveType<"string">} targetCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMutationEvent extends ActionDefinition<recordMutationEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMutationEvent';
    description: 'Logs a mutation against a classification node for audit and replay purposes.';
    displayName: 'Record Mutation Event';
    modifiedEntities: {
      MutationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMutationEvent.ParamsDefinition;
    rid: 'ri.action.record-mutation-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-mutation-event';

    signatures: recordMutationEvent.Signatures;
  };
  apiName: 'recordMutationEvent';
  type: 'action';
  unsanitizedApiName: 'record-mutation-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMutationEvent: recordMutationEvent = {
  apiName: 'recordMutationEvent',
  type: 'action',
  unsanitizedApiName: 'record-mutation-event',
  osdkMetadata: $osdkMetadata,
};
