---
plane: Fabric
spotultra_id: "582"
operation_id: Items_DeleteSemanticModel
capability: semantic-models/semantic-model/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 582 — Items_DeleteSemanticModel

## Commonly confused with

### PowerBI 92 — Datasets_DeleteDataset

Same "delete" capability, but on a different plane: this sibling deletes via Power BI's classic REST API (`api.powerbi.com`), scoped to the caller's own My Workspace, with no soft-delete/hard-delete distinction documented, rather than this operation's Fabric workspace-item API call which supports soft vs. hard delete.

Choose PowerBI 92 when: the dataset to remove lives in My Workspace and the integration uses the classic Power BI API.
Choose this operation when: the semantic model to remove lives in a specific Fabric workspace and the integration uses the Fabric REST API, especially when soft-vs-hard delete matters.

### PowerBI 163 — Datasets_DeleteDatasetInGroup

Same capability via the classic Power BI API, scoped to a named workspace (`groupId`) rather than My Workspace — still a different plane than this operation's Fabric call.

Choose PowerBI 163 when: the integration is built against the classic Power BI REST API's group-scoped delete endpoint.
Choose this operation when: the integration is built against the Fabric REST API.

### Fabric 580 — Items_ListSemanticModels

Lists the semantic models in a workspace rather than removing one.

Choose Fabric 580 when: the goal is to see which semantic models exist.
Choose this operation when: a specific, already-identified semantic model needs to be removed.

### PowerBI 90 — Datasets_GetDatasets

Lists datasets in My Workspace via the classic API, rather than deleting a semantic model via the Fabric API.

Choose PowerBI 90 when: listing datasets in My Workspace.
Choose this operation when: deleting a semantic model from a Fabric workspace.

### PowerBI 160 — Datasets_GetDatasetsInGroup

Lists datasets in a named workspace via the classic API, rather than deleting a semantic model via the Fabric API.

Choose PowerBI 160 when: listing datasets in a named workspace.
Choose this operation when: deleting a semantic model from a Fabric workspace.

### Fabric 581 — Items_CreateSemanticModel

Creates a new semantic model — the inverse of removing one.

Choose Fabric 581 when: a new semantic model needs to be added to the workspace.
Choose this operation when: an existing semantic model needs to be removed.

### PowerBI 91 — Datasets_PostDataset

Creates a new push dataset in My Workspace via the classic API, rather than deleting a semantic model via the Fabric API.

Choose PowerBI 91 when: creating a new push dataset in My Workspace.
Choose this operation when: removing an existing semantic model from a Fabric workspace.

### PowerBI 161 — Datasets_PostDatasetInGroup

Creates a new push dataset in a named workspace via the classic API, rather than deleting a semantic model via the Fabric API.

Choose PowerBI 161 when: creating a new push dataset in a named workspace.
Choose this operation when: removing an existing semantic model from a Fabric workspace.

### Fabric 583 — Items_GetSemanticModel

Reads a semantic model's properties without removing it.

Choose Fabric 583 when: only reading the semantic model's current properties, with no removal intended.
Choose this operation when: the semantic model needs to be removed from the workspace.

### PowerBI 93 — Datasets_GetDataset

Reads a dataset's properties from My Workspace via the classic API without removing anything, rather than deleting a semantic model via the Fabric API.

Choose PowerBI 93 when: only reading a dataset's current properties in My Workspace.
Choose this operation when: deleting a semantic model from a Fabric workspace.

### PowerBI 164 — Datasets_GetDatasetInGroup

Reads a dataset's properties from a named workspace via the classic API without removing anything, rather than deleting a semantic model via the Fabric API.

Choose PowerBI 164 when: only reading a dataset's current properties in a named workspace.
Choose this operation when: deleting a semantic model from a Fabric workspace.

### Fabric 584 — Items_UpdateSemanticModel

Modifies the semantic model's display name or description in place rather than removing it.

Choose Fabric 584 when: the semantic model should keep existing, just with an updated name or description.
Choose this operation when: the semantic model should be removed entirely.

### PowerBI 94 — Datasets_UpdateDataset

Modifies a dataset's storage-mode or scale-out settings in place in My Workspace via the classic API, rather than deleting a semantic model via the Fabric API.

Choose PowerBI 94 when: a dataset in My Workspace should keep existing with adjusted settings.
Choose this operation when: a semantic model should be removed entirely from a Fabric workspace.

### PowerBI 165 — Datasets_UpdateDatasetInGroup

Modifies a dataset's storage-mode or scale-out settings in place in a named workspace via the classic API, rather than deleting a semantic model via the Fabric API.

Choose PowerBI 165 when: a dataset in a named workspace should keep existing with adjusted settings.
Choose this operation when: a semantic model should be removed entirely from a Fabric workspace.

### Fabric 585 — Items_BindSemanticModelConnection

Binds or unbinds the semantic model's data source reference to a connection, leaving the model itself in place, rather than removing it entirely.

Choose Fabric 585 when: the semantic model should keep existing, with its data source connection bound or unbound.
Choose this operation when: the semantic model needs to be removed altogether.

### Fabric 586 — Items_GetSemanticModelDefinition

Reads the semantic model's full internal definition without removing anything, rather than deleting the model.

Choose Fabric 586 when: the semantic model should keep existing and its current definition needs to be read.
Choose this operation when: the semantic model needs to be removed altogether.

### Fabric 587 — Items_UpdateSemanticModelDefinition

Replaces the semantic model's full internal definition, leaving the model itself in place, rather than removing it entirely.

Choose Fabric 587 when: the semantic model should keep existing, with a new definition applied.
Choose this operation when: the semantic model needs to be removed altogether.
