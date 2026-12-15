export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8121" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-812-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.metalprocessingplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8121" as const;
export const ONTOLOGY_DISPLAY_NAME = "Metal Processing Plant Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8121: independent metal processing plant operators who use monitoring robots under a governor-gated actor to maintain temperature sensing, sampling, and quality records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/metal-processing-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FurnaceThermalRecord": "thermalRecordId",
  "MetalSampleBatch": "sampleBatchId",
  "GovernorActionGate": "gateId",
  "QualityAuditLedger": "ledgerEntryId",
  "RobotActorProfile": "actorProfileId",
  "ProductionRunRecord": "productionRunId"
} as const;
export const ACTION_BINDINGS = {
  "approve-governor-gate": {
    "objectType": "GovernorActionGate",
    "primaryKey": "gateId"
  },
  "block-governor-gate": {
    "objectType": "GovernorActionGate",
    "primaryKey": "gateId"
  },
  "record-quality-deviation": {
    "objectType": "QualityAuditLedger",
    "primaryKey": "ledgerEntryId"
  },
  "close-production-run": {
    "objectType": "ProductionRunRecord",
    "primaryKey": "productionRunId"
  },
  "flag-sample-for-analysis": {
    "objectType": "MetalSampleBatch",
    "primaryKey": "sampleBatchId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
