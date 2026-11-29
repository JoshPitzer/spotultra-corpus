---
plane: PowerBI
spotultra_id: "162"
operation_id: Datasets_GetDatasetToDataflowsLinksInGroup
capability: semantic-models/semantic-model/dataset-dataflow-links
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/upstreamDataflows
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 162 — Datasets_GetDatasetToDataflowsLinksInGroup

## Commonly confused with

### Fabric 580 — Items_ListSemanticModels

Lists semantic model items and their own metadata in a Fabric workspace, rather than the dataflow lineage links this operation returns for datasets in a Power BI group.

Choose Fabric 580 when: the goal is to see the semantic models themselves in a Fabric workspace.
Choose this operation when: the goal is to see which upstream dataflows the datasets in a Power BI workspace depend on.

### PowerBI 90 — Datasets_GetDatasets

Lists datasets and their own properties from My Workspace, rather than dataflow lineage links for a named workspace's datasets.

Choose PowerBI 90 when: the goal is to see dataset properties in My Workspace.
Choose this operation when: the goal is to see dataflow lineage for datasets in a specific, named workspace.

### PowerBI 160 — Datasets_GetDatasetsInGroup

Lists datasets and their own properties (name, refresh status, and so on) in the named workspace, rather than the dataflow lineage links this operation returns.

Choose PowerBI 160 when: the goal is to see the datasets themselves and their properties.
Choose this operation when: the goal is to see which upstream dataflows those datasets depend on.

### Fabric 581 — Items_CreateSemanticModel

Creates a new semantic model in a Fabric workspace, an entirely different action than reading dataflow lineage links for existing datasets.

Choose Fabric 581 when: a new semantic model needs to be created in a Fabric workspace.
Choose this operation when: reading dataflow lineage for datasets that already exist in a Power BI workspace.

### PowerBI 91 — Datasets_PostDataset

Creates a new push dataset in My Workspace, rather than reading dataflow lineage links in a named workspace.

Choose PowerBI 91 when: a new push dataset needs to be created in My Workspace.
Choose this operation when: reading dataflow lineage for datasets already in a named workspace.

### PowerBI 161 — Datasets_PostDatasetInGroup

Creates a new push dataset in the named workspace, rather than reading dataflow lineage links for the datasets already there.

Choose PowerBI 161 when: a new push dataset needs to be added to the workspace.
Choose this operation when: reading dataflow lineage for the workspace's existing datasets.

### Fabric 583 — Items_GetSemanticModel

Retrieves one semantic model's own properties from a Fabric workspace, rather than dataflow lineage links for datasets in a Power BI group.

Choose Fabric 583 when: the goal is to see one semantic model's own properties.
Choose this operation when: the goal is to see dataflow lineage links for datasets in a Power BI workspace.

### PowerBI 93 — Datasets_GetDataset

Retrieves one dataset's own properties from My Workspace, rather than dataflow lineage links for datasets in a named workspace.

Choose PowerBI 93 when: the goal is to see one dataset's own properties in My Workspace.
Choose this operation when: the goal is to see dataflow lineage for datasets in a named workspace.

### PowerBI 164 — Datasets_GetDatasetInGroup

Retrieves one specific dataset's own properties in the named workspace, rather than the dataflow lineage links this operation returns for all datasets in that workspace.

Choose PowerBI 164 when: the goal is to see one specific dataset's own properties.
Choose this operation when: the goal is to see dataflow lineage across all the workspace's datasets at once.

### Fabric 584 — Items_UpdateSemanticModel

Changes a semantic model's display name or description in a Fabric workspace, rather than reading dataflow lineage links for datasets in a Power BI group.

Choose Fabric 584 when: a semantic model's name or description needs to change.
Choose this operation when: the goal is to read dataflow lineage for datasets, not change anything.

### PowerBI 94 — Datasets_UpdateDataset

Changes a dataset's storage-mode or scale-out settings in My Workspace, rather than reading dataflow lineage links in a named workspace.

Choose PowerBI 94 when: a dataset's storage mode or scale-out settings need to change.
Choose this operation when: the goal is to read dataflow lineage, not change anything.

### PowerBI 165 — Datasets_UpdateDatasetInGroup

Changes a dataset's storage-mode or scale-out settings in the named workspace, rather than reading dataflow lineage links for the workspace's datasets.

Choose PowerBI 165 when: a specific dataset's storage mode or scale-out settings need to change.
Choose this operation when: the goal is to read dataflow lineage for the workspace's datasets, not change anything.

### Fabric 582 — Items_DeleteSemanticModel

Removes a semantic model from a Fabric workspace entirely, rather than reading dataflow lineage links for datasets in a Power BI group.

Choose Fabric 582 when: a semantic model needs to be removed from a Fabric workspace.
Choose this operation when: the goal is to read dataflow lineage, not remove anything.

### PowerBI 92 — Datasets_DeleteDataset

Removes a dataset from My Workspace, rather than reading dataflow lineage links in a named workspace.

Choose PowerBI 92 when: a dataset needs to be removed from My Workspace.
Choose this operation when: the goal is to read dataflow lineage, not remove anything.

### PowerBI 163 — Datasets_DeleteDatasetInGroup

Removes a dataset from the named workspace entirely, rather than reading dataflow lineage links for the workspace's datasets.

Choose PowerBI 163 when: a dataset needs to be removed from the workspace.
Choose this operation when: the goal is to read dataflow lineage for the workspace's datasets, not remove anything.
