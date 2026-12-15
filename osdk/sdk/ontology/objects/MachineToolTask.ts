import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MachinistCrew } from './MachinistCrew.js';
import type { WorkshopSchedule } from './WorkshopSchedule.js';
import type { SupplyOrder } from './SupplyOrder.js';
import type { ToolingRecord } from './ToolingRecord.js';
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

export namespace MachineToolTask {
  export type PropertyKeys =
    | 'completionTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedDurationMinutes'
    | 'executionMode'
    | 'governanceStatus'
    | 'priorityLevel'
    | 'taskDescription'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedCrews: $SingleLinkAccessor<MachinistCrew>;
    readonly parentSchedule: $SingleLinkAccessor<WorkshopSchedule>;
    readonly requiredSupplyOrders: SupplyOrder.ObjectSet;
    readonly toolingRecord: $SingleLinkAccessor<ToolingRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletionTimestamp'
     */
    readonly completionTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EstimatedDurationMinutes'
     */
    readonly estimatedDurationMinutes: $PropType['integer'] | undefined;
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
     *   display name: 'PriorityLevel'
     */
    readonly priorityLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskDescription'
     */
    readonly taskDescription: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MachineToolTask, MachineToolTask.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MachineToolTask.Props = keyof MachineToolTask.Props,
  > = $Osdk.Instance<MachineToolTask, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MachineToolTask.Props = keyof MachineToolTask.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MachineToolTask extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MachineToolTask';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MachineToolTask.ObjectSet;
    props: MachineToolTask.Props;
    linksType: MachineToolTask.Links;
    strictProps: MachineToolTask.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MachineToolTask';
    description: 'A discrete machining task assigned to a machine tool, including setup, operation, and quality verification steps.';
    displayName: 'Machine Tool Task';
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
      assignedCrews: $ObjectMetadata.Link<MachinistCrew, false>;
      parentSchedule: $ObjectMetadata.Link<WorkshopSchedule, false>;
      requiredSupplyOrders: $ObjectMetadata.Link<SupplyOrder, true>;
      toolingRecord: $ObjectMetadata.Link<ToolingRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletionTimestamp'
       */
      completionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedDurationMinutes'
       */
      estimatedDurationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'PriorityLevel'
       */
      priorityLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskDescription'
       */
      taskDescription: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MachineToolTask';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MachineToolTask = {
  type: 'object',
  apiName: 'MachineToolTask',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MachineToolTask',
  },
} satisfies MachineToolTask & { internalDoNotUseMetadata: { rid: string } } as MachineToolTask;
