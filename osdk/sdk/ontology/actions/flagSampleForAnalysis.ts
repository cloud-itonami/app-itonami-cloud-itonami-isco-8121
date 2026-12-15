import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagSampleForAnalysis {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alloyGrade: {
      displayName: 'AlloyGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    analysisPending: {
      displayName: 'AnalysisPending';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    collectionTimestamp: {
      displayName: 'CollectionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    processStage: {
      displayName: 'ProcessStage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sampleBatchId: {
      displayName: 'SampleBatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sampleCount: {
      displayName: 'SampleCount';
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
   * Flags a sample batch as pending laboratory analysis for quality verification.
   */
  export interface Params {
    readonly alloyGrade: ActionParam.PrimitiveType<'string'>;

    readonly analysisPending?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly collectionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly processStage: ActionParam.PrimitiveType<'string'>;

    readonly sampleBatchId: ActionParam.PrimitiveType<'string'>;

    readonly sampleCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a sample batch as pending laboratory analysis for quality verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagSampleForAnalysis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagSampleForAnalysis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a sample batch as pending laboratory analysis for quality verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} alloyGrade
 * @param {ActionParam.PrimitiveType<"boolean">} [analysisPending]
 * @param {ActionParam.PrimitiveType<"timestamp">} collectionTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} processStage
 * @param {ActionParam.PrimitiveType<"string">} sampleBatchId
 * @param {ActionParam.PrimitiveType<"integer">} [sampleCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagSampleForAnalysis extends ActionDefinition<flagSampleForAnalysis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagSampleForAnalysis';
    description: 'Flags a sample batch as pending laboratory analysis for quality verification.';
    displayName: 'Flag Sample for Analysis';
    modifiedEntities: {
      MetalSampleBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: flagSampleForAnalysis.ParamsDefinition;
    rid: 'ri.action.flag-sample-for-analysis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-sample-for-analysis';

    signatures: flagSampleForAnalysis.Signatures;
  };
  apiName: 'flagSampleForAnalysis';
  type: 'action';
  unsanitizedApiName: 'flag-sample-for-analysis';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagSampleForAnalysis: flagSampleForAnalysis = {
  apiName: 'flagSampleForAnalysis',
  type: 'action',
  unsanitizedApiName: 'flag-sample-for-analysis',
  osdkMetadata: $osdkMetadata,
};
