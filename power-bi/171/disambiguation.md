---
plane: PowerBI
spotultra_id: "171"
operation_id: Datasets_UpdateDatasourcesInGroup
capability: semantic-models/dataset-datasources/update-datasources
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 171 — Datasets_UpdateDatasourcesInGroup

## Commonly confused with

### PowerBI 99 — Datasets_UpdateDatasources

This updates the identical set of data source connection details, but PowerBI 99 names the dataset by `datasetId` alone; Microsoft's reference says that dataset may be in My workspace or in another workspace where the caller holds the needed permissions. This operation's path names the workspace (`groupId`) as well as the dataset, and Microsoft's reference says a service principal profile can call it; the reference for PowerBI 99 does not mention service principal profiles.

Choose PowerBI 99 when: you have only the dataset ID, whether the dataset is in My workspace or another workspace.
Choose this operation when: you have the dataset's workspace (group) ID, or the caller is a service principal profile.

### PowerBI 100 — Datasets_UpdateParameters

This updates the dataset's mashup/M-query parameter values, not its data source connection details, and names the dataset by `datasetId` alone rather than by workspace (`groupId`) and dataset.

Choose PowerBI 100 when: you need to change a named query parameter's value for a dataset you name by its ID alone.
Choose this operation when: you need to change data source connection details for a dataset in a specific group workspace.

### PowerBI 172 — Datasets_UpdateParametersInGroup

This updates parameter values for a dataset in a group workspace, not its data source connections.

Choose PowerBI 172 when: the group-workspace dataset exposes named query parameters and you need to change a parameter's value.
Choose this operation when: you need to change the actual connection details of a data source object in a group workspace.

### PowerBI 101 — Datasets_GetDatasources

This only reads a dataset's current data sources; it makes no changes, and names the dataset by `datasetId` alone rather than by workspace (`groupId`) and dataset.

Choose PowerBI 101 when: you need to see what data sources a dataset currently has, naming the dataset by its ID alone.
Choose this operation when: you're ready to change a group-workspace dataset's data source connection details.

### PowerBI 174 — Datasets_GetDatasourcesInGroup

This only reads the dataset's current data sources in a group workspace; it makes no changes.

Choose PowerBI 174 when: you need to see a group-workspace dataset's current data sources, for example to find the exact `datasourceSelector` values this operation requires.
Choose this operation when: you're ready to actually change a data source's connection details in that group workspace.

### PowerBI 105 — Datasets_GetParameters

This only reads a dataset's current parameter values; it does not touch data source connections, and names the dataset by `datasetId` alone rather than by workspace (`groupId`) and dataset.

Choose PowerBI 105 when: you need to read parameter values for a dataset you name by its ID alone.
Choose this operation when: you need to update data source connection details for a dataset in a specific group workspace.

### PowerBI 178 — Datasets_GetParametersInGroup

This only reads the dataset's current parameter values in a group workspace; it does not touch data source connections.

Choose PowerBI 178 when: you need to see the current parameter values of a dataset in a specific group workspace.
Choose this operation when: you need to change a data source's connection details for that group workspace's dataset.
