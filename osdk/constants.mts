export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-gtm-data" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-gtm-data-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamigtmdata" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiGtmData" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami GTM Data Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the cloud-itonami blueprint fleet's go-to-market data, covering tenant repositories, ISCO vertical classifications, fleet sales records, and outreach artifacts managed via DataLad and Bac" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-gtm-data-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TenantRepository": "entityId",
  "IscoVertical": "entityId",
  "FleetSalesRecord": "entityId",
  "DataLadSnapshot": "entityId",
  "TenantChunk": "entityId",
  "AdsStoreEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "refresh-tenant-repository-snapshot": {
    "objectType": "TenantRepository",
    "primaryKey": "entityId"
  },
  "promote-isco-vertical-tenant-count": {
    "objectType": "IscoVertical",
    "primaryKey": "entityId"
  },
  "generate-fleet-sales-record": {
    "objectType": "FleetSalesRecord",
    "primaryKey": "entityId"
  },
  "archive-data-lad-snapshot": {
    "objectType": "DataLadSnapshot",
    "primaryKey": "entityId"
  },
  "validate-tenant-chunk-completeness": {
    "objectType": "TenantChunk",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
