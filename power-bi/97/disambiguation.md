---
plane: PowerBI
spotultra_id: "97"
operation_id: Datasets_GetGatewayDatasources
capability: semantic-models/dataset-gateways/get-bound-gateway-datasources
method: GET
path: /v1.0/myorg/datasets/{datasetId}/Default.GetBoundGatewayDatasources
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 97 — Datasets_GetGatewayDatasources

## Commonly confused with

### PowerBI 168 — Datasets_GetGatewayDatasourcesInGroup

This reads already-bound gateway data sources identically, but for a dataset in a specific named group workspace rather than the caller's own My workspace.

Choose PowerBI 168 when: the dataset lives in a specific team or shared workspace, identified by a group ID.
Choose this operation when: the dataset lives in your own personal My workspace.

### PowerBI 96 — Datasets_DiscoverGateways

This lists CANDIDATE gateways a My-workspace dataset could bind to, not the data sources already bound.

Choose PowerBI 96 when: you don't yet know which gateway to bind to and need candidate options.
Choose this operation when: you need to see the gateway data sources already bound to your dataset.

### PowerBI 167 — Datasets_DiscoverGatewaysInGroup

This lists candidate gateways for a group-workspace dataset, not already-bound data sources, and is not scoped to My workspace.

Choose PowerBI 167 when: you need candidate gateways for a dataset in a group workspace.
Choose this operation when: you need to see gateway data sources already bound to a My-workspace dataset.

### PowerBI 95 — Datasets_BindToGateway

This performs an actual binding of a My-workspace dataset to a gateway; it does not read existing bindings.

Choose PowerBI 95 when: you're ready to create a new gateway binding for your dataset.
Choose this operation when: you only need to see what's already bound.

### PowerBI 166 — Datasets_BindToGatewayInGroup

This performs an actual binding of a group-workspace dataset to a gateway; it does not read existing bindings.

Choose PowerBI 166 when: you're ready to create a new gateway binding for a group-workspace dataset.
Choose this operation when: you only need to see what's already bound for a My-workspace dataset.

### PowerBI 98 — Datasets_SetAllDatasetConnections

This sets all of a My-workspace dataset's connections in one deprecated write call, rather than reading already-bound gateway data sources.

Choose PowerBI 98 when: you're maintaining a legacy SQL DirectQuery dataset that already relies on this deprecated call.
Choose this operation when: you need to read gateway data sources already bound to your dataset.

### PowerBI 169 — Datasets_SetAllDatasetConnectionsInGroup

This sets all of a group-workspace dataset's connections in one deprecated write call, rather than reading already-bound gateway data sources.

Choose PowerBI 169 when: you're maintaining a legacy SQL DirectQuery dataset in a group workspace.
Choose this operation when: you need to read gateway data sources already bound to a My-workspace dataset.

### PowerBI 170 — Datasets_TakeOverInGroup

This transfers ownership of a group-workspace dataset's connection to the caller; it does not read bound gateway data sources.

Choose PowerBI 170 when: you need to become the owner of an existing dataset's connection in a group workspace.
Choose this operation when: you need to read gateway data sources already bound to a My-workspace dataset.
