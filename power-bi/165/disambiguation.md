---
plane: PowerBI
spotultra_id: "165"
operation_id: Datasets_UpdateDatasetInGroup
capability: semantic-models/semantic-model/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 165 — Datasets_UpdateDatasetInGroup

## Commonly confused with

### Fabric 584 — Items_UpdateSemanticModel

Same "update" capability, but on a different plane and a different field set: this sibling updates a semantic model's `displayName`/`description` via Fabric's modern workspace-item REST API, whereas this operation updates a dataset's `targetStorageMode`/`queryScaleOutSettings` via the classic Power BI API in a named workspace.

Choose Fabric 584 when: the goal is to rename or re-describe a semantic model via the Fabric REST API.
Choose this operation when: the goal is to change storage mode or scale-out settings of a dataset in a named workspace via the classic API.

### PowerBI 94 — Datasets_UpdateDataset

Same plane and same field-level capability, but scoped to the caller's own My Workspace (no `groupId`) rather than a specific named workspace.

Choose PowerBI 94 when: the dataset whose storage mode or scale-out settings need to change lives in My Workspace.
Choose this operation when: the dataset lives in a specific, named workspace.

### Fabric 580 — Items_ListSemanticModels

Lists semantic models in a Fabric workspace, rather than changing storage or scale-out settings of a dataset in a named workspace.

Choose Fabric 580 when: listing semantic models through the Fabric REST API.
Choose this operation when: updating storage mode or scale-out settings for a dataset in a named workspace.

### PowerBI 90 — Datasets_GetDatasets

Lists datasets in My Workspace, rather than changing settings on a dataset in a named workspace.

Choose PowerBI 90 when: listing datasets in My Workspace.
Choose this operation when: updating a dataset's storage mode or scale-out settings in a named workspace.

### PowerBI 160 — Datasets_GetDatasetsInGroup

Lists datasets in the named workspace, rather than changing settings on one specific dataset.

Choose PowerBI 160 when: the goal is to see which datasets exist in the workspace.
Choose this operation when: a specific, already-identified dataset needs its storage mode or scale-out settings changed.

### Fabric 581 — Items_CreateSemanticModel

Creates a new semantic model rather than modifying an existing dataset's storage or scale-out settings.

Choose Fabric 581 when: no matching semantic model exists yet in the Fabric workspace.
Choose this operation when: the dataset already exists in the named workspace and only its storage/scale-out settings need to change.

### PowerBI 91 — Datasets_PostDataset

Creates a new push dataset in My Workspace, rather than updating a dataset in a named workspace.

Choose PowerBI 91 when: creating a new push dataset in My Workspace.
Choose this operation when: updating an existing dataset's storage mode or scale-out settings in a named workspace.

### PowerBI 161 — Datasets_PostDatasetInGroup

Creates a new push dataset in the named workspace, rather than updating storage or scale-out settings on an existing one.

Choose PowerBI 161 when: no matching dataset exists yet in the workspace.
Choose this operation when: the dataset already exists and its storage or scale-out settings need to change.

### Fabric 583 — Items_GetSemanticModel

Reads a semantic model's properties from a Fabric workspace without changing anything, rather than updating a dataset's settings via the classic API.

Choose Fabric 583 when: only reading a semantic model's current properties.
Choose this operation when: a dataset's storage mode or scale-out settings actually need to change.

### PowerBI 93 — Datasets_GetDataset

Reads a dataset's properties from My Workspace without changing anything, rather than updating a dataset in a named workspace.

Choose PowerBI 93 when: only reading a dataset's current properties in My Workspace.
Choose this operation when: updating a dataset's storage mode or scale-out settings in a named workspace.

### PowerBI 164 — Datasets_GetDatasetInGroup

Reads the dataset's current properties without changing anything.

Choose PowerBI 164 when: only reading the dataset's current properties, with no changes intended.
Choose this operation when: the dataset's storage mode or scale-out settings need to actually change.

### Fabric 582 — Items_DeleteSemanticModel

Removes a semantic model from a Fabric workspace entirely, rather than adjusting a dataset's storage or scale-out settings via the classic API.

Choose Fabric 582 when: a semantic model needs to be removed altogether.
Choose this operation when: the dataset should keep existing, just with adjusted storage or scale-out settings.

### PowerBI 92 — Datasets_DeleteDataset

Removes a dataset from My Workspace, rather than updating a dataset in a named workspace.

Choose PowerBI 92 when: deleting a dataset from My Workspace.
Choose this operation when: updating an existing dataset's storage mode or scale-out settings in a named workspace.

### PowerBI 163 — Datasets_DeleteDatasetInGroup

Removes the dataset entirely, rather than adjusting its storage or scale-out settings.

Choose PowerBI 163 when: the dataset needs to be removed altogether.
Choose this operation when: the dataset should keep existing, just with adjusted settings.

### PowerBI 162 — Datasets_GetDatasetToDataflowsLinksInGroup

Also group-scoped on the same classic plane, but this sibling reads dataflow lineage links for the workspace's datasets rather than changing any dataset's storage or scale-out settings.

Choose PowerBI 162 when: the goal is to see which upstream dataflows the workspace's datasets depend on.
Choose this operation when: the goal is to change a specific dataset's storage mode or scale-out settings.

### Fabric 585 — Items_BindSemanticModelConnection

Binds or unbinds a semantic model's data source connection via the Fabric REST API — a different resource than this operation's storage-mode/scale-out settings — rather than updating a dataset in the named workspace.

Choose Fabric 585 when: only a semantic model's data source connection needs to change, through the Fabric REST API.
Choose this operation when: the goal is to change storage mode or scale-out settings of a dataset in the named workspace.

### Fabric 586 — Items_GetSemanticModelDefinition

Reads a semantic model's full internal definition via the Fabric REST API — a different resource than this operation's storage-mode/scale-out settings, and a read rather than a write — rather than updating a dataset in the named workspace.

Choose Fabric 586 when: only reading a semantic model's current definition through the Fabric REST API.
Choose this operation when: a dataset's storage mode or scale-out settings need to actually change.

### Fabric 587 — Items_UpdateSemanticModelDefinition

Replaces a semantic model's full internal definition via the Fabric REST API — a different resource than this operation's storage-mode/scale-out settings — rather than updating a dataset in the named workspace.

Choose Fabric 587 when: a semantic model's tables, measures, or relationships need to change via a new definition, through the Fabric REST API.
Choose this operation when: the goal is to change storage mode or scale-out settings of a dataset in the named workspace.
