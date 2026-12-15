import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateTenantChunkCompleteness {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chunkIndex: {
      displayName: 'ChunkIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    snapshotDate: {
      displayName: 'SnapshotDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tenantCount: {
      displayName: 'TenantCount';
      multiplicity: false;
      nullable: false;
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
   * Checks whether all expected tenants are present in a chunk and sets isComplete to true if validation passes.
   */
  export interface Params {
    readonly chunkIndex: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly snapshotDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly tenantCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Checks whether all expected tenants are present in a chunk and sets isComplete to true if validation passes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateTenantChunkCompleteness.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateTenantChunkCompleteness.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Checks whether all expected tenants are present in a chunk and sets isComplete to true if validation passes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} chunkIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotDate
 * @param {ActionParam.PrimitiveType<"integer">} tenantCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateTenantChunkCompleteness extends ActionDefinition<validateTenantChunkCompleteness.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateTenantChunkCompleteness';
    description: 'Checks whether all expected tenants are present in a chunk and sets isComplete to true if validation passes.';
    displayName: 'Validate Tenant Chunk Completeness';
    modifiedEntities: {
      TenantChunk: {
        created: true;
        modified: false;
      };
    };
    parameters: validateTenantChunkCompleteness.ParamsDefinition;
    rid: 'ri.action.validate-tenant-chunk-completeness';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-tenant-chunk-completeness';

    signatures: validateTenantChunkCompleteness.Signatures;
  };
  apiName: 'validateTenantChunkCompleteness';
  type: 'action';
  unsanitizedApiName: 'validate-tenant-chunk-completeness';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateTenantChunkCompleteness: validateTenantChunkCompleteness = {
  apiName: 'validateTenantChunkCompleteness',
  type: 'action',
  unsanitizedApiName: 'validate-tenant-chunk-completeness',
  osdkMetadata: $osdkMetadata,
};
