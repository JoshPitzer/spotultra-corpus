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

This updates the identical set of parameter values, but for a dataset in the caller's own My workspace rather than a specific named group, and it cannot be called by a service principal profile.

Choose PowerBI 100 when: the dataset lives in your own personal My workspace.
Choose this operation when: the dataset lives in a specific team or shared workspace, identified by a group ID.

### PowerBI 99 — Datasets_UpdateDatasources

This updates data source connection details for a My-workspace dataset, not parameter values, and requires the original and new data source to share the exact same schema.

Choose PowerBI 99 when: you need to repoint a data source's actual connection details for a dataset in your own My workspace.
Choose this operation when: you need to change a named query parameter's value for a dataset in a specific group workspace.

### PowerBI 171 — Datasets_UpdateDatasourcesInGroup

This updates data source connection details for a dataset in a group workspace, not parameter values.

Choose PowerBI 171 when: you need to change data source connection details for a dataset in a specific group workspace.
Choose this operation when: you need to change a parameter's value for a dataset in that group workspace.

### PowerBI 101 — Datasets_GetDatasources

This reads a My-workspace dataset's current data sources, not its parameters, and makes no changes.

Choose PowerBI 101 when: you need to see a My-workspace dataset's current data sources.
Choose this operation when: you need to change a parameter's value for a dataset in a group workspace.

### PowerBI 174 — Datasets_GetDatasourcesInGroup

This reads a group-workspace dataset's current data sources, not its parameters, and makes no changes.

Choose PowerBI 174 when: you need to see a group-workspace dataset's current data sources.
Choose this operation when: you're ready to actually set new parameter values for that dataset.

### PowerBI 105 — Datasets_GetParameters

This only reads the current parameter values for a My-workspace dataset; it makes no changes and is not scoped to a group.

Choose PowerBI 105 when: you need to see parameter values for a dataset in your own My workspace.
Choose this operation when: you need to update parameter values for a dataset in a specific group workspace.

### PowerBI 178 — Datasets_GetParametersInGroup

This only reads the current parameter values for a dataset in a group workspace; it makes no changes.

Choose PowerBI 178 when: you need to see what parameters and current values a group-workspace dataset has, for example before deciding what to change.
Choose this operation when: you're ready to actually set a new value for one or more parameters on that dataset.
