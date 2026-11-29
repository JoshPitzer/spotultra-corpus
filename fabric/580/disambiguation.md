---
plane: Fabric
spotultra_id: "580"
operation_id: Items_ListSemanticModels
capability: semantic-models/semantic-model/list
method: GET
path: /v1/workspaces/{workspaceId}/semanticModels
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 580 — Items_ListSemanticModels

## Commonly confused with

### PowerBI 90 — Datasets_GetDatasets

Same capability of listing semantic models, but on a different plane and a different scope: this sibling calls Power BI's classic REST API (`api.powerbi.com`), which returns semantic models only from the caller's own My Workspace, not a named workspace passed as a parameter.

Choose PowerBI 90 when: the integration already authenticates against the classic Power BI REST API and only needs the datasets sitting in the caller's own My Workspace.
Choose this operation when: the integration authenticates against the Fabric REST API and needs semantic models from a specific, named workspace.

### PowerBI 160 — Datasets_GetDatasetsInGroup

Same capability, still on the classic Power BI plane rather than Fabric's workspace-item API, but scoped to a specific named group/workspace (`groupId` in the path) instead of My Workspace.

Choose PowerBI 160 when: the integration is built against the classic Power BI REST API and needs the group-scoped listing at `/v1.0/myorg/groups/{groupId}/datasets`.
Choose this operation when: the integration is built against the Fabric REST API at `/v1/workspaces/{workspaceId}/semanticModels`.

### Fabric 581 — Items_CreateSemanticModel

Same plane and same resource, but this sibling creates a new semantic model in the workspace rather than listing the ones that already exist.

Choose Fabric 581 when: the goal is to add a new semantic model to the workspace.
Choose this operation when: the goal is to see the semantic models that already exist.

### PowerBI 91 — Datasets_PostDataset

Creates a push dataset in the caller's My Workspace via the classic Power BI API, rather than listing semantic models via the Fabric API.

Choose PowerBI 91 when: creating a push dataset in My Workspace through the classic API.
Choose this operation when: listing semantic models in a Fabric workspace.

### PowerBI 161 — Datasets_PostDatasetInGroup

Creates a push dataset in a named workspace via the classic Power BI API, rather than listing semantic models via the Fabric API.

Choose PowerBI 161 when: creating a push dataset in a specific workspace through the classic API.
Choose this operation when: listing semantic models in a Fabric workspace.

### Fabric 583 — Items_GetSemanticModel

Retrieves the properties of one specific semantic model, identified by ID, rather than enumerating all of them.

Choose Fabric 583 when: the semantic model's ID is already known and only that model's properties are needed.
Choose this operation when: the set of semantic models in the workspace isn't known yet, or all of them are needed.

### PowerBI 93 — Datasets_GetDataset

Retrieves a single dataset from My Workspace via the classic Power BI API, rather than listing semantic models via the Fabric API.

Choose PowerBI 93 when: retrieving one specific dataset from My Workspace through the classic API.
Choose this operation when: listing semantic models in a Fabric workspace.

### PowerBI 164 — Datasets_GetDatasetInGroup

Retrieves a single dataset from a named workspace via the classic Power BI API, rather than listing semantic models via the Fabric API.

Choose PowerBI 164 when: retrieving one specific dataset from a specific workspace through the classic API.
Choose this operation when: listing semantic models in a Fabric workspace.

### Fabric 584 — Items_UpdateSemanticModel

Changes an existing semantic model's display name or description rather than listing what exists.

Choose Fabric 584 when: renaming or re-describing a semantic model that's already known.
Choose this operation when: finding out which semantic models exist in the workspace.

### PowerBI 94 — Datasets_UpdateDataset

Changes storage-mode or query scale-out settings for a dataset in My Workspace via the classic Power BI API, rather than listing semantic models via the Fabric API.

Choose PowerBI 94 when: adjusting storage mode or scale-out settings of a dataset in My Workspace through the classic API.
Choose this operation when: listing semantic models in a Fabric workspace.

### PowerBI 165 — Datasets_UpdateDatasetInGroup

Changes storage-mode or query scale-out settings for a dataset in a named workspace via the classic Power BI API, rather than listing semantic models via the Fabric API.

Choose PowerBI 165 when: adjusting storage mode or scale-out settings of a dataset in a specific workspace through the classic API.
Choose this operation when: listing semantic models in a Fabric workspace.

### Fabric 582 — Items_DeleteSemanticModel

Removes a semantic model from the workspace rather than listing what's currently there.

Choose Fabric 582 when: the goal is to remove a semantic model.
Choose this operation when: the goal is to see what semantic models currently exist.

### PowerBI 92 — Datasets_DeleteDataset

Removes a dataset from My Workspace via the classic Power BI API, rather than listing semantic models via the Fabric API.

Choose PowerBI 92 when: deleting a dataset from My Workspace through the classic API.
Choose this operation when: listing semantic models in a Fabric workspace.

### PowerBI 163 — Datasets_DeleteDatasetInGroup

Removes a dataset from a named workspace via the classic Power BI API, rather than listing semantic models via the Fabric API.

Choose PowerBI 163 when: deleting a dataset from a specific workspace through the classic API.
Choose this operation when: listing semantic models in a Fabric workspace.

### Fabric 585 — Items_BindSemanticModelConnection

Binds or unbinds one specific, already-identified semantic model's data source reference to a connection, rather than listing which semantic models exist in the workspace.

Choose Fabric 585 when: a specific, already-identified semantic model's data source reference needs to be bound (or unbound) to a connection.
Choose this operation when: the goal is to see which semantic models exist.

### Fabric 586 — Items_GetSemanticModelDefinition

Retrieves one specific semantic model's full internal definition (its TMDL/TMSL parts), rather than listing the semantic models and their basic properties across the workspace.

Choose Fabric 586 when: the goal is to read one specific semantic model's tables, measures, and relationships.
Choose this operation when: the goal is to see which semantic models exist and their basic properties.

### Fabric 587 — Items_UpdateSemanticModelDefinition

Replaces one specific, already-identified semantic model's full internal definition, rather than listing the semantic models that already exist in the workspace.

Choose Fabric 587 when: an existing semantic model's tables, measures, or relationships need to change via a new definition.
Choose this operation when: the goal is to see which semantic models exist in the workspace.
