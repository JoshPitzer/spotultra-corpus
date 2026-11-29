---
plane: PowerBI
spotultra_id: "90"
operation_id: Datasets_GetDatasets
capability: semantic-models/semantic-model/list
method: GET
path: /v1.0/myorg/datasets
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 90 — Datasets_GetDatasets

## Commonly confused with

### Fabric 580 — Items_ListSemanticModels

Same "list semantic models" capability, but on a different plane and host: this sibling uses Fabric's modern workspace-item REST API (`api.fabric.microsoft.com`) to list semantic models in a specific, named Fabric workspace, rather than the classic Power BI API scoped to My Workspace.

Choose Fabric 580 when: the integration authenticates against the Fabric REST API and needs semantic models from a specific workspace identified by `workspaceId`.
Choose this operation when: the integration authenticates against the classic Power BI REST API and only needs datasets from the caller's own My Workspace.

### PowerBI 160 — Datasets_GetDatasetsInGroup

Same plane and same capability, but scoped to a specific named group/workspace (`groupId` in the path) rather than the caller's own My Workspace.

Choose PowerBI 160 when: the datasets to list live in a shared, named workspace rather than My Workspace.
Choose this operation when: the datasets to list live in the caller's own My Workspace.

### Fabric 581 — Items_CreateSemanticModel

Creates a semantic model in a Fabric workspace via the Fabric REST API, rather than listing datasets via the classic Power BI API.

Choose Fabric 581 when: creating a new semantic model through the Fabric REST API.
Choose this operation when: listing existing datasets in My Workspace through the classic API.

### PowerBI 91 — Datasets_PostDataset

Creates a new push dataset in My Workspace via the same classic API, rather than listing what already exists.

Choose PowerBI 91 when: creating a new push dataset in My Workspace.
Choose this operation when: listing the datasets already in My Workspace.

### PowerBI 161 — Datasets_PostDatasetInGroup

Creates a new push dataset in a named workspace, rather than listing My Workspace datasets.

Choose PowerBI 161 when: creating a new push dataset in a specific, named workspace.
Choose this operation when: listing the datasets already in My Workspace.

### Fabric 583 — Items_GetSemanticModel

Retrieves one specific semantic model from a Fabric workspace via the Fabric REST API, rather than listing My Workspace datasets via the classic API.

Choose Fabric 583 when: retrieving a single semantic model's properties through the Fabric REST API.
Choose this operation when: listing all datasets in My Workspace through the classic API.

### PowerBI 93 — Datasets_GetDataset

Retrieves one specific dataset from My Workspace by ID, rather than listing all of them.

Choose PowerBI 93 when: the dataset's ID is already known and only that dataset is needed.
Choose this operation when: the full set of datasets in My Workspace isn't known yet, or all of them are needed.

### PowerBI 164 — Datasets_GetDatasetInGroup

Retrieves one specific dataset from a named workspace, rather than listing My Workspace datasets.

Choose PowerBI 164 when: retrieving a single dataset from a specific, named workspace.
Choose this operation when: listing all datasets in My Workspace.

### Fabric 584 — Items_UpdateSemanticModel

Updates an existing semantic model's display name or description in a Fabric workspace via the Fabric REST API, rather than listing My Workspace datasets via the classic API.

Choose Fabric 584 when: renaming or re-describing a semantic model through the Fabric REST API.
Choose this operation when: listing the datasets in My Workspace through the classic API.

### PowerBI 94 — Datasets_UpdateDataset

Updates storage-mode or query scale-out settings for a specific dataset already in My Workspace, rather than listing all of them.

Choose PowerBI 94 when: an owned dataset's storage mode or scale-out settings need to change.
Choose this operation when: the goal is simply to see which datasets exist in My Workspace.

### PowerBI 165 — Datasets_UpdateDatasetInGroup

Updates storage-mode or query scale-out settings for a dataset in a named workspace, rather than listing My Workspace datasets.

Choose PowerBI 165 when: updating a dataset that lives in a specific, named workspace.
Choose this operation when: listing the datasets in My Workspace.

### Fabric 582 — Items_DeleteSemanticModel

Deletes a semantic model from a Fabric workspace via the Fabric REST API, rather than listing My Workspace datasets via the classic API.

Choose Fabric 582 when: removing a semantic model through the Fabric REST API.
Choose this operation when: listing the datasets in My Workspace through the classic API.

### PowerBI 92 — Datasets_DeleteDataset

Deletes a specific dataset from My Workspace, rather than listing all of them.

Choose PowerBI 92 when: removing a dataset that's already known by ID from My Workspace.
Choose this operation when: the goal is to see which datasets currently exist in My Workspace.

### PowerBI 163 — Datasets_DeleteDatasetInGroup

Deletes a specific dataset from a named workspace, rather than listing My Workspace datasets.

Choose PowerBI 163 when: removing a dataset from a specific, named workspace.
Choose this operation when: listing the datasets in My Workspace.

### Fabric 585 — Items_BindSemanticModelConnection

Binds or unbinds one specific, already-identified semantic model's data source connection via the Fabric REST API — a Fabric-only workspace-item operation with no classic-API equivalent — rather than listing datasets in My Workspace.

Choose Fabric 585 when: the integration authenticates against the Fabric REST API and a specific semantic model's data source reference needs to be bound or unbound.
Choose this operation when: the integration authenticates against the classic Power BI REST API and needs to see which datasets exist in My Workspace.

### Fabric 586 — Items_GetSemanticModelDefinition

Reads one specific semantic model's full internal TMDL/TMSL definition via the Fabric REST API — a Fabric-only operation with no classic-API equivalent — rather than listing datasets and their basic properties in My Workspace.

Choose Fabric 586 when: the integration authenticates against the Fabric REST API and needs one semantic model's full internal definition.
Choose this operation when: the integration authenticates against the classic Power BI REST API and needs to see the datasets that exist in My Workspace.

### Fabric 587 — Items_UpdateSemanticModelDefinition

Replaces one specific semantic model's full internal definition via the Fabric REST API — a Fabric-only operation with no classic-API equivalent — rather than listing datasets in My Workspace.

Choose Fabric 587 when: the integration authenticates against the Fabric REST API and a semantic model's definition needs to be replaced.
Choose this operation when: the integration authenticates against the classic Power BI REST API and needs to see which datasets exist in My Workspace.

### PowerBI 162 — Datasets_GetDatasetToDataflowsLinksInGroup

Reads dataflow lineage links for the datasets in a specific, named workspace (group-scoped), rather than listing dataset properties in My Workspace.

Choose PowerBI 162 when: the goal is to see which upstream dataflows the datasets in a named workspace depend on.
Choose this operation when: the goal is to see dataset properties in My Workspace.
