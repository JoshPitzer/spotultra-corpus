---
plane: Fabric
spotultra_id: "584"
operation_id: Items_UpdateSemanticModel
capability: semantic-models/semantic-model/update
method: PATCH
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 584 — Items_UpdateSemanticModel

## Commonly confused with

### PowerBI 94 — Datasets_UpdateDataset

Same "update" capability, but on a different plane and a different field set: this sibling updates a dataset's `queryScaleOutSettings` and `targetStorageMode` via Power BI's classic REST API in the caller's own My Workspace, whereas this operation updates a semantic model's `displayName`/`description` via the Fabric REST API in a named workspace.

Choose PowerBI 94 when: the goal is to change storage mode or scale-out settings of a dataset in My Workspace via the classic API.
Choose this operation when: the goal is to rename or re-describe a semantic model in a Fabric workspace via the Fabric REST API.

### PowerBI 165 — Datasets_UpdateDatasetInGroup

Same capability via the classic Power BI API, updating `queryScaleOutSettings`/`targetStorageMode` for a dataset in a named workspace, rather than this operation's Fabric-plane display-name/description update.

Choose PowerBI 165 when: changing storage mode or scale-out settings of a dataset in a named workspace via the classic API.
Choose this operation when: renaming or re-describing a semantic model via the Fabric REST API.

### Fabric 580 — Items_ListSemanticModels

Lists the semantic models in a workspace rather than changing any single one's properties.

Choose Fabric 580 when: the goal is to see which semantic models exist.
Choose this operation when: a specific, already-identified semantic model needs its name or description changed.

### PowerBI 90 — Datasets_GetDatasets

Lists datasets in My Workspace via the classic API, rather than updating a semantic model via the Fabric API.

Choose PowerBI 90 when: listing datasets in My Workspace.
Choose this operation when: updating a semantic model's display name or description in a Fabric workspace.

### PowerBI 160 — Datasets_GetDatasetsInGroup

Lists datasets in a named workspace via the classic API, rather than updating a semantic model via the Fabric API.

Choose PowerBI 160 when: listing datasets in a named workspace.
Choose this operation when: updating a semantic model's display name or description in a Fabric workspace.

### Fabric 581 — Items_CreateSemanticModel

Creates a brand-new semantic model rather than modifying an existing one's properties.

Choose Fabric 581 when: no matching semantic model exists yet and one needs to be created.
Choose this operation when: the semantic model already exists and only its name or description needs to change.

### PowerBI 91 — Datasets_PostDataset

Creates a new push dataset in My Workspace via the classic API, rather than updating a semantic model via the Fabric API.

Choose PowerBI 91 when: creating a new push dataset in My Workspace.
Choose this operation when: updating an existing semantic model's display name or description.

### PowerBI 161 — Datasets_PostDatasetInGroup

Creates a new push dataset in a named workspace via the classic API, rather than updating a semantic model via the Fabric API.

Choose PowerBI 161 when: creating a new push dataset in a named workspace.
Choose this operation when: updating an existing semantic model's display name or description.

### Fabric 583 — Items_GetSemanticModel

Reads the semantic model's current properties without changing anything.

Choose Fabric 583 when: only reading the current display name, description, or other properties, with no changes intended.
Choose this operation when: the display name or description needs to actually change.

### PowerBI 93 — Datasets_GetDataset

Reads a dataset's properties from My Workspace via the classic API without changing anything, rather than updating a semantic model via the Fabric API.

Choose PowerBI 93 when: only reading a dataset's current properties in My Workspace.
Choose this operation when: updating a semantic model's display name or description in a Fabric workspace.

### PowerBI 164 — Datasets_GetDatasetInGroup

Reads a dataset's properties from a named workspace via the classic API without changing anything, rather than updating a semantic model via the Fabric API.

Choose PowerBI 164 when: only reading a dataset's current properties in a named workspace.
Choose this operation when: updating a semantic model's display name or description in a Fabric workspace.

### Fabric 582 — Items_DeleteSemanticModel

Removes the semantic model entirely rather than modifying its display name or description.

Choose Fabric 582 when: the semantic model needs to be removed altogether.
Choose this operation when: the semantic model should keep existing, just with an updated name or description.

### PowerBI 92 — Datasets_DeleteDataset

Removes a dataset from My Workspace via the classic API, rather than updating a semantic model via the Fabric API.

Choose PowerBI 92 when: deleting a dataset from My Workspace.
Choose this operation when: updating an existing semantic model's display name or description.

### PowerBI 163 — Datasets_DeleteDatasetInGroup

Removes a dataset from a named workspace via the classic API, rather than updating a semantic model via the Fabric API.

Choose PowerBI 163 when: deleting a dataset from a named workspace.
Choose this operation when: updating an existing semantic model's display name or description.

### Fabric 585 — Items_BindSemanticModelConnection

Manages the semantic model's data source connection binding — a completely different, non-overlapping field set from this operation, which updates only the `displayName` and `description`.

Choose Fabric 585 when: the semantic model's data source reference needs to be pointed at (or cleared from) a specific connection.
Choose this operation when: the semantic model needs a new name or description.

### Fabric 586 — Items_GetSemanticModelDefinition

Reads the semantic model's full internal definition (tables, measures, relationships) rather than changing its basic `displayName`/`description` properties.

Choose Fabric 586 when: the goal is to read the model's full internal definition.
Choose this operation when: only the display name or description needs to change.

### Fabric 587 — Items_UpdateSemanticModelDefinition

Replaces the semantic model's full internal definition (tables, measures, relationships) — a completely different, non-overlapping field set from this operation, which updates only the `displayName` and `description`.

Choose Fabric 587 when: the model's internal structure — tables, measures, relationships — needs to be replaced with a new definition.
Choose this operation when: only the display name or description needs to change.
