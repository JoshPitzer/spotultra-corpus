---
plane: PowerBI
spotultra_id: "105"
operation_id: Datasets_GetParameters
capability: semantic-models/dataset-datasources/get-parameters
method: GET
path: /v1.0/myorg/datasets/{datasetId}/parameters
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 105 — Datasets_GetParameters

## Commonly confused with

### PowerBI 178 — Datasets_GetParametersInGroup

This reads the identical kind of parameter list, but its path names the workspace (`groupId`) as well as the dataset, and Microsoft's reference says a service principal profile can call it. This operation names the dataset by `datasetId` alone; Microsoft's reference says that dataset may be in My workspace or in another workspace where the caller holds the needed permissions.

Choose PowerBI 178 when: you have the dataset's workspace (group) ID, or the caller is a service principal profile.
Choose this operation when: you have only the dataset ID, whether the dataset is in My workspace or another workspace.

### PowerBI 100 — Datasets_UpdateParameters

This writes new parameter values for a dataset rather than only reading the current ones.

Choose PowerBI 100 when: you're ready to set a new value for one or more parameters.
Choose this operation when: you only need to see the dataset's current parameters and values.

### PowerBI 172 — Datasets_UpdateParametersInGroup

This writes new parameter values for a dataset in a group workspace rather than reading them, and its path names the workspace (`groupId`) as well as the dataset.

Choose PowerBI 172 when: you need to update parameter values for a dataset in a specific group workspace.
Choose this operation when: you only need to read the current parameters of a dataset you name by its ID alone.

### PowerBI 99 — Datasets_UpdateDatasources

This writes data source connection details, a different resource from parameters.

Choose PowerBI 99 when: you need to change a data source's actual connection details.
Choose this operation when: you need to see the dataset's named parameters and their current values.

### PowerBI 171 — Datasets_UpdateDatasourcesInGroup

This writes data source connection details for a group-workspace dataset, a different resource from parameters.

Choose PowerBI 171 when: you need to change data source connection details for a dataset in a group workspace.
Choose this operation when: you need to see the named parameters and current values of a dataset you name by its ID alone.

### PowerBI 101 — Datasets_GetDatasources

This reads the dataset's data sources, not its named parameters.

Choose PowerBI 101 when: you need to see the dataset's actual data source connections and types.
Choose this operation when: you need to see the dataset's named parameters and their current values.

### PowerBI 174 — Datasets_GetDatasourcesInGroup

This reads the dataset's data sources for a group-workspace dataset, not its named parameters, and its path names the workspace (`groupId`) as well as the dataset.

Choose PowerBI 174 when: you need to see a group-workspace dataset's actual data source connections and types.
Choose this operation when: you need to see the named parameters and current values of a dataset you name by its ID alone.
