import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-gtm-data under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTenantRepository = defineObject({
  apiName: "TenantRepository",
  displayName: "Tenant Repository",
  pluralDisplayName: "Tenant Repositorys",
  description: "A single cloud-itonami-* repository within the fleet, classified by ISCO vertical and maturity level.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repoName: str(),
    iscoCode: str(),
    maturityLevel: str(),
    snapshotDate: ts(),
    hasGeneratedData: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIscoVertical = defineObject({
  apiName: "IscoVertical",
  displayName: "ISCO Vertical",
  pluralDisplayName: "ISCO Verticals",
  description: "An ISCO (International Standard Classification of Occupations) vertical grouping used to categorize tenant repositories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iscoCode: str(),
    verticalLabel: str(),
    majorGroup: int(),
    subGroup: int(),
    tenantCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetSalesRecord = defineObject({
  apiName: "FleetSalesRecord",
  displayName: "Fleet Sales Record",
  pluralDisplayName: "Fleet Sales Records",
  description: "A single tenant's go-to-market sales entry within the fleet-wide sales and ads summary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repoName: str(),
    salesList: str(),
    outreachDraft: str(),
    adStrategy: str(),
    snapshotDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataLadSnapshot = defineObject({
  apiName: "DataLadSnapshot",
  displayName: "DataLad Snapshot",
  pluralDisplayName: "DataLad Snapshots",
  description: "A dated snapshot directory within the DataLad dataset, containing fleet-wide generated artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotDate: ts(),
    totalTenants: int(),
    storageBackend: str(),
    annexed: bool(),
    generatedSizeBytes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTenantChunk = defineObject({
  apiName: "TenantChunk",
  displayName: "Tenant Chunk",
  pluralDisplayName: "Tenant Chunks",
  description: "A chunked segment of the key-value tenant store used for bulk governed activity persistence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chunkIndex: int(),
    tenantCount: int(),
    snapshotDate: ts(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdsStoreEntry = defineObject({
  apiName: "AdsStoreEntry",
  displayName: "Ads Store Entry",
  pluralDisplayName: "Ads Store Entrys",
  description: "An entry in the fleet-wide sales and ads operational store, holding governed activities for a single tenant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    repoName: str(),
    activityCount: int(),
    lastUpdated: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTenantRepositoryBelongsToVertical = defineLink({
  apiName: "tenantRepositoryBelongsToVertical",
  one: {
    object: objTenantRepository,
    metadata: {
      apiName: "tenantRepositories",
      displayName: "tenantRepositories",
      pluralDisplayName: "tenantRepositories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIscoVertical,
    metadata: {
      apiName: "iscoVertical",
      displayName: "iscoVertical",
      pluralDisplayName: "iscoVertical",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFleetSalesRecordForRepository = defineLink({
  apiName: "fleetSalesRecordForRepository",
  one: {
    object: objFleetSalesRecord,
    metadata: {
      apiName: "fleetSalesRecords",
      displayName: "fleetSalesRecords",
      pluralDisplayName: "fleetSalesRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenantRepository,
    metadata: {
      apiName: "tenantRepository",
      displayName: "tenantRepository",
      pluralDisplayName: "tenantRepository",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDataLadSnapshotContainsChunk = defineLink({
  apiName: "dataLadSnapshotContainsChunk",
  one: {
    object: objDataLadSnapshot,
    metadata: {
      apiName: "tenantChunks",
      displayName: "tenantChunks",
      pluralDisplayName: "tenantChunks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenantChunk,
    metadata: {
      apiName: "dataLadSnapshot",
      displayName: "dataLadSnapshot",
      pluralDisplayName: "dataLadSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdsStoreEntryForRepository = defineLink({
  apiName: "adsStoreEntryForRepository",
  one: {
    object: objAdsStoreEntry,
    metadata: {
      apiName: "adsStoreEntries",
      displayName: "adsStoreEntries",
      pluralDisplayName: "adsStoreEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTenantRepository,
    metadata: {
      apiName: "tenantRepositoryRef4",
      displayName: "tenantRepositoryRef4",
      pluralDisplayName: "tenantRepositoryRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFleetSalesRecordInSnapshot = defineLink({
  apiName: "fleetSalesRecordInSnapshot",
  one: {
    object: objFleetSalesRecord,
    metadata: {
      apiName: "fleetSalesRecordsViaFleetSalesRecordInSnapshot",
      displayName: "fleetSalesRecordsViaFleetSalesRecordInSnapshot",
      pluralDisplayName: "fleetSalesRecordsViaFleetSalesRecordInSnapshot",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDataLadSnapshot,
    metadata: {
      apiName: "dataLadSnapshot",
      displayName: "dataLadSnapshot",
      pluralDisplayName: "dataLadSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRefreshTenantRepositorySnapshot = defineCreateObjectAction({
  objectType: objTenantRepository,
  apiName: "refresh-tenant-repository-snapshot",
  displayName: "Refresh Tenant Repository Snapshot",
  description: "Updates the snapshotDate and hasGeneratedData fields for a tenant repository after a new fleet-wide generation run completes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    repoName: reqStr(),
    iscoCode: reqStr(),
    maturityLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteIscoVerticalTenantCount = defineCreateObjectAction({
  objectType: objIscoVertical,
  apiName: "promote-isco-vertical-tenant-count",
  displayName: "Promote ISCO Vertical Tenant Count",
  description: "Recalculates the tenantCount for an ISCO vertical based on the current set of tenant repositories mapped to it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iscoCode: reqStr(),
    verticalLabel: reqStr(),
    majorGroup: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateFleetSalesRecord = defineCreateObjectAction({
  objectType: objFleetSalesRecord,
  apiName: "generate-fleet-sales-record",
  displayName: "Generate Fleet Sales Record",
  description: "Creates or updates a fleet sales record for a tenant repository, populating salesList, outreachDraft, and adStrategy references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    repoName: reqStr(),
    salesList: reqStr(),
    outreachDraft: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveDataLadSnapshot = defineCreateObjectAction({
  objectType: objDataLadSnapshot,
  apiName: "archive-data-lad-snapshot",
  displayName: "Archive DataLad Snapshot",
  description: "Marks a DataLad snapshot as archived and triggers git-annex drop to release local B2 content while preserving the pointer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotDate: reqTs(),
    totalTenants: reqInt(),
    storageBackend: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateTenantChunkCompleteness = defineCreateObjectAction({
  objectType: objTenantChunk,
  apiName: "validate-tenant-chunk-completeness",
  displayName: "Validate Tenant Chunk Completeness",
  description: "Checks whether all expected tenants are present in a chunk and sets isComplete to true if validation passes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chunkIndex: reqInt(),
    tenantCount: reqInt(),
    snapshotDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
