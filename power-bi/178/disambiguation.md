---
plane: PowerBI
spotultra_id: "178"
operation_id: Datasets_GetParametersInGroup
capability: semantic-models/dataset-datasources/get-parameters
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/parameters
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 178 — Datasets_GetParametersInGroup

## Commonly confused with

### PowerBI 105 — Datasets_GetParameters

This reads the identical kind of parameter list, but PowerBI 105 names the dataset by `datasetId` alone; Microsoft's reference says that dataset may be in My workspace or in another workspace where the caller holds the needed permissions. This operation's path names the workspace (`groupId`) as well as the dataset, and Microsoft's reference says a service principal profile can call it; the reference for PowerBI 105 does not mention service principal profiles.

Choose PowerBI 105 when: you have only the dataset ID, whether the dataset is in My workspace or another workspace.
Choose this operation when: you have the dataset's workspace (group) ID, or the caller is a service principal profile.

### PowerBI 100 — Datasets_UpdateParameters

This writes new parameter values for a dataset named by `datasetId` alone rather than only reading them.

Choose PowerBI 100 when: you need to update parameter values for a dataset you name by its ID alone.
Choose this operation when: you only need to read this group-workspace dataset's current parameters.

### PowerBI 172 — Datasets_UpdateParametersInGroup

This writes new parameter values for this dataset rather than only reading them.

Choose PowerBI 172 when: you're ready to set a new value for one or more parameters on this dataset.
Choose this operation when: you only need to see the dataset's current parameters and values.

### PowerBI 99 — Datasets_UpdateDatasources

This writes data source connection details, a different resource from parameters, for a dataset named by `datasetId` alone.

Choose PowerBI 99 when: you need to change a data source's actual connection details for a dataset you name by its ID alone.
Choose this operation when: you need to see this group-workspace dataset's named parameters and their current values.

### PowerBI 171 — Datasets_UpdateDatasourcesInGroup

This writes data source connection details, a different resource from parameters, for a dataset in a group workspace.

Choose PowerBI 171 when: you need to change data source connection details for this dataset.
Choose this operation when: you need to see its named parameters and their current values.

### PowerBI 101 — Datasets_GetDatasources

This reads the dataset's data sources, not its named parameters, and names the dataset by `datasetId` alone rather than by workspace (`groupId`) and dataset.

Choose PowerBI 101 when: you need to see the actual data source connections and types of a dataset you name by its ID alone.
Choose this operation when: you need to see this group-workspace dataset's named parameters and their current values.

### PowerBI 174 — Datasets_GetDatasourcesInGroup

This reads the dataset's data sources, not its named parameters.

Choose PowerBI 174 when: you need to see this dataset's actual data source connections and types.
Choose this operation when: you need to see its named parameters and their current values.
