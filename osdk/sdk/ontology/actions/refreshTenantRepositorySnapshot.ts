import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshTenantRepositorySnapshot {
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
    hasGeneratedData: {
      displayName: 'HasGeneratedData';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iscoCode: {
      displayName: 'IscoCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maturityLevel: {
      displayName: 'MaturityLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repoName: {
      displayName: 'RepoName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotDate: {
      displayName: 'SnapshotDate';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Updates the snapshotDate and hasGeneratedData fields for a tenant repository after a new fleet-wide generation run completes.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasGeneratedData?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly maturityLevel: ActionParam.PrimitiveType<'string'>;

    readonly repoName: ActionParam.PrimitiveType<'string'>;

    readonly snapshotDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the snapshotDate and hasGeneratedData fields for a tenant repository after a new fleet-wide generation run completes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshTenantRepositorySnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshTenantRepositorySnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the snapshotDate and hasGeneratedData fields for a tenant repository after a new fleet-wide generation run completes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasGeneratedData]
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"string">} maturityLevel
 * @param {ActionParam.PrimitiveType<"string">} repoName
 * @param {ActionParam.PrimitiveType<"timestamp">} [snapshotDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshTenantRepositorySnapshot extends ActionDefinition<refreshTenantRepositorySnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshTenantRepositorySnapshot';
    description: 'Updates the snapshotDate and hasGeneratedData fields for a tenant repository after a new fleet-wide generation run completes.';
    displayName: 'Refresh Tenant Repository Snapshot';
    modifiedEntities: {
      TenantRepository: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshTenantRepositorySnapshot.ParamsDefinition;
    rid: 'ri.action.refresh-tenant-repository-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-tenant-repository-snapshot';

    signatures: refreshTenantRepositorySnapshot.Signatures;
  };
  apiName: 'refreshTenantRepositorySnapshot';
  type: 'action';
  unsanitizedApiName: 'refresh-tenant-repository-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshTenantRepositorySnapshot: refreshTenantRepositorySnapshot = {
  apiName: 'refreshTenantRepositorySnapshot',
  type: 'action',
  unsanitizedApiName: 'refresh-tenant-repository-snapshot',
  osdkMetadata: $osdkMetadata,
};
