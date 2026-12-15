import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace archiveDataLadSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annexed: {
      displayName: 'Annexed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    generatedSizeBytes: {
      displayName: 'GeneratedSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotDate: {
      displayName: 'SnapshotDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    storageBackend: {
      displayName: 'StorageBackend';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalTenants: {
      displayName: 'TotalTenants';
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
   * Marks a DataLad snapshot as archived and triggers git-annex drop to release local B2 content while preserving the pointer.
   */
  export interface Params {
    readonly annexed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly snapshotDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly storageBackend: ActionParam.PrimitiveType<'string'>;

    readonly totalTenants: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a DataLad snapshot as archived and triggers git-annex drop to release local B2 content while preserving the pointer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: archiveDataLadSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<archiveDataLadSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a DataLad snapshot as archived and triggers git-annex drop to release local B2 content while preserving the pointer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [annexed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [generatedSizeBytes]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotDate
 * @param {ActionParam.PrimitiveType<"string">} storageBackend
 * @param {ActionParam.PrimitiveType<"integer">} totalTenants
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface archiveDataLadSnapshot extends ActionDefinition<archiveDataLadSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'archiveDataLadSnapshot';
    description: 'Marks a DataLad snapshot as archived and triggers git-annex drop to release local B2 content while preserving the pointer.';
    displayName: 'Archive DataLad Snapshot';
    modifiedEntities: {
      DataLadSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: archiveDataLadSnapshot.ParamsDefinition;
    rid: 'ri.action.archive-data-lad-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'archive-data-lad-snapshot';

    signatures: archiveDataLadSnapshot.Signatures;
  };
  apiName: 'archiveDataLadSnapshot';
  type: 'action';
  unsanitizedApiName: 'archive-data-lad-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const archiveDataLadSnapshot: archiveDataLadSnapshot = {
  apiName: 'archiveDataLadSnapshot',
  type: 'action',
  unsanitizedApiName: 'archive-data-lad-snapshot',
  osdkMetadata: $osdkMetadata,
};
