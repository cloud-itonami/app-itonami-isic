<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-isic — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-isic-v1`
- **Display Name**: ISIC Industry Coordinator
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `isicIndustryCoordinatorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `isicIndustryCoordinatorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 25 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `IndustryClassificationNode` (PK: `entityId`) — A single node in the UN ISIC Rev.4 four-level hierarchy (section, division, group, or class).
- `HermesProfile` (PK: `entityId`) — A Hermes actor profile (A through R) that runs scheduled evidence-collection jobs for ISIC taxonomy coverage.
- `EvidenceArtifact` (PK: `entityId`) — An evidence artifact produced by a Hermes profile's evidence script (isicX_evidence.cljk / .hy) for a given ISIC code.
- `CoordinatorMode` (PK: `entityId`) — A routing mode of the ISIC coordinator cell (lookup, summarize, coverage, parent, children, materialize, ratio, noop).
- `TaxonomyIngestRun` (PK: `entityId`) — A single execution of the ISIC taxonomy ingest pipeline, tracking coverage and sentinel resolution.
