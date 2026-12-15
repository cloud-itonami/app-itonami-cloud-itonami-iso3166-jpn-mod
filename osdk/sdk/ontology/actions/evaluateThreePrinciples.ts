import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateThreePrinciples {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: true;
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
    overallDetermination: {
      displayName: 'OverallDetermination';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    principleOneResult: {
      displayName: 'PrincipleOneResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    principleThreeResult: {
      displayName: 'PrincipleThreeResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    principleTwoResult: {
      displayName: 'PrincipleTwoResult';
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
   * Runs the Three Principles assessment against a defense-transfer case and records the determination.
   */
  export interface Params {
    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly assessmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly overallDetermination?: ActionParam.PrimitiveType<'string'> | null;

    readonly principleOneResult: ActionParam.PrimitiveType<'string'>;

    readonly principleThreeResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly principleTwoResult: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the Three Principles assessment against a defense-transfer case and records the determination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateThreePrinciples.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateThreePrinciples.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the Three Principles assessment against a defense-transfer case and records the determination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [overallDetermination]
 * @param {ActionParam.PrimitiveType<"string">} principleOneResult
 * @param {ActionParam.PrimitiveType<"string">} [principleThreeResult]
 * @param {ActionParam.PrimitiveType<"string">} principleTwoResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateThreePrinciples extends ActionDefinition<evaluateThreePrinciples.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateThreePrinciples';
    description: 'Runs the Three Principles assessment against a defense-transfer case and records the determination.';
    displayName: 'Evaluate Three Principles';
    modifiedEntities: {
      ThreePrinciplesAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateThreePrinciples.ParamsDefinition;
    rid: 'ri.action.evaluate-three-principles';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-three-principles';

    signatures: evaluateThreePrinciples.Signatures;
  };
  apiName: 'evaluateThreePrinciples';
  type: 'action';
  unsanitizedApiName: 'evaluate-three-principles';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateThreePrinciples: evaluateThreePrinciples = {
  apiName: 'evaluateThreePrinciples',
  type: 'action',
  unsanitizedApiName: 'evaluate-three-principles',
  osdkMetadata: $osdkMetadata,
};
