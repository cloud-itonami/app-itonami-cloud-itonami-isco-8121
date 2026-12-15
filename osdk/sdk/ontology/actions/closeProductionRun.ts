import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeProductionRun {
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
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outputMassKg: {
      displayName: 'OutputMassKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    productionRunId: {
      displayName: 'ProductionRunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runEndTimestamp: {
      displayName: 'RunEndTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    runStartTimestamp: {
      displayName: 'RunStartTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    runStatus: {
      displayName: 'RunStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sampleBatchId: {
      displayName: 'SampleBatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    thermalRecordId: {
      displayName: 'ThermalRecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    yieldRatePercent: {
      displayName: 'YieldRatePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Marks a production run as completed, finalizing yield calculations and triggering audit review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ledgerEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly outputMassKg: ActionParam.PrimitiveType<'double'>;

    readonly productionRunId: ActionParam.PrimitiveType<'string'>;

    readonly runEndTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly runStartTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly runStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly sampleBatchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly thermalRecordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldRatePercent?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a production run as completed, finalizing yield calculations and triggering audit review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeProductionRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeProductionRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a production run as completed, finalizing yield calculations and triggering audit review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ledgerEntryId]
 * @param {ActionParam.PrimitiveType<"double">} outputMassKg
 * @param {ActionParam.PrimitiveType<"string">} productionRunId
 * @param {ActionParam.PrimitiveType<"timestamp">} runEndTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} runStartTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [runStatus]
 * @param {ActionParam.PrimitiveType<"string">} [sampleBatchId]
 * @param {ActionParam.PrimitiveType<"string">} [thermalRecordId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [yieldRatePercent]
 */
export interface closeProductionRun extends ActionDefinition<closeProductionRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeProductionRun';
    description: 'Marks a production run as completed, finalizing yield calculations and triggering audit review.';
    displayName: 'Close Production Run';
    modifiedEntities: {
      ProductionRunRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: closeProductionRun.ParamsDefinition;
    rid: 'ri.action.close-production-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-production-run';

    signatures: closeProductionRun.Signatures;
  };
  apiName: 'closeProductionRun';
  type: 'action';
  unsanitizedApiName: 'close-production-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeProductionRun: closeProductionRun = {
  apiName: 'closeProductionRun',
  type: 'action',
  unsanitizedApiName: 'close-production-run',
  osdkMetadata: $osdkMetadata,
};
