---
plane: PowerBI
spotultra_id: "100"
operation_id: Datasets_UpdateParameters
capability: semantic-models/dataset-datasources/update-parameters
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.UpdateParameters
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 100 — Datasets_UpdateParameters

## Commonly confused with

### PowerBI 172 — Datasets_UpdateParametersInGroup

This updates the identical set of parameter values, but its path names the workspace (`groupId`) as well as the dataset, and Microsoft's reference says a service principal profile can call it. This operation names the dataset by `datasetId` alone; Microsoft's reference says that dataset may be in My workspace or in another workspace where the caller holds the needed permissions.

Choose PowerBI 172 when: you have the dataset's workspace (group) ID, or the caller is a service principal profile.
Choose this operation when: you have only the dataset ID, whether the dataset is in My workspace or another workspace.

### PowerBI 99 — Datasets_UpdateDatasources

This updates a data source's connection details directly (server, database, URL), not a named mashup parameter value, and requires the original and new data source to share the exact same schema.

Choose PowerBI 99 when: you need to repoint a data source's actual connection details for a dataset you name by its ID alone.
Choose this operation when: you need to change a named query parameter's value.

### PowerBI 171 — Datasets_UpdateDatasourcesInGroup

This updates data source connection details, not parameter values, and its path names the workspace (`groupId`) as well as the dataset.

Choose PowerBI 171 when: you need to change data source connection details for a dataset in a specific group workspace.
Choose this operation when: you need to change a parameter's value for a dataset you name by its ID alone.

### PowerBI 101 — Datasets_GetDatasources

This reads a dataset's current data sources, not its parameters, and makes no changes.

Choose PowerBI 101 when: you need to see a dataset's current data sources.
Choose this operation when: you need to change a dataset parameter's value.

### PowerBI 174 — Datasets_GetDatasourcesInGroup

This reads a group-workspace dataset's current data sources, not its parameters, and makes no changes.

Choose PowerBI 174 when: you need to see a group-workspace dataset's current data sources.
Choose this operation when: you need to change a parameter's value for a dataset you name by its ID alone.

### PowerBI 105 — Datasets_GetParameters

This only reads the current parameter values for a dataset; it makes no changes.

Choose PowerBI 105 when: you need to see what parameters and current values a dataset has, for example before deciding what to change.
Choose this operation when: you're ready to actually set a new value for one or more parameters.

### PowerBI 178 — Datasets_GetParametersInGroup

This only reads the current parameter values for a dataset in a group workspace; it makes no changes, and its path names the workspace (`groupId`) as well as the dataset.

Choose PowerBI 178 when: you need to read parameter values for a dataset in a specific group workspace.
Choose this operation when: you need to update parameter values for a dataset you name by its ID alone.
