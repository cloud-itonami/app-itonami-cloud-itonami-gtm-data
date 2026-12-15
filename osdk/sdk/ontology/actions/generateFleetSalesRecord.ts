import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateFleetSalesRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adStrategy: {
      displayName: 'AdStrategy';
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
    outreachDraft: {
      displayName: 'OutreachDraft';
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
    salesList: {
      displayName: 'SalesList';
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
   * Creates or updates a fleet sales record for a tenant repository, populating salesList, outreachDraft, and adStrategy references.
   */
  export interface Params {
    readonly adStrategy?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outreachDraft: ActionParam.PrimitiveType<'string'>;

    readonly repoName: ActionParam.PrimitiveType<'string'>;

    readonly salesList: ActionParam.PrimitiveType<'string'>;

    readonly snapshotDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a fleet sales record for a tenant repository, populating salesList, outreachDraft, and adStrategy references.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateFleetSalesRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateFleetSalesRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a fleet sales record for a tenant repository, populating salesList, outreachDraft, and adStrategy references.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [adStrategy]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} outreachDraft
 * @param {ActionParam.PrimitiveType<"string">} repoName
 * @param {ActionParam.PrimitiveType<"string">} salesList
 * @param {ActionParam.PrimitiveType<"timestamp">} [snapshotDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateFleetSalesRecord extends ActionDefinition<generateFleetSalesRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateFleetSalesRecord';
    description: 'Creates or updates a fleet sales record for a tenant repository, populating salesList, outreachDraft, and adStrategy references.';
    displayName: 'Generate Fleet Sales Record';
    modifiedEntities: {
      FleetSalesRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: generateFleetSalesRecord.ParamsDefinition;
    rid: 'ri.action.generate-fleet-sales-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-fleet-sales-record';

    signatures: generateFleetSalesRecord.Signatures;
  };
  apiName: 'generateFleetSalesRecord';
  type: 'action';
  unsanitizedApiName: 'generate-fleet-sales-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateFleetSalesRecord: generateFleetSalesRecord = {
  apiName: 'generateFleetSalesRecord',
  type: 'action',
  unsanitizedApiName: 'generate-fleet-sales-record',
  osdkMetadata: $osdkMetadata,
};
