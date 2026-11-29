---
plane: PowerBI
spotultra_id: "161"
operation_id: Datasets_PostDatasetInGroup
capability: semantic-models/semantic-model/create
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 161 — Datasets_PostDatasetInGroup

## Commonly confused with

### Fabric 581 — Items_CreateSemanticModel

Same "create semantic model" capability, but on a different plane: this sibling creates via Fabric's modern workspace-item REST API (`api.fabric.microsoft.com`), which requires a full TMDL/TMSL definition, rather than this operation's push-dataset-only classic API call.

Choose Fabric 581 when: creating a full semantic model from a TMDL/TMSL definition in a Fabric workspace.
Choose this operation when: creating a push dataset (schema defined directly in the request) in a specific, named workspace via the classic API.

### PowerBI 91 — Datasets_PostDataset

Same plane and same push-dataset capability, but scoped to the caller's own My Workspace (no `groupId`) rather than a named workspace.

Choose PowerBI 91 when: the push dataset should be created in the caller's own My Workspace.
Choose this operation when: the push dataset should be created in a specific, named workspace.

### Fabric 580 — Items_ListSemanticModels

Lists semantic models already in a Fabric workspace, rather than creating a push dataset in a named workspace.

Choose Fabric 580 when: listing existing semantic models through the Fabric REST API.
Choose this operation when: creating a new push dataset in a named workspace through the classic API.

### PowerBI 90 — Datasets_GetDatasets

Lists datasets already in My Workspace, rather than creating one in a named workspace.

Choose PowerBI 90 when: listing datasets already in My Workspace.
Choose this operation when: creating a new push dataset in a specific, named workspace.

### PowerBI 160 — Datasets_GetDatasetsInGroup

Lists datasets already in the named workspace, rather than creating a new one there.

Choose PowerBI 160 when: the goal is to see the datasets that already exist in the workspace.
Choose this operation when: the goal is to add a new push dataset to the workspace.

### Fabric 583 — Items_GetSemanticModel

Retrieves an existing semantic model's properties from a Fabric workspace, rather than creating a push dataset in a named workspace.

Choose Fabric 583 when: the semantic model already exists and only its properties are needed.
Choose this operation when: no matching push dataset exists yet in the workspace.

### PowerBI 93 — Datasets_GetDataset

Retrieves an existing dataset from My Workspace, rather than creating one in a named workspace.

Choose PowerBI 93 when: retrieving an existing dataset from My Workspace.
Choose this operation when: creating a new push dataset in a specific, named workspace.

### PowerBI 164 — Datasets_GetDatasetInGroup

Retrieves an existing dataset from the named workspace by ID, rather than creating a new one.

Choose PowerBI 164 when: the dataset already exists in the workspace and only its properties are needed.
Choose this operation when: no matching dataset exists yet and one needs to be created.

### Fabric 584 — Items_UpdateSemanticModel

Updates an existing semantic model's display name or description in a Fabric workspace, rather than creating a push dataset in a named workspace.

Choose Fabric 584 when: the semantic model already exists and needs its name or description changed.
Choose this operation when: no matching push dataset exists yet.

### PowerBI 94 — Datasets_UpdateDataset

Updates storage-mode or scale-out settings of an existing dataset in My Workspace, rather than creating one in a named workspace.

Choose PowerBI 94 when: an existing dataset in My Workspace needs its settings changed.
Choose this operation when: creating a new push dataset in a specific, named workspace.

### PowerBI 165 — Datasets_UpdateDatasetInGroup

Updates storage-mode or scale-out settings of an existing dataset already in the named workspace, rather than creating a new one.

Choose PowerBI 165 when: an existing dataset in the workspace needs its settings changed.
Choose this operation when: the dataset doesn't exist yet and needs to be created.

### Fabric 582 — Items_DeleteSemanticModel

Deletes an existing semantic model from a Fabric workspace, rather than creating a push dataset in a named workspace.

Choose Fabric 582 when: removing an existing semantic model.
Choose this operation when: adding a new push dataset to the workspace.

### PowerBI 92 — Datasets_DeleteDataset

Deletes an existing dataset from My Workspace, rather than creating one in a named workspace.

Choose PowerBI 92 when: removing an existing dataset from My Workspace.
Choose this operation when: creating a new push dataset in a specific, named workspace.

### PowerBI 163 — Datasets_DeleteDatasetInGroup

Deletes an existing dataset from the named workspace — the inverse of creating one.

Choose PowerBI 163 when: removing a dataset that already exists in the workspace.
Choose this operation when: adding a new push dataset to the workspace.

### PowerBI 162 — Datasets_GetDatasetToDataflowsLinksInGroup

Also group-scoped on the same classic plane, but this sibling reads dataflow lineage links for the datasets already in the workspace, rather than creating a new dataset.

Choose PowerBI 162 when: the goal is to see which upstream dataflows the workspace's datasets depend on.
Choose this operation when: the goal is to add a brand-new push dataset to the workspace.

### Fabric 585 — Items_BindSemanticModelConnection

Binds or unbinds an existing semantic model's data source connection via the Fabric REST API — a Fabric-only operation with no classic-API equivalent — rather than creating a new push dataset in the named workspace.

Choose Fabric 585 when: the semantic model already exists in a Fabric workspace and its data source reference needs to be bound or unbound.
Choose this operation when: no matching push dataset exists yet in the named workspace.

### Fabric 586 — Items_GetSemanticModelDefinition

Reads an existing semantic model's full internal definition via the Fabric REST API — a Fabric-only operation with no classic-API equivalent — rather than creating a new push dataset in the named workspace.

Choose Fabric 586 when: the semantic model already exists in a Fabric workspace and its current definition needs to be read.
Choose this operation when: no matching push dataset exists yet in the named workspace.

### Fabric 587 — Items_UpdateSemanticModelDefinition

Replaces an existing semantic model's full internal definition via the Fabric REST API — a Fabric-only operation with no classic-API equivalent — rather than creating a new push dataset in the named workspace.

Choose Fabric 587 when: the semantic model already exists in a Fabric workspace and its definition needs to be replaced.
Choose this operation when: no matching push dataset exists yet in the named workspace.
