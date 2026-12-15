import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace transitionCoordinatorMode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeMode: {
      displayName: 'ActiveMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cellPath: {
      displayName: 'CellPath';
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
    isTaxonomyLoaded: {
      displayName: 'IsTaxonomyLoaded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModeTransition: {
      displayName: 'LastModeTransition';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    supportedModes: {
      displayName: 'SupportedModes';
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
   * Changes the active routing mode of the coordinator cell (e.g. from noop to lookup).
   */
  export interface Params {
    readonly activeMode: ActionParam.PrimitiveType<'string'>;

    readonly cellPath: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTaxonomyLoaded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModeTransition?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly supportedModes: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Changes the active routing mode of the coordinator cell (e.g. from noop to lookup).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: transitionCoordinatorMode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<transitionCoordinatorMode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Changes the active routing mode of the coordinator cell (e.g. from noop to lookup).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} activeMode
 * @param {ActionParam.PrimitiveType<"string">} cellPath
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTaxonomyLoaded]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModeTransition]
 * @param {ActionParam.PrimitiveType<"string">} supportedModes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface transitionCoordinatorMode extends ActionDefinition<transitionCoordinatorMode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'transitionCoordinatorMode';
    description: 'Changes the active routing mode of the coordinator cell (e.g. from noop to lookup).';
    displayName: 'Transition Coordinator Mode';
    modifiedEntities: {
      CoordinatorCell: {
        created: true;
        modified: false;
      };
    };
    parameters: transitionCoordinatorMode.ParamsDefinition;
    rid: 'ri.action.transition-coordinator-mode';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'transition-coordinator-mode';

    signatures: transitionCoordinatorMode.Signatures;
  };
  apiName: 'transitionCoordinatorMode';
  type: 'action';
  unsanitizedApiName: 'transition-coordinator-mode';
  osdkMetadata: typeof $osdkMetadata;
}

export const transitionCoordinatorMode: transitionCoordinatorMode = {
  apiName: 'transitionCoordinatorMode',
  type: 'action',
  unsanitizedApiName: 'transition-coordinator-mode',
  osdkMetadata: $osdkMetadata,
};
