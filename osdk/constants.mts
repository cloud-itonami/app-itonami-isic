export const REPO_FULL_NAME = "cloud-itonami/app-itonami-isic" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-isic-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isicindustrycoordinator" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIsic" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC Industry Coordinator" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the UN ISIC Rev.4 industry classification mirror, modelling the four-level taxonomy hierarchy, Hermes evidence-collection profiles, and coordinator routing state." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isic-industry-coordinator-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryClassificationNode": "entityId",
  "HermesProfile": "entityId",
  "EvidenceScript": "entityId",
  "CoordinatorCell": "entityId",
  "TaxonomyIngestRun": "entityId",
  "MutationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-taxonomy-run": {
    "objectType": "TaxonomyIngestRun",
    "primaryKey": "entityId"
  },
  "activate-hermes-profile": {
    "objectType": "HermesProfile",
    "primaryKey": "entityId"
  },
  "transition-coordinator-mode": {
    "objectType": "CoordinatorCell",
    "primaryKey": "entityId"
  },
  "register-classification-node": {
    "objectType": "IndustryClassificationNode",
    "primaryKey": "entityId"
  },
  "record-mutation-event": {
    "objectType": "MutationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
