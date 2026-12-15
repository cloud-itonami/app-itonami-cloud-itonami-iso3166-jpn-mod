import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-mod under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDefenseTransferCase = defineObject({
  apiName: "DefenseTransferCase",
  displayName: "Defense-Transfer Case",
  pluralDisplayName: "Defense-Transfer Cases",
  description: "A single defense-equipment or technology transfer case governed by the Three Principles on Transfer of Defense Equipment and Technology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseId: str(),
    equipmentCategory: str(),
    transferDestination: str(),
    contractValueYen: dbl(),
    submissionTimestamp: ts(),
    isPubliclyDisclosed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSecurityClearanceApplication = defineObject({
  apiName: "SecurityClearanceApplication",
  displayName: "Security-Clearance Application",
  pluralDisplayName: "Security-Clearance Applications",
  description: "An application for security clearance under the Act on Protection of Specially Designated Secrets for personnel handling classified defense information.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicationId: str(),
    clearanceLevel: str(),
    applicantRole: str(),
    reviewDeadline: ts(),
    isProvisionallyCleared: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThreePrinciplesAssessment = defineObject({
  apiName: "ThreePrinciplesAssessment",
  displayName: "Three-Principles Assessment",
  pluralDisplayName: "Three-Principles Assessments",
  description: "An assessment record evaluating whether a proposed defense-transfer case satisfies the Three Principles on Transfer of Defense Equipment and Technology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    principleOneResult: str(),
    principleTwoResult: str(),
    principleThreeResult: str(),
    overallDetermination: str(),
    assessmentTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A discrete phase in the compliance workflow lifecycle, tracked via the StateGraph actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isTerminal: bool(),
    enteredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing a state transition or decision within the compliance workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    actorId: str(),
    actionType: str(),
    recordedAt: ts(),
    isTamperEvident: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDefenseTransferRegistry = defineObject({
  apiName: "DefenseTransferRegistry",
  displayName: "Defense-Transfer Registry",
  pluralDisplayName: "Defense-Transfer Registrys",
  description: "A registry of all active defense-transfer cases and their current compliance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryId: str(),
    totalActiveCases: int(),
    lastSyncedAt: ts(),
    isReadOnly: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseHasAssessment = defineLink({
  apiName: "caseHasAssessment",
  one: {
    object: objDefenseTransferCase,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreePrinciplesAssessment,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseHasPhase = defineLink({
  apiName: "caseHasPhase",
  one: {
    object: objDefenseTransferCase,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseHasLedgerEntry = defineLink({
  apiName: "phaseHasLedgerEntry",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "parentPhase",
      displayName: "parentPhase",
      pluralDisplayName: "parentPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryContainsCase = defineLink({
  apiName: "registryContainsCase",
  one: {
    object: objDefenseTransferRegistry,
    metadata: {
      apiName: "registeredCases",
      displayName: "registeredCases",
      pluralDisplayName: "registeredCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDefenseTransferCase,
    metadata: {
      apiName: "parentRegistry",
      displayName: "parentRegistry",
      pluralDisplayName: "parentRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClearanceApplicationTriggersCase = defineLink({
  apiName: "clearanceApplicationTriggersCase",
  one: {
    object: objSecurityClearanceApplication,
    metadata: {
      apiName: "relatedCases",
      displayName: "relatedCases",
      pluralDisplayName: "relatedCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDefenseTransferCase,
    metadata: {
      apiName: "triggeringApplication",
      displayName: "triggeringApplication",
      pluralDisplayName: "triggeringApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitDefenseTransferCase = defineCreateObjectAction({
  objectType: objDefenseTransferCase,
  apiName: "submit-defense-transfer-case",
  displayName: "Submit Defense-Transfer Case",
  description: "Creates a new defense-transfer case and initiates the compliance workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseId: reqStr(),
    equipmentCategory: reqStr(),
    transferDestination: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateThreePrinciples = defineCreateObjectAction({
  objectType: objThreePrinciplesAssessment,
  apiName: "evaluate-three-principles",
  displayName: "Evaluate Three Principles",
  description: "Runs the Three Principles assessment against a defense-transfer case and records the determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentId: reqStr(),
    principleOneResult: reqStr(),
    principleTwoResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transitions a case to the next compliance phase in the StateGraph pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit entry to the ledger for a compliance phase transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryId: reqStr(),
    actorId: reqStr(),
    actionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterClearanceApplication = defineCreateObjectAction({
  objectType: objSecurityClearanceApplication,
  apiName: "register-clearance-application",
  displayName: "Register Clearance Application",
  description: "Registers a new security-clearance application under the Act on Protection of Specially Designated Secrets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicationId: reqStr(),
    clearanceLevel: reqStr(),
    applicantRole: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncDefenseTransferRegistry = defineCreateObjectAction({
  objectType: objDefenseTransferRegistry,
  apiName: "sync-defense-transfer-registry",
  displayName: "Sync Defense-Transfer Registry",
  description: "Synchronizes the registry with the latest case statuses from the governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryId: reqStr(),
    totalActiveCases: reqInt(),
    lastSyncedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
