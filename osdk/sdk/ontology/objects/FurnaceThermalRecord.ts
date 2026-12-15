import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionRunRecord } from './ProductionRunRecord.js';
import type { RobotActorProfile } from './RobotActorProfile.js';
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

export namespace FurnaceThermalRecord {
  export type PropertyKeys =
    | 'actorProfileId'
    | 'captureTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isWithinTolerance'
    | 'measuredTemperatureCelsius'
    | 'robotId'
    | 'sensorZone'
    | 'thermalRecordId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly thermalRecord: $SingleLinkAccessor<RobotActorProfile>;
    readonly thermalRecords: ProductionRunRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorProfileId'
     */
    readonly actorProfileId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CaptureTimestamp'
     */
    readonly captureTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsWithinTolerance'
     */
    readonly isWithinTolerance: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredTemperatureCelsius'
     */
    readonly measuredTemperatureCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SensorZone'
     */
    readonly sensorZone: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThermalRecordId'
     */
    readonly thermalRecordId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<FurnaceThermalRecord, FurnaceThermalRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FurnaceThermalRecord.Props = keyof FurnaceThermalRecord.Props,
  > = $Osdk.Instance<FurnaceThermalRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FurnaceThermalRecord.Props = keyof FurnaceThermalRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FurnaceThermalRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FurnaceThermalRecord';
  primaryKeyApiName: 'thermalRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FurnaceThermalRecord.ObjectSet;
    props: FurnaceThermalRecord.Props;
    linksType: FurnaceThermalRecord.Links;
    strictProps: FurnaceThermalRecord.StrictProps;
    requiredProps: 'thermalRecordId';
    apiName: 'FurnaceThermalRecord';
    description: 'A timestamped temperature measurement captured by the monitoring robot near a furnace or rolling-mill hot zone.';
    displayName: 'Furnace Thermal Record';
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
      thermalRecord: $ObjectMetadata.Link<RobotActorProfile, false>;
      thermalRecords: $ObjectMetadata.Link<ProductionRunRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'thermalRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorProfileId'
       */
      actorProfileId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaptureTimestamp'
       */
      captureTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsWithinTolerance'
       */
      isWithinTolerance: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredTemperatureCelsius'
       */
      measuredTemperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SensorZone'
       */
      sensorZone: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThermalRecordId'
       */
      thermalRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.FurnaceThermalRecord';
    status: 'ACTIVE';
    titleProperty: 'thermalRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const FurnaceThermalRecord = {
  type: 'object',
  apiName: 'FurnaceThermalRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'thermalRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FurnaceThermalRecord',
  },
} satisfies FurnaceThermalRecord & { internalDoNotUseMetadata: { rid: string } } as FurnaceThermalRecord;
