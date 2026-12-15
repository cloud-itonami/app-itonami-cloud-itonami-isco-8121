import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FurnaceThermalRecord } from './FurnaceThermalRecord.js';
import type { MetalSampleBatch } from './MetalSampleBatch.js';
import type { QualityAuditLedger } from './QualityAuditLedger.js';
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

export namespace ProductionRunRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ledgerEntryId'
    | 'outputMassKg'
    | 'productionRunId'
    | 'runEndTimestamp'
    | 'runStartTimestamp'
    | 'runStatus'
    | 'sampleBatchId'
    | 'thermalRecordId'
    | 'updatedAt'
    | 'validationDigest'
    | 'yieldRatePercent';

  export interface Links {
    readonly productionRun: $SingleLinkAccessor<FurnaceThermalRecord>;
    readonly productionRunRef2: $SingleLinkAccessor<MetalSampleBatch>;
    readonly productionRunRef4: $SingleLinkAccessor<QualityAuditLedger>;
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
     *   display name: 'LedgerEntryId'
     */
    readonly ledgerEntryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutputMassKg'
     */
    readonly outputMassKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductionRunId'
     */
    readonly productionRunId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RunEndTimestamp'
     */
    readonly runEndTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunStartTimestamp'
     */
    readonly runStartTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunStatus'
     */
    readonly runStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SampleBatchId'
     */
    readonly sampleBatchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThermalRecordId'
     */
    readonly thermalRecordId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'YieldRatePercent'
     */
    readonly yieldRatePercent: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProductionRunRecord, ProductionRunRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionRunRecord.Props = keyof ProductionRunRecord.Props,
  > = $Osdk.Instance<ProductionRunRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionRunRecord.Props = keyof ProductionRunRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProductionRunRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProductionRunRecord';
  primaryKeyApiName: 'productionRunId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProductionRunRecord.ObjectSet;
    props: ProductionRunRecord.Props;
    linksType: ProductionRunRecord.Links;
    strictProps: ProductionRunRecord.StrictProps;
    requiredProps: 'productionRunId';
    apiName: 'ProductionRunRecord';
    description: 'A record of a complete metal processing production run, linking thermal data, samples, and quality outcomes.';
    displayName: 'Production Run Record';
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
      productionRun: $ObjectMetadata.Link<FurnaceThermalRecord, false>;
      productionRunRef2: $ObjectMetadata.Link<MetalSampleBatch, false>;
      productionRunRef4: $ObjectMetadata.Link<QualityAuditLedger, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'productionRunId';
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
       *   display name: 'LedgerEntryId'
       */
      ledgerEntryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutputMassKg'
       */
      outputMassKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductionRunId'
       */
      productionRunId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunEndTimestamp'
       */
      runEndTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunStartTimestamp'
       */
      runStartTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunStatus'
       */
      runStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SampleBatchId'
       */
      sampleBatchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThermalRecordId'
       */
      thermalRecordId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'YieldRatePercent'
       */
      yieldRatePercent: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.ProductionRunRecord';
    status: 'ACTIVE';
    titleProperty: 'productionRunId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProductionRunRecord = {
  type: 'object',
  apiName: 'ProductionRunRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'productionRunId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProductionRunRecord',
  },
} satisfies ProductionRunRecord & { internalDoNotUseMetadata: { rid: string } } as ProductionRunRecord;
