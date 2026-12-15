import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionRunRecord } from './ProductionRunRecord.js';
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

export namespace MetalSampleBatch {
  export type PropertyKeys =
    | 'alloyGrade'
    | 'analysisPending'
    | 'collectionTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'processStage'
    | 'sampleBatchId'
    | 'sampleCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sampleBatches: ProductionRunRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AlloyGrade'
     */
    readonly alloyGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AnalysisPending'
     */
    readonly analysisPending: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CollectionTimestamp'
     */
    readonly collectionTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'ProcessStage'
     */
    readonly processStage: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SampleBatchId'
     */
    readonly sampleBatchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SampleCount'
     */
    readonly sampleCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MetalSampleBatch, MetalSampleBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MetalSampleBatch.Props = keyof MetalSampleBatch.Props,
  > = $Osdk.Instance<MetalSampleBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MetalSampleBatch.Props = keyof MetalSampleBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MetalSampleBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MetalSampleBatch';
  primaryKeyApiName: 'sampleBatchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MetalSampleBatch.ObjectSet;
    props: MetalSampleBatch.Props;
    linksType: MetalSampleBatch.Links;
    strictProps: MetalSampleBatch.StrictProps;
    requiredProps: 'sampleBatchId';
    apiName: 'MetalSampleBatch';
    description: 'A batch of physical metal samples collected by the robot for quality analysis at defined process stages.';
    displayName: 'Metal Sample Batch';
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
      sampleBatches: $ObjectMetadata.Link<ProductionRunRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sampleBatchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AlloyGrade'
       */
      alloyGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AnalysisPending'
       */
      analysisPending: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CollectionTimestamp'
       */
      collectionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ProcessStage'
       */
      processStage: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SampleBatchId'
       */
      sampleBatchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SampleCount'
       */
      sampleCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.MetalSampleBatch';
    status: 'ACTIVE';
    titleProperty: 'sampleBatchId';
    type: 'object';
    visibility: undefined;
  };
}

export const MetalSampleBatch = {
  type: 'object',
  apiName: 'MetalSampleBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sampleBatchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MetalSampleBatch',
  },
} satisfies MetalSampleBatch & { internalDoNotUseMetadata: { rid: string } } as MetalSampleBatch;
