import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ThreePrinciplesAssessment } from './ThreePrinciplesAssessment.js';
import type { CompliancePhase } from './CompliancePhase.js';
import type { DefenseTransferRegistry } from './DefenseTransferRegistry.js';
import type { SecurityClearanceApplication } from './SecurityClearanceApplication.js';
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

export namespace DefenseTransferCase {
  export type PropertyKeys =
    | 'caseId'
    | 'contractValueYen'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'equipmentCategory'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPubliclyDisclosed'
    | 'submissionTimestamp'
    | 'transferDestination'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assessments: ThreePrinciplesAssessment.ObjectSet;
    readonly parentRegistry: $SingleLinkAccessor<DefenseTransferRegistry>;
    readonly phases: CompliancePhase.ObjectSet;
    readonly triggeringApplication: $SingleLinkAccessor<SecurityClearanceApplication>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CaseId'
     */
    readonly caseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContractValueYen'
     */
    readonly contractValueYen: $PropType['double'] | undefined;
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
     *   display name: 'EquipmentCategory'
     */
    readonly equipmentCategory: $PropType['string'] | undefined;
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
     *   display name: 'IsPubliclyDisclosed'
     */
    readonly isPubliclyDisclosed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionTimestamp'
     */
    readonly submissionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransferDestination'
     */
    readonly transferDestination: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DefenseTransferCase, DefenseTransferCase.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DefenseTransferCase.Props = keyof DefenseTransferCase.Props,
  > = $Osdk.Instance<DefenseTransferCase, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DefenseTransferCase.Props = keyof DefenseTransferCase.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DefenseTransferCase extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DefenseTransferCase';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DefenseTransferCase.ObjectSet;
    props: DefenseTransferCase.Props;
    linksType: DefenseTransferCase.Links;
    strictProps: DefenseTransferCase.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DefenseTransferCase';
    description: 'A single defense-equipment or technology transfer case governed by the Three Principles on Transfer of Defense Equipment and Technology.';
    displayName: 'Defense-Transfer Case';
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
      assessments: $ObjectMetadata.Link<ThreePrinciplesAssessment, true>;
      parentRegistry: $ObjectMetadata.Link<DefenseTransferRegistry, false>;
      phases: $ObjectMetadata.Link<CompliancePhase, true>;
      triggeringApplication: $ObjectMetadata.Link<SecurityClearanceApplication, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CaseId'
       */
      caseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractValueYen'
       */
      contractValueYen: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'EquipmentCategory'
       */
      equipmentCategory: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsPubliclyDisclosed'
       */
      isPubliclyDisclosed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionTimestamp'
       */
      submissionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransferDestination'
       */
      transferDestination: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DefenseTransferCase';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DefenseTransferCase = {
  type: 'object',
  apiName: 'DefenseTransferCase',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DefenseTransferCase',
  },
} satisfies DefenseTransferCase & { internalDoNotUseMetadata: { rid: string } } as DefenseTransferCase;
