---
plane: PowerBI
spotultra_id: "163"
operation_id: Datasets_DeleteDatasetInGroup
capability: semantic-models/semantic-model/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 163 — Datasets_DeleteDatasetInGroup

## Commonly confused with

### Fabric 582 — Items_DeleteSemanticModel

Same "delete" capability, but on a different plane: this sibling deletes via Fabric's modern workspace-item REST API (`api.fabric.microsoft.com`), which supports a `hardDelete` option for permanent, unrecoverable removal versus a default soft delete, rather than this operation's classic Power BI API call, which documents no such soft/hard distinction.

Choose Fabric 582 when: the item to remove is a semantic model in a Fabric workspace, especially when a soft-delete recovery window or a guaranteed permanent hard delete matters.
Choose this operation when: the item to remove is a dataset in a named Power BI workspace via the classic API.

### PowerBI 92 — Datasets_DeleteDataset

Same plane and same capability, but scoped to the caller's own My Workspace (no `groupId`) rather than a specific named workspace.

Choose PowerBI 92 when: the dataset to remove lives in the caller's own My Workspace.
Choose this operation when: the dataset to remove lives in a specific, named workspace.

### Fabric 580 — Items_ListSemanticModels

Lists semantic models in a Fabric workspace, rather than deleting a dataset in a named workspace.

Choose Fabric 580 when: listing semantic models through the Fabric REST API.
Choose this operation when: deleting a dataset from a named workspace.

### PowerBI 90 — Datasets_GetDatasets

Lists datasets in My Workspace, rather than removing a dataset from a named workspace.

Choose PowerBI 90 when: listing datasets in My Workspace.
Choose this operation when: deleting a dataset from a named workspace.

### PowerBI 160 — Datasets_GetDatasetsInGroup

Lists datasets in the named workspace, rather than removing one.

Choose PowerBI 160 when: the goal is to see which datasets exist in the workspace.
Choose this operation when: a specific, already-identified dataset needs to be removed.

### Fabric 581 — Items_CreateSemanticModel

Creates a new semantic model in a Fabric workspace, rather than removing a dataset from a named workspace.

Choose Fabric 581 when: a new semantic model needs to be added to a Fabric workspace.
Choose this operation when: an existing dataset in the named workspace needs to be removed.

### PowerBI 91 — Datasets_PostDataset

Creates a new push dataset in My Workspace, rather than removing a dataset from a named workspace.

Choose PowerBI 91 when: creating a new push dataset in My Workspace.
Choose this operation when: removing an existing dataset from a named workspace.

### PowerBI 161 — Datasets_PostDatasetInGroup

Creates a new push dataset in the named workspace — the inverse of removing one.

Choose PowerBI 161 when: a new push dataset needs to be added to the workspace.
Choose this operation when: an existing dataset needs to be removed from the workspace.

### Fabric 583 — Items_GetSemanticModel

Reads a semantic model's properties from a Fabric workspace without removing it, rather than deleting a dataset via the classic API.

Choose Fabric 583 when: only reading a semantic model's current properties.
Choose this operation when: a dataset in the named workspace needs to actually be removed.

### PowerBI 93 — Datasets_GetDataset

Reads a dataset's properties from My Workspace without removing it, rather than deleting a dataset in a named workspace.

Choose PowerBI 93 when: only reading a dataset's current properties in My Workspace.
Choose this operation when: deleting a dataset from a named workspace.

### PowerBI 164 — Datasets_GetDatasetInGroup

Reads the dataset's current properties without removing it.

Choose PowerBI 164 when: only reading the dataset's current properties, with no removal intended.
Choose this operation when: the dataset needs to actually be removed.

### Fabric 584 — Items_UpdateSemanticModel

Modifies a semantic model's display name or description in place in a Fabric workspace, rather than deleting a dataset via the classic API.

Choose Fabric 584 when: the semantic model should keep existing, just with an updated name or description.
Choose this operation when: a dataset in the named workspace should be removed entirely.

### PowerBI 94 — Datasets_UpdateDataset

Modifies a dataset's storage-mode or scale-out settings in place in My Workspace, rather than deleting a dataset in a named workspace.

Choose PowerBI 94 when: a dataset in My Workspace should keep existing with adjusted settings.
Choose this operation when: a dataset in the named workspace should be removed entirely.

### PowerBI 165 — Datasets_UpdateDatasetInGroup

Modifies the dataset's storage-mode or scale-out settings in place, rather than removing it.

Choose PowerBI 165 when: the dataset should keep existing, just with adjusted settings.
Choose this operation when: the dataset should be removed entirely.

### PowerBI 162 — Datasets_GetDatasetToDataflowsLinksInGroup

Also group-scoped on the same classic plane, but this sibling reads dataflow lineage links for the workspace's datasets rather than removing any dataset.

Choose PowerBI 162 when: the goal is to see which upstream dataflows the workspace's datasets depend on.
Choose this operation when: the goal is to remove a specific dataset from the workspace.

### Fabric 585 — Items_BindSemanticModelConnection

Binds or unbinds a semantic model's data source connection via the Fabric REST API — a Fabric-only operation with no classic-API equivalent — rather than deleting a dataset from the named workspace.

Choose Fabric 585 when: a semantic model's data source reference needs to be bound or unbound through the Fabric REST API.
Choose this operation when: a dataset in the named workspace needs to actually be removed.

### Fabric 586 — Items_GetSemanticModelDefinition

Reads a semantic model's full internal definition via the Fabric REST API — a Fabric-only operation with no classic-API equivalent — rather than deleting a dataset from the named workspace.

Choose Fabric 586 when: only reading a semantic model's current definition through the Fabric REST API.
Choose this operation when: a dataset in the named workspace needs to actually be removed.

### Fabric 587 — Items_UpdateSemanticModelDefinition

Replaces a semantic model's full internal definition via the Fabric REST API — a Fabric-only operation with no classic-API equivalent — rather than deleting a dataset from the named workspace.

Choose Fabric 587 when: a semantic model's definition needs to be replaced through the Fabric REST API.
Choose this operation when: a dataset in the named workspace needs to actually be removed.
