import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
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
    ingestedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHermesProfile = defineObject({
  apiName: "HermesProfile",
  displayName: "Hermes Profile",
  pluralDisplayName: "Hermes Profiles",
  description: "A Hermes actor profile (A through R) that runs scheduled evidence-collection jobs for ISIC taxonomy coverage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileId: str(),
    soulDirective: str(),
    configPath: str(),
    cronJobsPath: str(),
    lastRunAt: ts(),
    isEnabled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceArtifact = defineObject({
  apiName: "EvidenceArtifact",
  displayName: "Evidence Artifact",
  pluralDisplayName: "Evidence Artifacts",
  description: "An evidence artifact produced by a Hermes profile's evidence script (isicX_evidence.cljk / .hy) for a given ISIC code.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCodeTarget: str(),
    scriptLanguage: str(),
    scriptPath: str(),
    producedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinatorMode = defineObject({
  apiName: "CoordinatorMode",
  displayName: "Coordinator Mode",
  pluralDisplayName: "Coordinator Modes",
  description: "A routing mode of the ISIC coordinator cell (lookup, summarize, coverage, parent, children, materialize, ratio, noop).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modeName: str(),
    modeIndex: int(),
    isRouted: bool(),
    lastInvokedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxonomyIngestRun = defineObject({
  apiName: "TaxonomyIngestRun",
  displayName: "Taxonomy Ingest Run",
  pluralDisplayName: "Taxonomy Ingest Runs",
  description: "A single execution of the ISIC taxonomy ingest pipeline, tracking coverage and sentinel resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runStartedAt: ts(),
    runCompletedAt: ts(),
    nodesIngested: int(),
    sentinelCount: int(),
    isComplete: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProfileProducesEvidence = defineLink({
  apiName: "profileProducesEvidence",
  one: {
    object: objHermesProfile,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "producingProfile",
      displayName: "producingProfile",
      pluralDisplayName: "producingProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceCoversNode = defineLink({
  apiName: "evidenceCoversNode",
  one: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "coveredNodes",
      displayName: "coveredNodes",
      pluralDisplayName: "coveredNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryClassificationNode,
    metadata: {
      apiName: "coveringEvidence",
      displayName: "coveringEvidence",
      pluralDisplayName: "coveringEvidence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIngestRunIngestedNodes = defineLink({
  apiName: "ingestRunIngestedNodes",
  one: {
    object: objTaxonomyIngestRun,
    metadata: {
      apiName: "ingestedNodes",
      displayName: "ingestedNodes",
      pluralDisplayName: "ingestedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryClassificationNode,
    metadata: {
      apiName: "ingestingRuns",
      displayName: "ingestingRuns",
      pluralDisplayName: "ingestingRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoordinatorModeInvokesProfile = defineLink({
  apiName: "coordinatorModeInvokesProfile",
  one: {
    object: objCoordinatorMode,
    metadata: {
      apiName: "invokedProfiles",
      displayName: "invokedProfiles",
      pluralDisplayName: "invokedProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHermesProfile,
    metadata: {
      apiName: "invokingMode",
      displayName: "invokingMode",
      pluralDisplayName: "invokingMode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "isicIndustryCoordinatorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "isicIndustryCoordinatorGovernedRecords",
      displayName: "isicIndustryCoordinatorGovernedRecords",
      pluralDisplayName: "isicIndustryCoordinatorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryClassificationNode,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "isicIndustryCoordinatorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "isicIndustryCoordinatorDomainItems",
      displayName: "isicIndustryCoordinatorDomainItems",
      pluralDisplayName: "isicIndustryCoordinatorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryClassificationNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestIsicNode = defineCreateObjectAction({
  objectType: objIndustryClassificationNode,
  apiName: "ingest-isic-node",
  displayName: "Ingest ISIC Node",
  description: "Creates or updates a classification node in the ISIC Rev.4 hierarchy from an upstream taxonomy source.",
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

export const actionValidateEvidenceArtifact = defineCreateObjectAction({
  objectType: objEvidenceArtifact,
  apiName: "validate-evidence-artifact",
  displayName: "Validate Evidence Artifact",
  description: "Runs the validation digest check on an evidence artifact and sets isVerified accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isicCodeTarget: reqStr(),
    scriptLanguage: reqStr(),
    scriptPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnableHermesProfile = defineCreateObjectAction({
  objectType: objHermesProfile,
  apiName: "enable-hermes-profile",
  displayName: "Enable Hermes Profile",
  description: "Sets a Hermes profile to enabled state, activating its cron schedule.",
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

export const actionRouteCoordinatorMode = defineCreateObjectAction({
  objectType: objCoordinatorMode,
  apiName: "route-coordinator-mode",
  displayName: "Route Coordinator Mode",
  description: "Marks a coordinator mode as routed (isRouted=true) so the coordinator cell dispatches to it instead of noop.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modeName: reqStr(),
    modeIndex: reqInt(),
    isRouted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteTaxonomyIngestRun = defineCreateObjectAction({
  objectType: objTaxonomyIngestRun,
  apiName: "complete-taxonomy-ingest-run",
  displayName: "Complete Taxonomy Ingest Run",
  description: "Finalizes an ingest run by setting runCompletedAt and isComplete=true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runStartedAt: reqTs(),
    runCompletedAt: reqTs(),
    nodesIngested: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
