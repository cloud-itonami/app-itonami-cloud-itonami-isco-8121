import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorGate {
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
   * Human operator approves a pending governor action gate, allowing the robot to proceed with the proposed action.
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
     * Human operator approves a pending governor action gate, allowing the robot to proceed with the proposed action.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Human operator approves a pending governor action gate, allowing the robot to proceed with the proposed action.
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
export interface approveGovernorGate extends ActionDefinition<approveGovernorGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorGate';
    description: 'Human operator approves a pending governor action gate, allowing the robot to proceed with the proposed action.';
    displayName: 'Approve Governor Gate';
    modifiedEntities: {
      GovernorActionGate: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorGate.ParamsDefinition;
    rid: 'ri.action.approve-governor-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-gate';

    signatures: approveGovernorGate.Signatures;
  };
  apiName: 'approveGovernorGate';
  type: 'action';
  unsanitizedApiName: 'approve-governor-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorGate: approveGovernorGate = {
  apiName: 'approveGovernorGate',
  type: 'action',
  unsanitizedApiName: 'approve-governor-gate',
  osdkMetadata: $osdkMetadata,
};
