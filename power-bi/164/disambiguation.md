---
plane: PowerBI
spotultra_id: "164"
operation_id: Datasets_GetDatasetInGroup
capability: semantic-models/semantic-model/get
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 164 — Datasets_GetDatasetInGroup

## Commonly confused with

### Fabric 583 — Items_GetSemanticModel

Same "get one semantic model" capability, but on a different plane: this sibling retrieves via Fabric's modern workspace-item REST API (`api.fabric.microsoft.com`), rather than the classic Power BI API this operation uses.

Choose Fabric 583 when: the integration authenticates against the Fabric REST API and needs a semantic model from a workspace identified by `workspaceId`.
Choose this operation when: the integration authenticates against the classic Power BI REST API and needs a dataset from a named workspace identified by `groupId`.

### PowerBI 93 — Datasets_GetDataset

Same plane and same capability, but scoped to the caller's own My Workspace (no `groupId`) rather than a specific named workspace.

Choose PowerBI 93 when: the dataset to retrieve lives in the caller's own My Workspace.
Choose this operation when: the dataset to retrieve lives in a specific, named workspace.

### Fabric 580 — Items_ListSemanticModels

Lists every semantic model in a Fabric workspace, rather than retrieving one specific dataset from a named workspace via the classic API.

Choose Fabric 580 when: listing semantic models through the Fabric REST API.
Choose this operation when: retrieving one specific dataset by ID from a named workspace through the classic API.

### PowerBI 90 — Datasets_GetDatasets

Lists every dataset in My Workspace, rather than retrieving one specific dataset from a named workspace.

Choose PowerBI 90 when: listing all datasets in My Workspace.
Choose this operation when: retrieving one specific dataset from a named workspace.

### PowerBI 160 — Datasets_GetDatasetsInGroup

Lists every dataset in the named workspace, rather than retrieving one specific dataset by ID.

Choose PowerBI 160 when: the exact dataset isn't known yet, or all of them are needed.
Choose this operation when: the dataset's ID is already known and only that one is needed.

### Fabric 581 — Items_CreateSemanticModel

Creates a new semantic model in a Fabric workspace, rather than retrieving an existing dataset from a named workspace.

Choose Fabric 581 when: no matching semantic model exists yet in the Fabric workspace.
Choose this operation when: the dataset already exists in the named workspace and its properties are needed.

### PowerBI 91 — Datasets_PostDataset

Creates a new push dataset in My Workspace, rather than retrieving an existing dataset from a named workspace.

Choose PowerBI 91 when: creating a new push dataset in My Workspace.
Choose this operation when: retrieving an existing dataset from a named workspace.

### PowerBI 161 — Datasets_PostDatasetInGroup

Creates a new push dataset in the named workspace, rather than retrieving an existing one.

Choose PowerBI 161 when: no matching dataset exists yet in the workspace.
Choose this operation when: the dataset already exists and its properties are needed.

### Fabric 584 — Items_UpdateSemanticModel

Changes a semantic model's display name or description in a Fabric workspace, rather than just reading a dataset's properties in a named workspace.

Choose Fabric 584 when: a semantic model in a Fabric workspace needs its name or description changed.
Choose this operation when: only reading a dataset's current properties, with no changes intended.

### PowerBI 94 — Datasets_UpdateDataset

Changes storage-mode or scale-out settings for a dataset in My Workspace, rather than reading a dataset's properties in a named workspace.

Choose PowerBI 94 when: updating a dataset that lives in My Workspace.
Choose this operation when: reading a dataset's current properties in a named workspace.

### PowerBI 165 — Datasets_UpdateDatasetInGroup

Changes storage-mode or scale-out settings for the dataset, rather than just reading its current properties.

Choose PowerBI 165 when: the dataset's storage mode or scale-out settings need to change.
Choose this operation when: only reading the dataset's current properties, with no changes intended.

### Fabric 582 — Items_DeleteSemanticModel

Removes a semantic model from a Fabric workspace entirely, rather than reading a dataset's properties in a named workspace.

Choose Fabric 582 when: a semantic model in a Fabric workspace needs to be removed.
Choose this operation when: only reading a dataset's current properties in a named workspace.

### PowerBI 92 — Datasets_DeleteDataset

Removes a dataset from My Workspace, rather than reading a dataset's properties in a named workspace.

Choose PowerBI 92 when: deleting a dataset from My Workspace.
Choose this operation when: reading a dataset's current properties in a named workspace.

### PowerBI 163 — Datasets_DeleteDatasetInGroup

Removes the dataset entirely, rather than just reading its properties.

Choose PowerBI 163 when: the dataset needs to be removed.
Choose this operation when: only its current properties need to be read.

### PowerBI 162 — Datasets_GetDatasetToDataflowsLinksInGroup

Also group-scoped on the same classic plane, but this sibling returns dataflow lineage links for all datasets in the workspace, not the properties of one specific dataset.

Choose PowerBI 162 when: the goal is to see which upstream dataflows the workspace's datasets depend on.
Choose this operation when: the goal is to read one specific dataset's own properties.

### Fabric 585 — Items_BindSemanticModelConnection

Manages a semantic model's data source connection binding via the Fabric REST API — a narrower resource than this operation's basic dataset properties — rather than retrieving those properties from the named workspace.

Choose Fabric 585 when: only a semantic model's data source connection needs to be bound or unbound, through the Fabric REST API.
Choose this operation when: the dataset's basic properties in the named workspace are what's needed.

### Fabric 586 — Items_GetSemanticModelDefinition

Reads a semantic model's full internal TMDL/TMSL definition via the Fabric REST API — a broader resource than this operation's basic dataset properties — rather than retrieving those properties from the named workspace.

Choose Fabric 586 when: the full internal definition — tables, measures, relationships — is needed, through the Fabric REST API.
Choose this operation when: only the dataset's basic properties in the named workspace are needed.

### Fabric 587 — Items_UpdateSemanticModelDefinition

Replaces a semantic model's full internal definition via the Fabric REST API, a different and broader resource than this operation's basic dataset properties, rather than retrieving those properties from the named workspace.

Choose Fabric 587 when: the semantic model's tables, measures, or relationships need to change via a new definition, through the Fabric REST API.
Choose this operation when: only reading the dataset's basic properties in the named workspace, with no changes intended.
