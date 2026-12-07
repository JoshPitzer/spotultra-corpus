---
plane: PowerBI
spotultra_id: "174"
operation_id: Datasets_GetDatasourcesInGroup
capability: semantic-models/dataset-datasources/get-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/datasources
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 174 — Datasets_GetDatasourcesInGroup

## Commonly confused with

### PowerBI 101 — Datasets_GetDatasources

This reads the identical kind of data source list, but PowerBI 101 names the dataset by `datasetId` alone; Microsoft's reference says that dataset may be in My workspace or in another workspace where the caller holds the needed permissions. This operation's path names the workspace (`groupId`) as well as the dataset, Microsoft's reference says a service principal profile can call it, and its documented limitations note the caller must have Write permission on the dataset. The reference for PowerBI 101 does not mention service principal profiles.

Choose PowerBI 101 when: you have only the dataset ID, whether the dataset is in My workspace or another workspace.
Choose this operation when: you have the dataset's workspace (group) ID, or the caller is a service principal profile.

### PowerBI 99 — Datasets_UpdateDatasources

This writes new data source connection details for a dataset named by `datasetId` alone rather than reading them.

Choose PowerBI 99 when: you're ready to change data source connection details for a dataset you name by its ID alone.
Choose this operation when: you only need to read a group-workspace dataset's current data sources.

### PowerBI 171 — Datasets_UpdateDatasourcesInGroup

This writes new data source connection details for a dataset in a group workspace rather than reading them, and requires the original and new data source to share the exact same schema.

Choose PowerBI 171 when: you're ready to change a data source's connection details for this dataset.
Choose this operation when: you only need to see the dataset's current data sources.

### PowerBI 100 — Datasets_UpdateParameters

This writes the dataset's mashup parameters, a different resource from data sources, for a dataset named by `datasetId` alone.

Choose PowerBI 100 when: you need to change a named query parameter's value for a dataset you name by its ID alone.
Choose this operation when: you need to see a group-workspace dataset's actual data source connections and types.

### PowerBI 172 — Datasets_UpdateParametersInGroup

This writes the dataset's mashup parameters, a different resource from data sources, and performs a write rather than a read.

Choose PowerBI 172 when: you need to change a parameter's value for this group-workspace dataset.
Choose this operation when: you need to see the dataset's actual data source connections and types.

### PowerBI 105 — Datasets_GetParameters

This reads the dataset's named mashup parameters, not its data sources, and names the dataset by `datasetId` alone rather than by workspace (`groupId`) and dataset.

Choose PowerBI 105 when: you need to see the current values of the named parameters of a dataset you name by its ID alone.
Choose this operation when: you need to see a group-workspace dataset's actual data source connections and types.

### PowerBI 178 — Datasets_GetParametersInGroup

This reads the dataset's named mashup parameters, not its data sources.

Choose PowerBI 178 when: you need to see the current values of this dataset's named parameters.
Choose this operation when: you need to see its actual data source connections and types.
