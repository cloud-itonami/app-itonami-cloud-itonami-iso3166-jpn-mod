import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerClearanceApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantRole: {
      displayName: 'ApplicantRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    applicationId: {
      displayName: 'ApplicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    clearanceLevel: {
      displayName: 'ClearanceLevel';
      multiplicity: false;
      nullable: false;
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
    isProvisionallyCleared: {
      displayName: 'IsProvisionallyCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reviewDeadline: {
      displayName: 'ReviewDeadline';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Registers a new security-clearance application under the Act on Protection of Specially Designated Secrets.
   */
  export interface Params {
    readonly applicantRole: ActionParam.PrimitiveType<'string'>;

    readonly applicationId: ActionParam.PrimitiveType<'string'>;

    readonly clearanceLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProvisionallyCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reviewDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new security-clearance application under the Act on Protection of Specially Designated Secrets.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerClearanceApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerClearanceApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new security-clearance application under the Act on Protection of Specially Designated Secrets.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicantRole
 * @param {ActionParam.PrimitiveType<"string">} applicationId
 * @param {ActionParam.PrimitiveType<"string">} clearanceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProvisionallyCleared]
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewDeadline]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerClearanceApplication extends ActionDefinition<registerClearanceApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerClearanceApplication';
    description: 'Registers a new security-clearance application under the Act on Protection of Specially Designated Secrets.';
    displayName: 'Register Clearance Application';
    modifiedEntities: {
      SecurityClearanceApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: registerClearanceApplication.ParamsDefinition;
    rid: 'ri.action.register-clearance-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-clearance-application';

    signatures: registerClearanceApplication.Signatures;
  };
  apiName: 'registerClearanceApplication';
  type: 'action';
  unsanitizedApiName: 'register-clearance-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerClearanceApplication: registerClearanceApplication = {
  apiName: 'registerClearanceApplication',
  type: 'action',
  unsanitizedApiName: 'register-clearance-application',
  osdkMetadata: $osdkMetadata,
};
