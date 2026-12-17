import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objMachinistCrew = defineObject({
  apiName: "MachinistCrew",
  displayName: "Machine Shop Crew",
  pluralDisplayName: "Machine Shop Crews",
  description: "A registered crew of metal-working machine tool operators and setters assigned to a workshop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    memberCount: int(),
    activeStatus: bool(),
    lastRosterUpdate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMachineToolTask = defineObject({
  apiName: "MachineToolTask",
  displayName: "Machine Tool Task",
  pluralDisplayName: "Machine Tool Tasks",
  description: "A discrete machining task assigned to a machine tool, including setup, operation, and quality verification steps.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    estimatedDurationMinutes: int(),
    priorityLevel: int(),
    completionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkshopSchedule = defineObject({
  apiName: "WorkshopSchedule",
  displayName: "Workshop Schedule",
  pluralDisplayName: "Workshop Schedules",
  description: "A time-ordered schedule of machine tool tasks across a production floor, governed by the MachinistGovernor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleDate: ts(),
    totalPlannedHours: dbl(),
    governorApproved: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement or material supply order linked to machine tool tasks for raw materials, tooling, or consumables.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderReference: str(),
    quantityOrdered: int(),
    unitCost: dbl(),
    deliveryTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable audit-ledger entry recording a MachinistGovernor approve, hold, or escalate decision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    invariantTrigger: str(),
    decisionTimestamp: ts(),
    humanApprovalRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objToolingRecord = defineObject({
  apiName: "ToolingRecord",
  displayName: "Tooling Record",
  pluralDisplayName: "Tooling Records",
  description: "A physical cutting tool or workpiece holder tracked through its lifecycle in the machine shop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    toolIdentifier: str(),
    remainingLifePercent: dbl(),
    calibrationDue: ts(),
    retiredStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedTasks = defineLink({
  apiName: "crewAssignedTasks",
  one: {
    object: objMachinistCrew,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMachineToolTask,
    metadata: {
      apiName: "assignedCrews",
      displayName: "assignedCrews",
      pluralDisplayName: "assignedCrews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScheduleContainsTask = defineLink({
  apiName: "scheduleContainsTask",
  one: {
    object: objWorkshopSchedule,
    metadata: {
      apiName: "scheduledTasks",
      displayName: "scheduledTasks",
      pluralDisplayName: "scheduledTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMachineToolTask,
    metadata: {
      apiName: "parentSchedule",
      displayName: "parentSchedule",
      pluralDisplayName: "parentSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskRequiresSupply = defineLink({
  apiName: "taskRequiresSupply",
  one: {
    object: objMachineToolTask,
    metadata: {
      apiName: "requiredSupplyOrders",
      displayName: "requiredSupplyOrders",
      pluralDisplayName: "requiredSupplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "fulfilledTask",
      displayName: "fulfilledTask",
      pluralDisplayName: "fulfilledTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecidedOnSchedule = defineLink({
  apiName: "governorDecidedOnSchedule",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedSchedules",
      displayName: "governedSchedules",
      pluralDisplayName: "governedSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopSchedule,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToolUsedInTask = defineLink({
  apiName: "toolUsedInTask",
  one: {
    object: objToolingRecord,
    metadata: {
      apiName: "usedInTasks",
      displayName: "usedInTasks",
      pluralDisplayName: "usedInTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMachineToolTask,
    metadata: {
      apiName: "toolingRecord",
      displayName: "toolingRecord",
      pluralDisplayName: "toolingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveWorkshopSchedule = defineCreateObjectAction({
  objectType: objWorkshopSchedule,
  apiName: "approve-workshop-schedule",
  displayName: "Approve Workshop Schedule",
  description: "Records a MachinistGovernor approval for a workshop schedule, setting governorApproved to true and writing a GovernorDecision audit entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleDate: reqTs(),
    totalPlannedHours: reqDbl(),
    governorApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldScheduleForReview = defineCreateObjectAction({
  objectType: objWorkshopSchedule,
  apiName: "hold-schedule-for-review",
  displayName: "Hold Schedule for Review",
  description: "Places a workshop schedule on hold when a hard physics invariant is violated, requiring human-in-the-loop escalation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleDate: reqTs(),
    totalPlannedHours: reqDbl(),
    governorApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignTaskToCrew = defineCreateObjectAction({
  objectType: objMachineToolTask,
  apiName: "assign-task-to-crew",
  displayName: "Assign Task to Crew",
  description: "Links a machine tool task to a machinist crew and updates the task's priority and assignment state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedDurationMinutes: reqInt(),
    priorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSupplyDelivery = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "log-supply-delivery",
  displayName: "Log Supply Delivery",
  description: "Records the actual delivery timestamp for a supply order and marks it as fulfilled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderReference: reqStr(),
    quantityOrdered: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetireToolingRecord = defineCreateObjectAction({
  objectType: objToolingRecord,
  apiName: "retire-tooling-record",
  displayName: "Retire Tooling Record",
  description: "Marks a tooling record as retired when it reaches end-of-life or fails calibration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    toolIdentifier: reqStr(),
    remainingLifePercent: reqDbl(),
    calibrationDue: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
