---
plane: PowerBI
spotultra_id: "99"
operation_id: Datasets_UpdateDatasources
capability: semantic-models/dataset-datasources/update-datasources
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 99 — Datasets_UpdateDatasources

## Commonly confused with

### PowerBI 171 — Datasets_UpdateDatasourcesInGroup

This updates the identical set of data source connection details, but for a dataset that lives in a specific named group workspace rather than the caller's own My workspace, and it can additionally be called by a service principal profile.

Choose PowerBI 171 when: the dataset lives in a specific team or shared workspace, identified by a group ID.
Choose this operation when: the dataset lives in your own personal My workspace.

### PowerBI 100 — Datasets_UpdateParameters

This updates the dataset's mashup/M-query parameter values, not its data source connection details, and supports a different, non-overlapping set of scenarios (it does not require the source and target to share a schema).

Choose PowerBI 100 when: the dataset exposes named query parameters (such as a server name or environment flag) and you need to change a parameter's value.
Choose this operation when: you need to change the actual connection details of a data source object, such as its server or database.

### PowerBI 172 — Datasets_UpdateParametersInGroup

This updates parameter values, not data source connections, and is scoped to a specific group workspace rather than My workspace.

Choose PowerBI 172 when: you need to update parameter values for a dataset in a specific group workspace.
Choose this operation when: you need to update data source connection details for a dataset in your own My workspace.

### PowerBI 101 — Datasets_GetDatasources

This only reads the dataset's current data sources; it makes no changes.

Choose PowerBI 101 when: you need to see what data sources a dataset in My workspace currently has, for example to find the exact `datasourceSelector` values this operation requires.
Choose this operation when: you're ready to actually change a data source's connection details.

### PowerBI 174 — Datasets_GetDatasourcesInGroup

This only reads the dataset's current data sources in a group workspace; it makes no changes.

Choose PowerBI 174 when: you need to read a group-workspace dataset's current data sources.
Choose this operation when: you need to update a My-workspace dataset's data source connection details.

### PowerBI 105 — Datasets_GetParameters

This only reads the dataset's current parameter values; it does not touch data source connections.

Choose PowerBI 105 when: you need to see the current parameter values of a My-workspace dataset.
Choose this operation when: you need to change a data source's connection details.

### PowerBI 178 — Datasets_GetParametersInGroup

This only reads parameter values for a dataset in a group workspace; it does not touch data source connections and is not scoped to My workspace.

Choose PowerBI 178 when: you need to read parameter values for a dataset in a specific group workspace.
Choose this operation when: you need to update data source connection details for a dataset in your own My workspace.
