---
plane: Fabric
spotultra_id: "583"
operation_id: Items_GetSemanticModel
capability: semantic-models/semantic-model/get
method: GET
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 583 — Items_GetSemanticModel

## Commonly confused with

### PowerBI 93 — Datasets_GetDataset

Same "get one semantic model" capability, but on a different plane: this sibling retrieves via Power BI's classic REST API (`api.powerbi.com`), scoped to the caller's own My Workspace, rather than this operation's Fabric workspace-item API call scoped to a named workspace.

Choose PowerBI 93 when: the integration authenticates against the classic Power BI REST API and the dataset lives in My Workspace.
Choose this operation when: the integration authenticates against the Fabric REST API and the semantic model lives in a specific, named workspace.

### PowerBI 164 — Datasets_GetDatasetInGroup

Same capability via the classic Power BI API, but scoped to a named workspace (`groupId`) rather than My Workspace — still a different plane than this operation's Fabric call.

Choose PowerBI 164 when: the integration is built against the classic Power BI REST API's group-scoped endpoint.
Choose this operation when: the integration is built against the Fabric REST API.

### Fabric 580 — Items_ListSemanticModels

Lists every semantic model in the workspace rather than retrieving one specific model by ID.

Choose Fabric 580 when: the exact semantic model isn't known yet, or all of them are needed.
Choose this operation when: the semantic model's ID is already known and only that model's properties are needed.

### PowerBI 90 — Datasets_GetDatasets

Lists all datasets in My Workspace via the classic API, rather than retrieving one semantic model via the Fabric API.

Choose PowerBI 90 when: listing all datasets in My Workspace.
Choose this operation when: retrieving one specific semantic model by ID through the Fabric REST API.

### PowerBI 160 — Datasets_GetDatasetsInGroup

Lists all datasets in a named workspace via the classic API, rather than retrieving one semantic model via the Fabric API.

Choose PowerBI 160 when: listing all datasets in a named workspace.
Choose this operation when: retrieving one specific semantic model by ID through the Fabric REST API.

### Fabric 581 — Items_CreateSemanticModel

Creates a new semantic model rather than retrieving the properties of one that already exists.

Choose Fabric 581 when: no matching semantic model exists yet and one needs to be created.
Choose this operation when: the semantic model already exists and its current properties are needed.

### PowerBI 91 — Datasets_PostDataset

Creates a new push dataset in My Workspace via the classic API, rather than retrieving an existing semantic model via the Fabric API.

Choose PowerBI 91 when: creating a new push dataset in My Workspace.
Choose this operation when: retrieving the properties of an existing semantic model through the Fabric REST API.

### PowerBI 161 — Datasets_PostDatasetInGroup

Creates a new push dataset in a named workspace via the classic API, rather than retrieving an existing semantic model via the Fabric API.

Choose PowerBI 161 when: creating a new push dataset in a named workspace.
Choose this operation when: retrieving the properties of an existing semantic model through the Fabric REST API.

### Fabric 584 — Items_UpdateSemanticModel

Changes the semantic model's display name or description rather than just reading its current properties.

Choose Fabric 584 when: the semantic model's display name or description needs to change.
Choose this operation when: only reading the current properties, with no changes intended.

### PowerBI 94 — Datasets_UpdateDataset

Changes storage-mode or scale-out settings of a dataset in My Workspace via the classic API, rather than reading a semantic model's properties via the Fabric API.

Choose PowerBI 94 when: changing settings on a dataset in My Workspace.
Choose this operation when: reading a semantic model's current properties through the Fabric REST API.

### PowerBI 165 — Datasets_UpdateDatasetInGroup

Changes storage-mode or scale-out settings of a dataset in a named workspace via the classic API, rather than reading a semantic model's properties via the Fabric API.

Choose PowerBI 165 when: changing settings on a dataset in a named workspace.
Choose this operation when: reading a semantic model's current properties through the Fabric REST API.

### Fabric 582 — Items_DeleteSemanticModel

Removes the semantic model entirely rather than reading its properties.

Choose Fabric 582 when: the semantic model needs to be removed.
Choose this operation when: only its current properties need to be read.

### PowerBI 92 — Datasets_DeleteDataset

Removes a dataset from My Workspace via the classic API, rather than reading a semantic model's properties via the Fabric API.

Choose PowerBI 92 when: deleting a dataset from My Workspace.
Choose this operation when: reading a semantic model's current properties through the Fabric REST API.

### PowerBI 163 — Datasets_DeleteDatasetInGroup

Removes a dataset from a named workspace via the classic API, rather than reading a semantic model's properties via the Fabric API.

Choose PowerBI 163 when: deleting a dataset from a named workspace.
Choose this operation when: reading a semantic model's current properties through the Fabric REST API.

### Fabric 585 — Items_BindSemanticModelConnection

Manages the semantic model's data source connection binding rather than reading its basic properties (display name, description, folder, sensitivity label).

Choose Fabric 585 when: a data source reference needs to be bound or unbound from a connection.
Choose this operation when: only the semantic model's basic properties need to be read.

### Fabric 586 — Items_GetSemanticModelDefinition

Retrieves the semantic model's full internal definition (its TMDL/TMSL parts — tables, measures, relationships) rather than the basic properties (display name, description, folder, sensitivity label) this operation reads, and uses POST rather than GET.

Choose Fabric 586 when: the goal is to read the semantic model's tables, measures, and relationships.
Choose this operation when: only the item's basic metadata is needed, such as its display name or sensitivity label.

### Fabric 587 — Items_UpdateSemanticModelDefinition

Replaces the semantic model's full internal definition (tables, measures, relationships) rather than reading its basic properties (display name, description, folder, sensitivity label).

Choose Fabric 587 when: the semantic model's tables, measures, or relationships need to change via a new definition.
Choose this operation when: only the item's basic metadata needs to be read.
