import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace blockGovernorGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionClassification: {
      displayName: 'ActionClassification';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approverId: {
      displayName: 'ApproverId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    gateDecision: {
      displayName: 'GateDecision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateTimestamp: {
      displayName: 'GateTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresHumanSignoff: {
      displayName: 'RequiresHumanSignoff';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Human operator blocks a proposed robot action, preventing execution and logging the decision.
   */
  export interface Params {
    readonly actionClassification: ActionParam.PrimitiveType<'string'>;

    readonly approverId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateDecision?: ActionParam.PrimitiveType<'string'> | null;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly gateTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanSignoff: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Human operator blocks a proposed robot action, preventing execution and logging the decision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: blockGovernorGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<blockGovernorGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Human operator blocks a proposed robot action, preventing execution and logging the decision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionClassification
 * @param {ActionParam.PrimitiveType<"string">} [approverId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [gateDecision]
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"timestamp">} gateTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} requiresHumanSignoff
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface blockGovernorGate extends ActionDefinition<blockGovernorGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'blockGovernorGate';
    description: 'Human operator blocks a proposed robot action, preventing execution and logging the decision.';
    displayName: 'Block Governor Gate';
    modifiedEntities: {
      GovernorActionGate: {
        created: true;
        modified: false;
      };
    };
    parameters: blockGovernorGate.ParamsDefinition;
    rid: 'ri.action.block-governor-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'block-governor-gate';

    signatures: blockGovernorGate.Signatures;
  };
  apiName: 'blockGovernorGate';
  type: 'action';
  unsanitizedApiName: 'block-governor-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const blockGovernorGate: blockGovernorGate = {
  apiName: 'blockGovernorGate',
  type: 'action',
  unsanitizedApiName: 'block-governor-gate',
  osdkMetadata: $osdkMetadata,
};
