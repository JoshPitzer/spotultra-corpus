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

This reads the identical kind of data source list, but for a dataset in the caller's own My workspace rather than a specific named group, and it cannot be called by a service principal profile.

Choose PowerBI 101 when: the dataset lives in your own personal My workspace.
Choose this operation when: the dataset lives in a specific team or shared workspace, identified by a group ID.

### PowerBI 99 — Datasets_UpdateDatasources

This writes new data source connection details for a My-workspace dataset rather than reading them.

Choose PowerBI 99 when: you're ready to change data source connection details for a dataset in your own My workspace.
Choose this operation when: you only need to read a group-workspace dataset's current data sources.

### PowerBI 171 — Datasets_UpdateDatasourcesInGroup

This writes new data source connection details for a dataset in a group workspace rather than reading them, and requires the original and new data source to share the exact same schema.

Choose PowerBI 171 when: you're ready to change a data source's connection details for this dataset.
Choose this operation when: you only need to see the dataset's current data sources.

### PowerBI 100 — Datasets_UpdateParameters

This writes the dataset's mashup parameters for a My-workspace dataset, a different resource from data sources.

Choose PowerBI 100 when: you need to change a named query parameter's value for a My-workspace dataset.
Choose this operation when: you need to see a group-workspace dataset's actual data source connections and types.

### PowerBI 172 — Datasets_UpdateParametersInGroup

This writes the dataset's mashup parameters, a different resource from data sources, and performs a write rather than a read.

Choose PowerBI 172 when: you need to change a parameter's value for this group-workspace dataset.
Choose this operation when: you need to see the dataset's actual data source connections and types.

### PowerBI 105 — Datasets_GetParameters

This reads the dataset's named mashup parameters, not its data sources, and is scoped to My workspace rather than a group.

Choose PowerBI 105 when: you need to see the current values of a My-workspace dataset's named parameters.
Choose this operation when: you need to see a group-workspace dataset's actual data source connections and types.

### PowerBI 178 — Datasets_GetParametersInGroup

This reads the dataset's named mashup parameters, not its data sources.

Choose PowerBI 178 when: you need to see the current values of this dataset's named parameters.
Choose this operation when: you need to see its actual data source connections and types.
