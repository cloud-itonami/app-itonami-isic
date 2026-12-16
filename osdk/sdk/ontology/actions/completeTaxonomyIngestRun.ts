import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeTaxonomyIngestRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nodesIngested: {
      displayName: 'NodesIngested';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runCompletedAt: {
      displayName: 'RunCompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    runStartedAt: {
      displayName: 'RunStartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sentinelCount: {
      displayName: 'SentinelCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Finalizes an ingest run by setting runCompletedAt and isComplete=true.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nodesIngested: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runCompletedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly runStartedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sentinelCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes an ingest run by setting runCompletedAt and isComplete=true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeTaxonomyIngestRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeTaxonomyIngestRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes an ingest run by setting runCompletedAt and isComplete=true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"integer">} nodesIngested
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} runCompletedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} runStartedAt
 * @param {ActionParam.PrimitiveType<"integer">} [sentinelCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeTaxonomyIngestRun extends ActionDefinition<completeTaxonomyIngestRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeTaxonomyIngestRun';
    description: 'Finalizes an ingest run by setting runCompletedAt and isComplete=true.';
    displayName: 'Complete Taxonomy Ingest Run';
    modifiedEntities: {
      TaxonomyIngestRun: {
        created: true;
        modified: false;
      };
    };
    parameters: completeTaxonomyIngestRun.ParamsDefinition;
    rid: 'ri.action.complete-taxonomy-ingest-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-taxonomy-ingest-run';

    signatures: completeTaxonomyIngestRun.Signatures;
  };
  apiName: 'completeTaxonomyIngestRun';
  type: 'action';
  unsanitizedApiName: 'complete-taxonomy-ingest-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeTaxonomyIngestRun: completeTaxonomyIngestRun = {
  apiName: 'completeTaxonomyIngestRun',
  type: 'action',
  unsanitizedApiName: 'complete-taxonomy-ingest-run',
  osdkMetadata: $osdkMetadata,
};
