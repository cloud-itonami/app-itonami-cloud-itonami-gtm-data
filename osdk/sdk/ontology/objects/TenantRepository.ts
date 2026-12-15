import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IscoVertical } from './IscoVertical.js';
import type { FleetSalesRecord } from './FleetSalesRecord.js';
import type { AdsStoreEntry } from './AdsStoreEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TenantRepository {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasGeneratedData'
    | 'iscoCode'
    | 'maturityLevel'
    | 'repoName'
    | 'snapshotDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly tenantRepositories: IscoVertical.ObjectSet;
    readonly tenantRepository: $SingleLinkAccessor<FleetSalesRecord>;
    readonly tenantRepositoryRef4: $SingleLinkAccessor<AdsStoreEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasGeneratedData'
     */
    readonly hasGeneratedData: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IscoCode'
     */
    readonly iscoCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaturityLevel'
     */
    readonly maturityLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepoName'
     */
    readonly repoName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotDate'
     */
    readonly snapshotDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TenantRepository, TenantRepository.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenantRepository.Props = keyof TenantRepository.Props,
  > = $Osdk.Instance<TenantRepository, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenantRepository.Props = keyof TenantRepository.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TenantRepository extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TenantRepository';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TenantRepository.ObjectSet;
    props: TenantRepository.Props;
    linksType: TenantRepository.Links;
    strictProps: TenantRepository.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TenantRepository';
    description: 'A single cloud-itonami-* repository within the fleet, classified by ISCO vertical and maturity level.';
    displayName: 'Tenant Repository';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      tenantRepositories: $ObjectMetadata.Link<IscoVertical, true>;
      tenantRepository: $ObjectMetadata.Link<FleetSalesRecord, false>;
      tenantRepositoryRef4: $ObjectMetadata.Link<AdsStoreEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasGeneratedData'
       */
      hasGeneratedData: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IscoCode'
       */
      iscoCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaturityLevel'
       */
      maturityLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepoName'
       */
      repoName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotDate'
       */
      snapshotDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TenantRepository';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TenantRepository = {
  type: 'object',
  apiName: 'TenantRepository',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TenantRepository',
  },
} satisfies TenantRepository & { internalDoNotUseMetadata: { rid: string } } as TenantRepository;
