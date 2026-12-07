---
plane: PowerBI
spotultra_id: "172"
operation_id: Datasets_UpdateParametersInGroup
capability: semantic-models/dataset-datasources/update-parameters
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.UpdateParameters
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 172 — Datasets_UpdateParametersInGroup

## Commonly confused with

### PowerBI 100 — Datasets_UpdateParameters

This updates the identical set of parameter values, but PowerBI 100 names the dataset by `datasetId` alone; Microsoft's reference says that dataset may be in My workspace or in another workspace where the caller holds the needed permissions. This operation's path names the workspace (`groupId`) as well as the dataset, and Microsoft's reference says a service principal profile can call it; the reference for PowerBI 100 does not mention service principal profiles.

Choose PowerBI 100 when: you have only the dataset ID, whether the dataset is in My workspace or another workspace.
Choose this operation when: you have the dataset's workspace (group) ID, or the caller is a service principal profile.

### PowerBI 99 — Datasets_UpdateDatasources

This updates data source connection details for a dataset named by `datasetId` alone, not parameter values, and requires the original and new data source to share the exact same schema.

Choose PowerBI 99 when: you need to repoint a data source's actual connection details for a dataset you name by its ID alone.
Choose this operation when: you need to change a named query parameter's value for a dataset in a specific group workspace.

### PowerBI 171 — Datasets_UpdateDatasourcesInGroup

This updates data source connection details for a dataset in a group workspace, not parameter values.

Choose PowerBI 171 when: you need to change data source connection details for a dataset in a specific group workspace.
Choose this operation when: you need to change a parameter's value for a dataset in that group workspace.

### PowerBI 101 — Datasets_GetDatasources

This reads a dataset's current data sources, not its parameters, and makes no changes; it names the dataset by `datasetId` alone.

Choose PowerBI 101 when: you need to see the current data sources of a dataset you name by its ID alone.
Choose this operation when: you need to change a parameter's value for a dataset in a group workspace.

### PowerBI 174 — Datasets_GetDatasourcesInGroup

This reads a group-workspace dataset's current data sources, not its parameters, and makes no changes.

Choose PowerBI 174 when: you need to see a group-workspace dataset's current data sources.
Choose this operation when: you're ready to actually set new parameter values for that dataset.

### PowerBI 105 — Datasets_GetParameters

This only reads the current parameter values for a dataset; it makes no changes, and names the dataset by `datasetId` alone rather than by workspace (`groupId`) and dataset.

Choose PowerBI 105 when: you need to see parameter values for a dataset you name by its ID alone.
Choose this operation when: you need to update parameter values for a dataset in a specific group workspace.

### PowerBI 178 — Datasets_GetParametersInGroup

This only reads the current parameter values for a dataset in a group workspace; it makes no changes.

Choose PowerBI 178 when: you need to see what parameters and current values a group-workspace dataset has, for example before deciding what to change.
Choose this operation when: you're ready to actually set a new value for one or more parameters on that dataset.
