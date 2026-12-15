import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordQualityDeviation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditTimestamp: {
      displayName: 'AuditTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    correctiveActionTaken: {
      displayName: 'CorrectiveActionTaken';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deviationDescription: {
      displayName: 'DeviationDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
      nullable: false;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: true;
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
   * Creates a new audit ledger entry documenting a detected quality deviation during a production run.
   */
  export interface Params {
    readonly auditTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly correctiveActionTaken: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deviationDescription: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ledgerEntryId: ActionParam.PrimitiveType<'string'>;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new audit ledger entry documenting a detected quality deviation during a production run.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordQualityDeviation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordQualityDeviation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new audit ledger entry documenting a detected quality deviation during a production run.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} auditTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} correctiveActionTaken
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deviationDescription
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ledgerEntryId
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"integer">} [severityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordQualityDeviation extends ActionDefinition<recordQualityDeviation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordQualityDeviation';
    description: 'Creates a new audit ledger entry documenting a detected quality deviation during a production run.';
    displayName: 'Record Quality Deviation';
    modifiedEntities: {
      QualityAuditLedger: {
        created: true;
        modified: false;
      };
    };
    parameters: recordQualityDeviation.ParamsDefinition;
    rid: 'ri.action.record-quality-deviation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-quality-deviation';

    signatures: recordQualityDeviation.Signatures;
  };
  apiName: 'recordQualityDeviation';
  type: 'action';
  unsanitizedApiName: 'record-quality-deviation';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordQualityDeviation: recordQualityDeviation = {
  apiName: 'recordQualityDeviation',
  type: 'action',
  unsanitizedApiName: 'record-quality-deviation',
  osdkMetadata: $osdkMetadata,
};
