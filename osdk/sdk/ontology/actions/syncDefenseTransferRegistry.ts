import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncDefenseTransferRegistry {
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
    isReadOnly: {
      displayName: 'IsReadOnly';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registryId: {
      displayName: 'RegistryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalActiveCases: {
      displayName: 'TotalActiveCases';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Synchronizes the registry with the latest case statuses from the governor.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReadOnly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSyncedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly registryId: ActionParam.PrimitiveType<'string'>;

    readonly totalActiveCases: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synchronizes the registry with the latest case statuses from the governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncDefenseTransferRegistry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncDefenseTransferRegistry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Synchronizes the registry with the latest case statuses from the governor.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isReadOnly]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastSyncedAt
 * @param {ActionParam.PrimitiveType<"string">} registryId
 * @param {ActionParam.PrimitiveType<"integer">} totalActiveCases
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncDefenseTransferRegistry extends ActionDefinition<syncDefenseTransferRegistry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncDefenseTransferRegistry';
    description: 'Synchronizes the registry with the latest case statuses from the governor.';
    displayName: 'Sync Defense-Transfer Registry';
    modifiedEntities: {
      DefenseTransferRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: syncDefenseTransferRegistry.ParamsDefinition;
    rid: 'ri.action.sync-defense-transfer-registry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-defense-transfer-registry';

    signatures: syncDefenseTransferRegistry.Signatures;
  };
  apiName: 'syncDefenseTransferRegistry';
  type: 'action';
  unsanitizedApiName: 'sync-defense-transfer-registry';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncDefenseTransferRegistry: syncDefenseTransferRegistry = {
  apiName: 'syncDefenseTransferRegistry',
  type: 'action',
  unsanitizedApiName: 'sync-defense-transfer-registry',
  osdkMetadata: $osdkMetadata,
};
