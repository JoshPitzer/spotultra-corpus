---
plane: PowerBI
spotultra_id: "160"
operation_id: Datasets_GetDatasetsInGroup
capability: semantic-models/semantic-model/list
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 160 — Datasets_GetDatasetsInGroup

## Commonly confused with

### Fabric 580 — Items_ListSemanticModels

Same "list semantic models" capability, but on a different plane and host: this sibling uses Fabric's modern workspace-item REST API (`api.fabric.microsoft.com`) rather than the classic Power BI API this operation uses.

Choose Fabric 580 when: the integration authenticates against the Fabric REST API and needs semantic models from a workspace identified by `workspaceId`.
Choose this operation when: the integration authenticates against the classic Power BI REST API and needs datasets from a named workspace identified by `groupId`.

### PowerBI 90 — Datasets_GetDatasets

Same plane and same capability, but scoped to the caller's own My Workspace (no `groupId` in the path) rather than a specific named workspace.

Choose PowerBI 90 when: the datasets to list live in the caller's own My Workspace.
Choose this operation when: the datasets to list live in a specific, named workspace.

### Fabric 581 — Items_CreateSemanticModel

Creates a semantic model in a Fabric workspace via the Fabric REST API, rather than listing datasets via the classic Power BI API.

Choose Fabric 581 when: creating a new semantic model through the Fabric REST API.
Choose this operation when: listing the datasets already in a named workspace through the classic API.

### PowerBI 91 — Datasets_PostDataset

Creates a new push dataset in My Workspace via the classic API, rather than listing datasets in a named workspace.

Choose PowerBI 91 when: creating a new push dataset in My Workspace.
Choose this operation when: listing the datasets already in a named workspace.

### PowerBI 161 — Datasets_PostDatasetInGroup

Creates a new push dataset in a named workspace, rather than listing what already exists there.

Choose PowerBI 161 when: creating a new push dataset in a specific, named workspace.
Choose this operation when: listing the datasets already in that workspace.

### Fabric 583 — Items_GetSemanticModel

Retrieves one specific semantic model from a Fabric workspace via the Fabric REST API, rather than listing datasets in a group via the classic API.

Choose Fabric 583 when: retrieving a single semantic model's properties through the Fabric REST API.
Choose this operation when: listing all datasets in a named workspace through the classic API.

### PowerBI 93 — Datasets_GetDataset

Retrieves one specific dataset from My Workspace, rather than listing datasets in a named workspace.

Choose PowerBI 93 when: retrieving a single dataset from My Workspace.
Choose this operation when: listing all datasets in a specific, named workspace.

### PowerBI 164 — Datasets_GetDatasetInGroup

Retrieves one specific dataset from a named workspace by ID, rather than listing all datasets in that workspace.

Choose PowerBI 164 when: the dataset's ID is already known and only that dataset is needed.
Choose this operation when: the full set of datasets in the workspace isn't known yet, or all of them are needed.

### Fabric 584 — Items_UpdateSemanticModel

Updates an existing semantic model's display name or description in a Fabric workspace via the Fabric REST API, rather than listing datasets via the classic API.

Choose Fabric 584 when: renaming or re-describing a semantic model through the Fabric REST API.
Choose this operation when: listing the datasets in a named workspace through the classic API.

### PowerBI 94 — Datasets_UpdateDataset

Updates storage-mode or query scale-out settings for a dataset in My Workspace, rather than listing datasets in a named workspace.

Choose PowerBI 94 when: an owned dataset's storage mode or scale-out settings need to change in My Workspace.
Choose this operation when: the goal is to see which datasets exist in a specific, named workspace.

### PowerBI 165 — Datasets_UpdateDatasetInGroup

Updates storage-mode or query scale-out settings for a specific dataset already in the named workspace, rather than listing all of them.

Choose PowerBI 165 when: a dataset's storage mode or scale-out settings need to change.
Choose this operation when: the goal is to see which datasets exist in the workspace.

### Fabric 582 — Items_DeleteSemanticModel

Deletes a semantic model from a Fabric workspace via the Fabric REST API, rather than listing datasets via the classic API.

Choose Fabric 582 when: removing a semantic model through the Fabric REST API.
Choose this operation when: listing the datasets in a named workspace through the classic API.

### PowerBI 92 — Datasets_DeleteDataset

Deletes a specific dataset from My Workspace, rather than listing datasets in a named workspace.

Choose PowerBI 92 when: removing a dataset from My Workspace.
Choose this operation when: listing the datasets in a specific, named workspace.

### PowerBI 163 — Datasets_DeleteDatasetInGroup

Deletes a specific dataset from the named workspace, rather than listing all datasets in it.

Choose PowerBI 163 when: removing a dataset that's already known by ID from the workspace.
Choose this operation when: the goal is to see which datasets currently exist in the workspace.

### PowerBI 162 — Datasets_GetDatasetToDataflowsLinksInGroup

Also group-scoped and on the same classic plane, but this sibling returns dataflow lineage links (`dataflowObjectId`/`datasetObjectId`/`workspaceObjectId` triples) for the datasets in the workspace, not the datasets' own properties.

Choose PowerBI 162 when: the goal is to see which upstream dataflows the datasets in a workspace depend on.
Choose this operation when: the goal is to see the datasets themselves and their properties.

### Fabric 585 — Items_BindSemanticModelConnection

Binds or unbinds one specific, already-identified semantic model's data source connection via the Fabric REST API — a Fabric-only workspace-item operation with no classic-API equivalent — rather than listing datasets in the named workspace.

Choose Fabric 585 when: the integration authenticates against the Fabric REST API and a specific semantic model's data source reference needs to be bound or unbound.
Choose this operation when: the integration authenticates against the classic Power BI REST API and needs to see which datasets exist in the named workspace.

### Fabric 586 — Items_GetSemanticModelDefinition

Reads one specific semantic model's full internal TMDL/TMSL definition via the Fabric REST API — a Fabric-only operation with no classic-API equivalent — rather than listing datasets and their basic properties in the named workspace.

Choose Fabric 586 when: the integration authenticates against the Fabric REST API and needs one semantic model's full internal definition.
Choose this operation when: the integration authenticates against the classic Power BI REST API and needs to see the datasets that exist in the named workspace.

### Fabric 587 — Items_UpdateSemanticModelDefinition

Replaces one specific semantic model's full internal definition via the Fabric REST API — a Fabric-only operation with no classic-API equivalent — rather than listing datasets in the named workspace.

Choose Fabric 587 when: the integration authenticates against the Fabric REST API and a semantic model's definition needs to be replaced.
Choose this operation when: the integration authenticates against the classic Power BI REST API and needs to see which datasets exist in the named workspace.
