---
plane: PowerBI
spotultra_id: "98"
operation_id: Datasets_SetAllDatasetConnections
capability: semantic-models/dataset-gateways/set-all-connections
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.SetAllConnections
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 98 — Datasets_SetAllDatasetConnections

## Commonly confused with

### PowerBI 169 — Datasets_SetAllDatasetConnectionsInGroup

This sets all connections identically, but for a dataset in a specific named group workspace rather than the caller's own My workspace.

Choose PowerBI 169 when: the dataset lives in a specific team or shared workspace, identified by a group ID.
Choose this operation when: the dataset lives in your own personal My workspace.

### PowerBI 95 — Datasets_BindToGateway

This binds a My-workspace dataset to a single specific gateway, a narrower and currently supported action, rather than replacing the entire connection string of a SQL DirectQuery dataset.

Choose PowerBI 95 when: you need to bind a dataset to one particular on-premises gateway.
Choose this operation when: you're maintaining a legacy SQL DirectQuery dataset that already relies on this deprecated call.

### PowerBI 166 — Datasets_BindToGatewayInGroup

This binds a group-workspace dataset to a single specific gateway, a narrower and currently supported action.

Choose PowerBI 166 when: you need to bind a group-workspace dataset to one particular on-premises gateway.
Choose this operation when: you're maintaining a legacy SQL DirectQuery dataset in My workspace that already relies on this deprecated call.

### PowerBI 96 — Datasets_DiscoverGateways

This only lists candidate gateways a My-workspace dataset could bind to; it performs no connection changes.

Choose PowerBI 96 when: you need to find candidate gateways for your dataset.
Choose this operation when: you're maintaining a legacy SQL DirectQuery dataset that already relies on this deprecated call.

### PowerBI 167 — Datasets_DiscoverGatewaysInGroup

This only lists candidate gateways for a group-workspace dataset; it performs no connection changes.

Choose PowerBI 167 when: you need to find candidate gateways for a group-workspace dataset.
Choose this operation when: you're maintaining a legacy SQL DirectQuery dataset in My workspace that already relies on this deprecated call.

### PowerBI 97 — Datasets_GetGatewayDatasources

This only reads the data sources already bound through a gateway for a My-workspace dataset; it performs no connection changes.

Choose PowerBI 97 when: you need to see what's currently bound to your dataset.
Choose this operation when: you're maintaining a legacy SQL DirectQuery dataset that already relies on this deprecated call.

### PowerBI 168 — Datasets_GetGatewayDatasourcesInGroup

This only reads the data sources already bound through a gateway for a group-workspace dataset; it performs no connection changes.

Choose PowerBI 168 when: you need to see what's currently bound to a group-workspace dataset.
Choose this operation when: you're maintaining a legacy SQL DirectQuery dataset in My workspace that already relies on this deprecated call.

### PowerBI 170 — Datasets_TakeOverInGroup

This transfers ownership of a group-workspace dataset's existing connection to the caller rather than setting connection values.

Choose PowerBI 170 when: you need to become the owner of an existing dataset's connection in a group workspace.
Choose this operation when: you're maintaining a legacy SQL DirectQuery dataset in My workspace that already relies on this deprecated call.
