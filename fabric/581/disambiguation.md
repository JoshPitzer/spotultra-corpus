---
plane: Fabric
spotultra_id: "581"
operation_id: Items_CreateSemanticModel
capability: semantic-models/semantic-model/create
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 581 — Items_CreateSemanticModel

## Commonly confused with

### PowerBI 91 — Datasets_PostDataset

Same "create semantic model" capability, but on a different plane: this sibling creates via Power BI's classic REST API (`api.powerbi.com`), which only supports push datasets and places the new dataset in the caller's own My Workspace rather than a named Fabric workspace, and does not accept a TMDL/TMSL definition payload.

Choose PowerBI 91 when: creating a push dataset (rows/tables pushed programmatically) in My Workspace through the classic API.
Choose this operation when: creating a full semantic model with a TMDL/TMSL definition in a specific Fabric workspace through the Fabric REST API.

### PowerBI 161 — Datasets_PostDatasetInGroup

Same capability via the classic Power BI API, still push-dataset-only, but scoped to a specific named workspace (`groupId`) instead of My Workspace.

Choose PowerBI 161 when: creating a push dataset in a specific, named workspace through the classic API.
Choose this operation when: creating a full semantic model with a TMDL/TMSL definition through the Fabric REST API.

### Fabric 580 — Items_ListSemanticModels

Lists the semantic models already in a workspace rather than creating a new one.

Choose Fabric 580 when: the goal is to see which semantic models already exist.
Choose this operation when: the goal is to add a new semantic model to the workspace.

### PowerBI 90 — Datasets_GetDatasets

Lists datasets already in My Workspace via the classic API, rather than creating a semantic model via the Fabric API.

Choose PowerBI 90 when: listing existing datasets in My Workspace through the classic API.
Choose this operation when: creating a new semantic model through the Fabric REST API.

### PowerBI 160 — Datasets_GetDatasetsInGroup

Lists datasets already in a named workspace via the classic API, rather than creating a semantic model via the Fabric API.

Choose PowerBI 160 when: listing existing datasets in a named workspace through the classic API.
Choose this operation when: creating a new semantic model through the Fabric REST API.

### Fabric 583 — Items_GetSemanticModel

Retrieves the properties of an existing semantic model rather than creating a new one.

Choose Fabric 583 when: the semantic model already exists and only its current properties are needed.
Choose this operation when: no matching semantic model exists yet and one needs to be created.

### PowerBI 93 — Datasets_GetDataset

Retrieves an existing dataset from My Workspace via the classic API, rather than creating a semantic model via the Fabric API.

Choose PowerBI 93 when: retrieving an existing dataset from My Workspace through the classic API.
Choose this operation when: creating a new semantic model through the Fabric REST API.

### PowerBI 164 — Datasets_GetDatasetInGroup

Retrieves an existing dataset from a named workspace via the classic API, rather than creating a semantic model via the Fabric API.

Choose PowerBI 164 when: retrieving an existing dataset from a named workspace through the classic API.
Choose this operation when: creating a new semantic model through the Fabric REST API.

### Fabric 584 — Items_UpdateSemanticModel

Updates the display name or description of an existing semantic model rather than creating a new one.

Choose Fabric 584 when: the semantic model already exists and just needs its display name or description changed.
Choose this operation when: no matching semantic model exists yet.

### PowerBI 94 — Datasets_UpdateDataset

Updates storage-mode or scale-out settings of an existing dataset in My Workspace via the classic API, rather than creating a semantic model via the Fabric API.

Choose PowerBI 94 when: adjusting settings on an existing dataset in My Workspace.
Choose this operation when: creating a new semantic model through the Fabric REST API.

### PowerBI 165 — Datasets_UpdateDatasetInGroup

Updates storage-mode or scale-out settings of an existing dataset in a named workspace via the classic API, rather than creating a semantic model via the Fabric API.

Choose PowerBI 165 when: adjusting settings on an existing dataset in a named workspace.
Choose this operation when: creating a new semantic model through the Fabric REST API.

### Fabric 582 — Items_DeleteSemanticModel

Deletes an existing semantic model — the inverse of creating one.

Choose Fabric 582 when: removing a semantic model that already exists.
Choose this operation when: adding a new semantic model.

### PowerBI 92 — Datasets_DeleteDataset

Deletes an existing dataset from My Workspace via the classic API, rather than creating a semantic model via the Fabric API.

Choose PowerBI 92 when: removing an existing dataset from My Workspace.
Choose this operation when: creating a new semantic model through the Fabric REST API.

### PowerBI 163 — Datasets_DeleteDatasetInGroup

Deletes an existing dataset from a named workspace via the classic API, rather than creating a semantic model via the Fabric API.

Choose PowerBI 163 when: removing an existing dataset from a named workspace.
Choose this operation when: creating a new semantic model through the Fabric REST API.

### Fabric 585 — Items_BindSemanticModelConnection

Binds or unbinds a data source reference to a connection on a semantic model that already exists, rather than creating a brand-new one.

Choose Fabric 585 when: the semantic model already exists and its data source reference needs to be bound (or unbound) to a connection.
Choose this operation when: no matching semantic model exists yet and one needs to be created.

### Fabric 586 — Items_GetSemanticModelDefinition

Reads the full internal definition (TMDL/TMSL parts) of a semantic model that already exists, rather than creating a brand-new one.

Choose Fabric 586 when: the semantic model already exists and its current definition needs to be read.
Choose this operation when: no matching semantic model exists yet and one needs to be created with a definition.

### Fabric 587 — Items_UpdateSemanticModelDefinition

Replaces the full internal definition of a semantic model that already exists, rather than creating a brand-new one with an initial definition.

Choose Fabric 587 when: the semantic model already exists and its definition needs to be replaced.
Choose this operation when: no matching semantic model exists yet and one needs to be created.
