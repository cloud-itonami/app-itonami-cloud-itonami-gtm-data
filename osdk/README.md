<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-gtm-data — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-gtm-data-v1`
- **Display Name**: GTM-DATA Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `gtmDataToRepositoryAnchor` -> `gov.RepositoryAnchor`, `gtmDataToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `GtmDataSchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (GTM-DATA).
- `GtmDataConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `GtmDataCrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting GTM-DATA concepts to external registries.
- `GtmDataReceipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for GTM-DATA.
