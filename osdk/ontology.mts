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
  description: "Common governed interface for cloud-itonami/app-itonami-isic under ADR-2608130100 and ADR-0093.",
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

export const objIndustryClassificationNode = defineObject({
  apiName: "IndustryClassificationNode",
  displayName: "ISIC Classification Node",
  pluralDisplayName: "ISIC Classification Nodes",
  description: "A single node in the UN ISIC Rev.4 four-level hierarchy (section, division, group, or class).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    hierarchyLevel: str(),
    labelEn: str(),
    labelJa: str(),
    isActive: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHermesProfile = defineObject({
  apiName: "HermesProfile",
  displayName: "Hermes Profile",
  pluralDisplayName: "Hermes Profiles",
  description: "A Hermes actor profile (isic-A through isic-R) responsible for evidence collection and scheduled jobs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileId: str(),
    soulDirective: str(),
    configPath: str(),
    cronJobsPath: str(),
    isActive: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceScript = defineObject({
  apiName: "EvidenceScript",
  displayName: "Evidence Script",
  pluralDisplayName: "Evidence Scripts",
  description: "A Hy or ClojureScript script within a Hermes profile that produces evidence artifacts for ISIC coverage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scriptName: str(),
    language: str(),
    scriptPath: str(),
    isExecutable: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinatorCell = defineObject({
  apiName: "CoordinatorCell",
  displayName: "Coordinator Cell",
  pluralDisplayName: "Coordinator Cells",
  description: "The central ISIC coordinator cell that routes incoming requests to appropriate modes (lookup, summarize, coverage, etc.).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellPath: str(),
    activeMode: str(),
    supportedModes: str(),
    isTaxonomyLoaded: bool(),
    lastModeTransition: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxonomyIngestRun = defineObject({
  apiName: "TaxonomyIngestRun",
  displayName: "Taxonomy Ingest Run",
  pluralDisplayName: "Taxonomy Ingest Runs",
  description: "A single execution of the ISIC taxonomy ingest pipeline, tracking status and coverage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    status: str(),
    nodesIngested: int(),
    coverageRatio: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMutationRecord = defineObject({
  apiName: "MutationRecord",
  displayName: "Mutation Record",
  pluralDisplayName: "Mutation Records",
  description: "A recorded mutation event from tools/mutations.edn used for audit and replay.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mutationType: str(),
    targetCode: str(),
    appliedBy: str(),
    appliedAt: ts(),
    isReversible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProfileEvidenceScript = defineLink({
  apiName: "profileEvidenceScript",
  one: {
    object: objHermesProfile,
    metadata: {
      apiName: "ownedScripts",
      displayName: "ownedScripts",
      pluralDisplayName: "ownedScripts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceScript,
    metadata: {
      apiName: "owningProfile",
      displayName: "owningProfile",
      pluralDisplayName: "owningProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoordinatorTaxonomyRun = defineLink({
  apiName: "coordinatorTaxonomyRun",
  one: {
    object: objCoordinatorCell,
    metadata: {
      apiName: "ingestRuns",
      displayName: "ingestRuns",
      pluralDisplayName: "ingestRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxonomyIngestRun,
    metadata: {
      apiName: "coordinatingCell",
      displayName: "coordinatingCell",
      pluralDisplayName: "coordinatingCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaxonomyNodeMutation = defineLink({
  apiName: "taxonomyNodeMutation",
  one: {
    object: objIndustryClassificationNode,
    metadata: {
      apiName: "mutationHistory",
      displayName: "mutationHistory",
      pluralDisplayName: "mutationHistory",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMutationRecord,
    metadata: {
      apiName: "mutatedNode",
      displayName: "mutatedNode",
      pluralDisplayName: "mutatedNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProfileCoordinatorAssignment = defineLink({
  apiName: "profileCoordinatorAssignment",
  one: {
    object: objHermesProfile,
    metadata: {
      apiName: "assignedProfiles",
      displayName: "assignedProfiles",
      pluralDisplayName: "assignedProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoordinatorCell,
    metadata: {
      apiName: "coordinatorCell",
      displayName: "coordinatorCell",
      pluralDisplayName: "coordinatorCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestTaxonomyRun = defineCreateObjectAction({
  objectType: objTaxonomyIngestRun,
  apiName: "ingest-taxonomy-run",
  displayName: "Ingest Taxonomy Run",
  description: "Initiates a new taxonomy ingest run against the ISIC Rev.4 hierarchy data source.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    status: reqStr(),
    nodesIngested: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateHermesProfile = defineCreateObjectAction({
  objectType: objHermesProfile,
  apiName: "activate-hermes-profile",
  displayName: "Activate Hermes Profile",
  description: "Marks a Hermes profile as active, enabling its cron jobs and evidence scripts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileId: reqStr(),
    soulDirective: reqStr(),
    configPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionCoordinatorMode = defineCreateObjectAction({
  objectType: objCoordinatorCell,
  apiName: "transition-coordinator-mode",
  displayName: "Transition Coordinator Mode",
  description: "Changes the active routing mode of the coordinator cell (e.g. from noop to lookup).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellPath: reqStr(),
    activeMode: reqStr(),
    supportedModes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterClassificationNode = defineCreateObjectAction({
  objectType: objIndustryClassificationNode,
  apiName: "register-classification-node",
  displayName: "Register Classification Node",
  description: "Adds a new ISIC classification node to the taxonomy hierarchy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isicCode: reqStr(),
    hierarchyLevel: reqStr(),
    labelEn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMutationEvent = defineCreateObjectAction({
  objectType: objMutationRecord,
  apiName: "record-mutation-event",
  displayName: "Record Mutation Event",
  description: "Logs a mutation against a classification node for audit and replay purposes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mutationType: reqStr(),
    targetCode: reqStr(),
    appliedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
