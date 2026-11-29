---
plane: PowerBI
spotultra_id: "93"
operation_id: Datasets_GetDataset
capability: semantic-models/semantic-model/get
method: GET
path: /v1.0/myorg/datasets/{datasetId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 93 — Datasets_GetDataset

## Commonly confused with

### Fabric 583 — Items_GetSemanticModel

Same "get one semantic model" capability, but on a different plane: this sibling retrieves via Fabric's modern workspace-item REST API (`api.fabric.microsoft.com`), scoped to a named workspace, rather than this operation's classic Power BI API call scoped to My Workspace.

Choose Fabric 583 when: the integration authenticates against the Fabric REST API and the semantic model lives in a specific, named workspace.
Choose this operation when: the integration authenticates against the classic Power BI REST API and the dataset lives in My Workspace.

### PowerBI 164 — Datasets_GetDatasetInGroup

Same plane and same capability, but scoped to a specific named workspace (`groupId`) rather than the caller's own My Workspace.

Choose PowerBI 164 when: the dataset to retrieve lives in a shared, named workspace.
Choose this operation when: the dataset to retrieve lives in the caller's own My Workspace.

### Fabric 580 — Items_ListSemanticModels

Lists every semantic model in a Fabric workspace, rather than retrieving one specific dataset from My Workspace.

Choose Fabric 580 when: the exact semantic model isn't known yet, or all of them are needed, in a Fabric workspace.
Choose this operation when: the dataset's ID in My Workspace is already known and only that one is needed.

### PowerBI 90 — Datasets_GetDatasets

Lists every dataset in My Workspace, rather than retrieving one specific dataset by ID.

Choose PowerBI 90 when: the exact dataset isn't known yet, or all of them are needed.
Choose this operation when: the dataset's ID is already known and only that one is needed.

### PowerBI 160 — Datasets_GetDatasetsInGroup

Lists every dataset in a named workspace, rather than retrieving one specific dataset from My Workspace.

Choose PowerBI 160 when: listing all datasets in a named workspace.
Choose this operation when: retrieving one specific dataset by ID from My Workspace.

### Fabric 581 — Items_CreateSemanticModel

Creates a new semantic model in a Fabric workspace, rather than retrieving an existing dataset from My Workspace.

Choose Fabric 581 when: no matching semantic model exists yet in the Fabric workspace.
Choose this operation when: the dataset already exists in My Workspace and its properties are needed.

### PowerBI 91 — Datasets_PostDataset

Creates a new push dataset in My Workspace, rather than retrieving an existing one.

Choose PowerBI 91 when: no matching dataset exists yet in My Workspace.
Choose this operation when: the dataset already exists in My Workspace and its properties are needed.

### PowerBI 161 — Datasets_PostDatasetInGroup

Creates a new push dataset in a named workspace, rather than retrieving an existing dataset from My Workspace.

Choose PowerBI 161 when: creating a new push dataset in a named workspace.
Choose this operation when: retrieving an existing dataset from My Workspace.

### Fabric 584 — Items_UpdateSemanticModel

Changes a semantic model's display name or description in a Fabric workspace, rather than just reading a dataset's properties in My Workspace.

Choose Fabric 584 when: a semantic model in a Fabric workspace needs its name or description changed.
Choose this operation when: only reading a dataset's current properties in My Workspace, with no changes intended.

### PowerBI 94 — Datasets_UpdateDataset

Changes storage-mode or scale-out settings for the dataset, rather than just reading its current properties.

Choose PowerBI 94 when: the dataset's storage mode or scale-out settings need to change.
Choose this operation when: only reading the dataset's current properties, with no changes intended.

### PowerBI 165 — Datasets_UpdateDatasetInGroup

Changes storage-mode or scale-out settings for a dataset in a named workspace, rather than reading a dataset's properties in My Workspace.

Choose PowerBI 165 when: updating a dataset that lives in a named workspace.
Choose this operation when: reading a dataset's current properties in My Workspace.

### Fabric 582 — Items_DeleteSemanticModel

Removes a semantic model from a Fabric workspace entirely, rather than reading a dataset's properties in My Workspace.

Choose Fabric 582 when: a semantic model in a Fabric workspace needs to be removed.
Choose this operation when: only reading a dataset's current properties in My Workspace.

### PowerBI 92 — Datasets_DeleteDataset

Removes the dataset entirely, rather than just reading its properties.

Choose PowerBI 92 when: the dataset needs to be removed.
Choose this operation when: only its current properties need to be read.

### PowerBI 163 — Datasets_DeleteDatasetInGroup

Removes a dataset from a named workspace, rather than reading a dataset's properties in My Workspace.

Choose PowerBI 163 when: deleting a dataset from a named workspace.
Choose this operation when: reading a dataset's current properties in My Workspace.

### Fabric 585 — Items_BindSemanticModelConnection

Manages a semantic model's data source connection binding via the Fabric REST API — a narrower resource than this operation's basic dataset properties — rather than retrieving those properties from My Workspace.

Choose Fabric 585 when: only a semantic model's data source connection needs to be bound or unbound, through the Fabric REST API.
Choose this operation when: the dataset's basic properties in My Workspace are what's needed.

### Fabric 586 — Items_GetSemanticModelDefinition

Reads a semantic model's full internal TMDL/TMSL definition via the Fabric REST API — a broader resource than this operation's basic dataset properties — rather than retrieving those properties from My Workspace.

Choose Fabric 586 when: the full internal definition — tables, measures, relationships — is needed, through the Fabric REST API.
Choose this operation when: only the dataset's basic properties in My Workspace are needed.

### Fabric 587 — Items_UpdateSemanticModelDefinition

Replaces a semantic model's full internal definition via the Fabric REST API, a different and broader resource than this operation's basic dataset properties, rather than retrieving those properties from My Workspace.

Choose Fabric 587 when: the semantic model's tables, measures, or relationships need to change via a new definition, through the Fabric REST API.
Choose this operation when: only reading the dataset's basic properties in My Workspace, with no changes intended.

### PowerBI 162 — Datasets_GetDatasetToDataflowsLinksInGroup

Reads dataflow lineage links for the datasets in a named workspace, rather than this dataset's own basic properties in My Workspace.

Choose PowerBI 162 when: the goal is to see which upstream dataflows a named workspace's datasets depend on.
Choose this operation when: the goal is to see one dataset's own properties in My Workspace.
