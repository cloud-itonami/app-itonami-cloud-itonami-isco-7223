import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace retireToolingRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calibrationDue: {
      displayName: 'CalibrationDue';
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
    remainingLifePercent: {
      displayName: 'RemainingLifePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    retiredStatus: {
      displayName: 'RetiredStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    toolIdentifier: {
      displayName: 'ToolIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Marks a tooling record as retired when it reaches end-of-life or fails calibration.
   */
  export interface Params {
    readonly calibrationDue: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly remainingLifePercent: ActionParam.PrimitiveType<'double'>;

    readonly retiredStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly toolIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a tooling record as retired when it reaches end-of-life or fails calibration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: retireToolingRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<retireToolingRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a tooling record as retired when it reaches end-of-life or fails calibration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} calibrationDue
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} remainingLifePercent
 * @param {ActionParam.PrimitiveType<"boolean">} [retiredStatus]
 * @param {ActionParam.PrimitiveType<"string">} toolIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface retireToolingRecord extends ActionDefinition<retireToolingRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'retireToolingRecord';
    description: 'Marks a tooling record as retired when it reaches end-of-life or fails calibration.';
    displayName: 'Retire Tooling Record';
    modifiedEntities: {
      ToolingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: retireToolingRecord.ParamsDefinition;
    rid: 'ri.action.retire-tooling-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'retire-tooling-record';

    signatures: retireToolingRecord.Signatures;
  };
  apiName: 'retireToolingRecord';
  type: 'action';
  unsanitizedApiName: 'retire-tooling-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const retireToolingRecord: retireToolingRecord = {
  apiName: 'retireToolingRecord',
  type: 'action',
  unsanitizedApiName: 'retire-tooling-record',
  osdkMetadata: $osdkMetadata,
};
