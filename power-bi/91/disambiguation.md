---
plane: PowerBI
spotultra_id: "91"
operation_id: Datasets_PostDataset
capability: semantic-models/semantic-model/create
method: POST
path: /v1.0/myorg/datasets
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 91 — Datasets_PostDataset

## Commonly confused with

### Fabric 581 — Items_CreateSemanticModel

Same "create semantic model" capability, but on a different plane: this sibling creates via Fabric's modern workspace-item REST API (`api.fabric.microsoft.com`), which requires a full TMDL/TMSL definition and places the item in a named Fabric workspace, rather than this operation's push-dataset-only, My-Workspace-scoped classic API call.

Choose Fabric 581 when: creating a full semantic model from a TMDL/TMSL definition in a specific Fabric workspace.
Choose this operation when: creating a push dataset (schema defined directly in the request, rows pushed later) in My Workspace via the classic API.

### PowerBI 161 — Datasets_PostDatasetInGroup

Same plane and same push-dataset capability, but scoped to a specific named workspace (`groupId`) rather than My Workspace.

Choose PowerBI 161 when: the push dataset should be created in a shared, named workspace instead of My Workspace.
Choose this operation when: the push dataset should be created in the caller's own My Workspace.

### Fabric 580 — Items_ListSemanticModels

Lists semantic models already in a Fabric workspace, rather than creating a push dataset in My Workspace.

Choose Fabric 580 when: listing existing semantic models through the Fabric REST API.
Choose this operation when: creating a new push dataset in My Workspace through the classic API.

### PowerBI 90 — Datasets_GetDatasets

Lists datasets already in My Workspace, rather than creating a new one.

Choose PowerBI 90 when: the goal is to see the datasets that already exist in My Workspace.
Choose this operation when: the goal is to add a new push dataset to My Workspace.

### PowerBI 160 — Datasets_GetDatasetsInGroup

Lists datasets already in a named workspace, rather than creating a push dataset in My Workspace.

Choose PowerBI 160 when: listing datasets that already exist in a named workspace.
Choose this operation when: creating a new push dataset in My Workspace.

### Fabric 583 — Items_GetSemanticModel

Retrieves an existing semantic model's properties from a Fabric workspace, rather than creating a push dataset in My Workspace.

Choose Fabric 583 when: the semantic model already exists and only its properties are needed.
Choose this operation when: no matching push dataset exists yet in My Workspace.

### PowerBI 93 — Datasets_GetDataset

Retrieves an existing dataset from My Workspace by ID, rather than creating a new one.

Choose PowerBI 93 when: the dataset already exists in My Workspace and only its properties are needed.
Choose this operation when: no matching dataset exists yet and one needs to be created.

### PowerBI 164 — Datasets_GetDatasetInGroup

Retrieves an existing dataset from a named workspace, rather than creating a push dataset in My Workspace.

Choose PowerBI 164 when: retrieving an existing dataset from a named workspace.
Choose this operation when: creating a new push dataset in My Workspace.

### Fabric 584 — Items_UpdateSemanticModel

Updates an existing semantic model's display name or description in a Fabric workspace, rather than creating a push dataset in My Workspace.

Choose Fabric 584 when: the semantic model already exists and needs its name or description changed.
Choose this operation when: no matching push dataset exists yet in My Workspace.

### PowerBI 94 — Datasets_UpdateDataset

Updates storage-mode or scale-out settings of an existing dataset already in My Workspace, rather than creating a new one.

Choose PowerBI 94 when: an existing dataset in My Workspace needs its settings changed.
Choose this operation when: the dataset doesn't exist yet and needs to be created.

### PowerBI 165 — Datasets_UpdateDatasetInGroup

Updates storage-mode or scale-out settings of an existing dataset in a named workspace, rather than creating a push dataset in My Workspace.

Choose PowerBI 165 when: an existing dataset in a named workspace needs its settings changed.
Choose this operation when: creating a new push dataset in My Workspace.

### Fabric 582 — Items_DeleteSemanticModel

Deletes an existing semantic model from a Fabric workspace, rather than creating a push dataset in My Workspace.

Choose Fabric 582 when: removing an existing semantic model.
Choose this operation when: adding a new push dataset to My Workspace.

### PowerBI 92 — Datasets_DeleteDataset

Deletes an existing dataset from My Workspace — the inverse of creating one.

Choose PowerBI 92 when: removing a dataset that already exists in My Workspace.
Choose this operation when: adding a new push dataset to My Workspace.

### PowerBI 163 — Datasets_DeleteDatasetInGroup

Deletes an existing dataset from a named workspace, rather than creating a push dataset in My Workspace.

Choose PowerBI 163 when: removing an existing dataset from a named workspace.
Choose this operation when: creating a new push dataset in My Workspace.

### Fabric 585 — Items_BindSemanticModelConnection

Binds or unbinds an existing semantic model's data source connection via the Fabric REST API — a Fabric-only operation with no classic-API equivalent — rather than creating a new push dataset in My Workspace.

Choose Fabric 585 when: the semantic model already exists in a Fabric workspace and its data source reference needs to be bound or unbound.
Choose this operation when: no matching push dataset exists yet in My Workspace.

### Fabric 586 — Items_GetSemanticModelDefinition

Reads an existing semantic model's full internal definition via the Fabric REST API — a Fabric-only operation with no classic-API equivalent — rather than creating a new push dataset in My Workspace.

Choose Fabric 586 when: the semantic model already exists in a Fabric workspace and its current definition needs to be read.
Choose this operation when: no matching push dataset exists yet in My Workspace.

### Fabric 587 — Items_UpdateSemanticModelDefinition

Replaces an existing semantic model's full internal definition via the Fabric REST API — a Fabric-only operation with no classic-API equivalent — rather than creating a new push dataset in My Workspace.

Choose Fabric 587 when: the semantic model already exists in a Fabric workspace and its definition needs to be replaced.
Choose this operation when: no matching push dataset exists yet in My Workspace.

### PowerBI 162 — Datasets_GetDatasetToDataflowsLinksInGroup

Reads dataflow lineage links for the datasets already in a named workspace, rather than creating a new push dataset in My Workspace.

Choose PowerBI 162 when: the goal is to see which upstream dataflows a named workspace's datasets depend on.
Choose this operation when: the goal is to add a new push dataset to My Workspace.
