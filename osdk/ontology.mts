import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8121 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFurnaceThermalRecord = defineObject({
  apiName: "FurnaceThermalRecord",
  displayName: "Furnace Thermal Record",
  pluralDisplayName: "Furnace Thermal Records",
  description: "A timestamped temperature measurement captured by the monitoring robot near a furnace or rolling-mill hot zone.",
  primaryKeyPropertyApiName: "thermalRecordId",
  titlePropertyApiName: "thermalRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    thermalRecordId: str(),
    measuredTemperatureCelsius: dbl(),
    sensorZone: str(),
    captureTimestamp: ts(),
    robotId: str(),
    isWithinTolerance: bool(),
    actorProfileId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMetalSampleBatch = defineObject({
  apiName: "MetalSampleBatch",
  displayName: "Metal Sample Batch",
  pluralDisplayName: "Metal Sample Batchs",
  description: "A batch of physical metal samples collected by the robot for quality analysis at defined process stages.",
  primaryKeyPropertyApiName: "sampleBatchId",
  titlePropertyApiName: "sampleBatchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sampleBatchId: str(),
    alloyGrade: str(),
    collectionTimestamp: ts(),
    processStage: str(),
    sampleCount: int(),
    analysisPending: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorActionGate = defineObject({
  apiName: "GovernorActionGate",
  displayName: "Governor Action Gate",
  pluralDisplayName: "Governor Action Gates",
  description: "A governance gate record that tracks whether a proposed robot action has been approved, blocked, or is pending human sign-off.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    actionClassification: str(),
    requiresHumanSignoff: bool(),
    gateTimestamp: ts(),
    gateDecision: str(),
    approverId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityAuditLedger = defineObject({
  apiName: "QualityAuditLedger",
  displayName: "Quality Audit Ledger",
  pluralDisplayName: "Quality Audit Ledgers",
  description: "An immutable audit entry recording quality decisions, deviations, and corrective actions for a production run.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    auditTimestamp: ts(),
    deviationDescription: str(),
    correctiveActionTaken: bool(),
    severityLevel: int(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotActorProfile = defineObject({
  apiName: "RobotActorProfile",
  displayName: "Robot Actor Profile",
  pluralDisplayName: "Robot Actor Profiles",
  description: "A profile describing a monitoring robot's capabilities, assigned zones, and current operational state.",
  primaryKeyPropertyApiName: "actorProfileId",
  titlePropertyApiName: "actorProfileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorProfileId: str(),
    robotModel: str(),
    assignedZones: str(),
    isOperational: bool(),
    lastHeartbeat: ts(),
    uptimeHours: dbl(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionRunRecord = defineObject({
  apiName: "ProductionRunRecord",
  displayName: "Production Run Record",
  pluralDisplayName: "Production Run Records",
  description: "A record of a complete metal processing production run, linking thermal data, samples, and quality outcomes.",
  primaryKeyPropertyApiName: "productionRunId",
  titlePropertyApiName: "productionRunId",
  implementsInterfaces: interfaceMapping,
  properties: {
    productionRunId: str(),
    runStartTimestamp: ts(),
    runEndTimestamp: ts(),
    outputMassKg: dbl(),
    yieldRatePercent: dbl(),
    runStatus: str(),
    thermalRecordId: str(),
    sampleBatchId: str(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkThermalRecordForRun = defineLink({
  apiName: "thermalRecordForRun",
  one: {
    object: objFurnaceThermalRecord,
    metadata: {
      apiName: "thermalRecords",
      displayName: "thermalRecords",
      pluralDisplayName: "thermalRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRunRecord,
    metadata: {
      apiName: "productionRun",
      displayName: "productionRun",
      pluralDisplayName: "productionRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "thermalRecordId",
});

export const linkSampleBatchForRun = defineLink({
  apiName: "sampleBatchForRun",
  one: {
    object: objMetalSampleBatch,
    metadata: {
      apiName: "sampleBatches",
      displayName: "sampleBatches",
      pluralDisplayName: "sampleBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRunRecord,
    metadata: {
      apiName: "productionRunRef2",
      displayName: "productionRunRef2",
      pluralDisplayName: "productionRunRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sampleBatchId",
});

export const linkGovernedByActor = defineLink({
  apiName: "governedByActor",
  one: {
    object: objGovernorActionGate,
    metadata: {
      apiName: "governanceGates",
      displayName: "governanceGates",
      pluralDisplayName: "governanceGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotActorProfile,
    metadata: {
      apiName: "actorProfile",
      displayName: "actorProfile",
      pluralDisplayName: "actorProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkAuditForRun = defineLink({
  apiName: "auditForRun",
  one: {
    object: objQualityAuditLedger,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRunRecord,
    metadata: {
      apiName: "productionRunRef4",
      displayName: "productionRunRef4",
      pluralDisplayName: "productionRunRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const linkActorMonitorsZone = defineLink({
  apiName: "actorMonitorsZone",
  one: {
    object: objRobotActorProfile,
    metadata: {
      apiName: "actorProfiles",
      displayName: "actorProfiles",
      pluralDisplayName: "actorProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFurnaceThermalRecord,
    metadata: {
      apiName: "thermalRecord",
      displayName: "thermalRecord",
      pluralDisplayName: "thermalRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorProfileId",
});

export const actionApproveGovernorGate = defineCreateObjectAction({
  objectType: objGovernorActionGate,
  apiName: "approve-governor-gate",
  displayName: "Approve Governor Gate",
  description: "Human operator approves a pending governor action gate, allowing the robot to proceed with the proposed action.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    actionClassification: reqStr(),
    requiresHumanSignoff: reqBool(),
    gateTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBlockGovernorGate = defineCreateObjectAction({
  objectType: objGovernorActionGate,
  apiName: "block-governor-gate",
  displayName: "Block Governor Gate",
  description: "Human operator blocks a proposed robot action, preventing execution and logging the decision.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    actionClassification: reqStr(),
    requiresHumanSignoff: reqBool(),
    gateTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQualityDeviation = defineCreateObjectAction({
  objectType: objQualityAuditLedger,
  apiName: "record-quality-deviation",
  displayName: "Record Quality Deviation",
  description: "Creates a new audit ledger entry documenting a detected quality deviation during a production run.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    auditTimestamp: reqTs(),
    deviationDescription: reqStr(),
    correctiveActionTaken: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseProductionRun = defineCreateObjectAction({
  objectType: objProductionRunRecord,
  apiName: "close-production-run",
  displayName: "Close Production Run",
  description: "Marks a production run as completed, finalizing yield calculations and triggering audit review.",
  status: "active",
  parameterConfiguration: {
    productionRunId: reqStr(),
    runStartTimestamp: reqTs(),
    runEndTimestamp: reqTs(),
    outputMassKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSampleForAnalysis = defineCreateObjectAction({
  objectType: objMetalSampleBatch,
  apiName: "flag-sample-for-analysis",
  displayName: "Flag Sample for Analysis",
  description: "Flags a sample batch as pending laboratory analysis for quality verification.",
  status: "active",
  parameterConfiguration: {
    sampleBatchId: reqStr(),
    alloyGrade: reqStr(),
    collectionTimestamp: reqTs(),
    processStage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
