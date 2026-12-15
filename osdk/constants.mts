export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-mod" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jpnmoddefensetransfercompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166JpnMod" as const;
export const ONTOLOGY_DISPLAY_NAME = "MOD Defense-Transfer & Security-Clearance Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Japan's Three Principles on Transfer of Defense Equipment and Technology and security-clearance prerequisites under the Act on Protection of Specially Designated Secrets." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/jpn-mod-defense-transfer-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DefenseTransferCase": "entityId",
  "SecurityClearanceApplication": "entityId",
  "ThreePrinciplesAssessment": "entityId",
  "CompliancePhase": "entityId",
  "AuditLedgerEntry": "entityId",
  "DefenseTransferRegistry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-defense-transfer-case": {
    "objectType": "DefenseTransferCase",
    "primaryKey": "entityId"
  },
  "evaluate-three-principles": {
    "objectType": "ThreePrinciplesAssessment",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "register-clearance-application": {
    "objectType": "SecurityClearanceApplication",
    "primaryKey": "entityId"
  },
  "sync-defense-transfer-registry": {
    "objectType": "DefenseTransferRegistry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
