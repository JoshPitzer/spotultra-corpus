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

This reads the identical kind of parameter list, but for a dataset in the caller's own My workspace rather than a specific named group, and it cannot be called by a service principal profile.

Choose PowerBI 105 when: the dataset lives in your own personal My workspace.
Choose this operation when: the dataset lives in a specific team or shared workspace, identified by a group ID.

### PowerBI 100 — Datasets_UpdateParameters

This writes new parameter values for a My-workspace dataset rather than only reading them.

Choose PowerBI 100 when: you need to update parameter values for a dataset in your own My workspace.
Choose this operation when: you only need to read this group-workspace dataset's current parameters.

### PowerBI 172 — Datasets_UpdateParametersInGroup

This writes new parameter values for this dataset rather than only reading them.

Choose PowerBI 172 when: you're ready to set a new value for one or more parameters on this dataset.
Choose this operation when: you only need to see the dataset's current parameters and values.

### PowerBI 99 — Datasets_UpdateDatasources

This writes data source connection details, a different resource from parameters, for a My-workspace dataset.

Choose PowerBI 99 when: you need to change a data source's actual connection details for a My-workspace dataset.
Choose this operation when: you need to see this group-workspace dataset's named parameters and their current values.

### PowerBI 171 — Datasets_UpdateDatasourcesInGroup

This writes data source connection details, a different resource from parameters, for a dataset in a group workspace.

Choose PowerBI 171 when: you need to change data source connection details for this dataset.
Choose this operation when: you need to see its named parameters and their current values.

### PowerBI 101 — Datasets_GetDatasources

This reads the dataset's data sources, not its named parameters, and is scoped to My workspace rather than a group.

Choose PowerBI 101 when: you need to see a My-workspace dataset's actual data source connections and types.
Choose this operation when: you need to see this group-workspace dataset's named parameters and their current values.

### PowerBI 174 — Datasets_GetDatasourcesInGroup

This reads the dataset's data sources, not its named parameters.

Choose PowerBI 174 when: you need to see this dataset's actual data source connections and types.
Choose this operation when: you need to see its named parameters and their current values.
