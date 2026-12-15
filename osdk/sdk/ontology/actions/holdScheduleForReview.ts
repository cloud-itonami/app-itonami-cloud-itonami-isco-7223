import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace holdScheduleForReview {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduleDate: {
      displayName: 'ScheduleDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalPlannedHours: {
      displayName: 'TotalPlannedHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Places a workshop schedule on hold when a hard physics invariant is violated, requiring human-in-the-loop escalation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduleDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalPlannedHours: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Places a workshop schedule on hold when a hard physics invariant is violated, requiring human-in-the-loop escalation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: holdScheduleForReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<holdScheduleForReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Places a workshop schedule on hold when a hard physics invariant is violated, requiring human-in-the-loop escalation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} governorApproved
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduleDate
 * @param {ActionParam.PrimitiveType<"double">} totalPlannedHours
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface holdScheduleForReview extends ActionDefinition<holdScheduleForReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'holdScheduleForReview';
    description: 'Places a workshop schedule on hold when a hard physics invariant is violated, requiring human-in-the-loop escalation.';
    displayName: 'Hold Schedule for Review';
    modifiedEntities: {
      WorkshopSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: holdScheduleForReview.ParamsDefinition;
    rid: 'ri.action.hold-schedule-for-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'hold-schedule-for-review';

    signatures: holdScheduleForReview.Signatures;
  };
  apiName: 'holdScheduleForReview';
  type: 'action';
  unsanitizedApiName: 'hold-schedule-for-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const holdScheduleForReview: holdScheduleForReview = {
  apiName: 'holdScheduleForReview',
  type: 'action',
  unsanitizedApiName: 'hold-schedule-for-review',
  osdkMetadata: $osdkMetadata,
};
