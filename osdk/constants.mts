export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7223" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-722-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.machinistisco7223" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7223" as const;
export const ONTOLOGY_DISPLAY_NAME = "Metal Working Machine Tool Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for metal-working machine shop scheduling, crew management, and supply coordination under ISCO-08 occupation 7223." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/machinist-isco-7223-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MachinistCrew": "entityId",
  "MachineToolTask": "entityId",
  "WorkshopSchedule": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "ToolingRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-workshop-schedule": {
    "objectType": "WorkshopSchedule",
    "primaryKey": "entityId"
  },
  "hold-schedule-for-review": {
    "objectType": "WorkshopSchedule",
    "primaryKey": "entityId"
  },
  "assign-task-to-crew": {
    "objectType": "MachineToolTask",
    "primaryKey": "entityId"
  },
  "log-supply-delivery": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "retire-tooling-record": {
    "objectType": "ToolingRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
