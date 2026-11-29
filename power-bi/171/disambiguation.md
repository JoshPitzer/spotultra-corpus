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

This updates the identical set of data source connection details, but for a dataset in the caller's own My workspace rather than a specific named group, and it cannot be called by a service principal profile.

Choose PowerBI 99 when: the dataset lives in your own personal My workspace.
Choose this operation when: the dataset lives in a specific team or shared workspace, identified by a group ID.

### PowerBI 100 — Datasets_UpdateParameters

This updates the dataset's mashup/M-query parameter values in My workspace, not its data source connection details, and it is not scoped to a group.

Choose PowerBI 100 when: you need to change a named query parameter's value for a dataset in your own My workspace.
Choose this operation when: you need to change data source connection details for a dataset in a specific group workspace.

### PowerBI 172 — Datasets_UpdateParametersInGroup

This updates parameter values for a dataset in a group workspace, not its data source connections.

Choose PowerBI 172 when: the group-workspace dataset exposes named query parameters and you need to change a parameter's value.
Choose this operation when: you need to change the actual connection details of a data source object in a group workspace.

### PowerBI 101 — Datasets_GetDatasources

This only reads a My-workspace dataset's current data sources; it makes no changes and is not scoped to a group.

Choose PowerBI 101 when: you need to see what data sources a My-workspace dataset currently has.
Choose this operation when: you're ready to change a group-workspace dataset's data source connection details.

### PowerBI 174 — Datasets_GetDatasourcesInGroup

This only reads the dataset's current data sources in a group workspace; it makes no changes.

Choose PowerBI 174 when: you need to see a group-workspace dataset's current data sources, for example to find the exact `datasourceSelector` values this operation requires.
Choose this operation when: you're ready to actually change a data source's connection details in that group workspace.

### PowerBI 105 — Datasets_GetParameters

This only reads a My-workspace dataset's current parameter values; it does not touch data source connections and is not scoped to a group.

Choose PowerBI 105 when: you need to read parameter values for a dataset in your own My workspace.
Choose this operation when: you need to update data source connection details for a dataset in a specific group workspace.

### PowerBI 178 — Datasets_GetParametersInGroup

This only reads the dataset's current parameter values in a group workspace; it does not touch data source connections.

Choose PowerBI 178 when: you need to see the current parameter values of a dataset in a specific group workspace.
Choose this operation when: you need to change a data source's connection details for that group workspace's dataset.
