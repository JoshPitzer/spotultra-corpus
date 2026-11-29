---
plane: PowerBI
spotultra_id: "101"
operation_id: Datasets_GetDatasources
capability: semantic-models/dataset-datasources/get-datasources
method: GET
path: /v1.0/myorg/datasets/{datasetId}/datasources
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 101 — Datasets_GetDatasources

## Commonly confused with

### PowerBI 174 — Datasets_GetDatasourcesInGroup

This reads the identical kind of data source list, but for a dataset in a specific named group workspace rather than the caller's own My workspace; it can additionally be called by a service principal profile, and its documented limitations note the caller must have Write permission on the dataset.

Choose PowerBI 174 when: the dataset lives in a specific team or shared workspace, identified by a group ID.
Choose this operation when: the dataset lives in your own personal My workspace.

### PowerBI 99 — Datasets_UpdateDatasources

This writes new data source connection details for a My-workspace dataset rather than only reading the current ones, and requires the original and new data source to share the exact same schema.

Choose PowerBI 99 when: you're ready to change a data source's connection details.
Choose this operation when: you only need to see the dataset's current data sources.

### PowerBI 171 — Datasets_UpdateDatasourcesInGroup

This writes new data source connection details for a dataset in a group workspace, not My workspace, rather than reading them.

Choose PowerBI 171 when: you need to change data source connection details for a dataset in a specific group workspace.
Choose this operation when: you only need to read a My-workspace dataset's current data sources.

### PowerBI 100 — Datasets_UpdateParameters

This reads and writes the dataset's mashup parameters, a different resource from data sources, and it performs a write rather than a read.

Choose PowerBI 100 when: you need to change a named query parameter's value.
Choose this operation when: you need to see the dataset's actual data source connections.

### PowerBI 172 — Datasets_UpdateParametersInGroup

This writes the dataset's mashup parameters for a group-workspace dataset, a different resource from data sources.

Choose PowerBI 172 when: you need to change a parameter's value for a dataset in a group workspace.
Choose this operation when: you need to see a My-workspace dataset's actual data source connections.

### PowerBI 105 — Datasets_GetParameters

This reads the dataset's named mashup parameters, not its data sources.

Choose PowerBI 105 when: you need to see the current values of a My-workspace dataset's named parameters.
Choose this operation when: you need to see the dataset's actual data source connections and types.

### PowerBI 178 — Datasets_GetParametersInGroup

This reads the dataset's named mashup parameters for a group-workspace dataset, not its data sources, and is not scoped to My workspace.

Choose PowerBI 178 when: you need to see parameter values for a dataset in a specific group workspace.
Choose this operation when: you need to see a My-workspace dataset's actual data source connections and types.
