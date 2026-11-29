---
plane: PowerBI
spotultra_id: "169"
operation_id: Datasets_SetAllDatasetConnectionsInGroup
capability: semantic-models/dataset-gateways/set-all-connections
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.SetAllConnections
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 169 — Datasets_SetAllDatasetConnectionsInGroup

## Commonly confused with

### PowerBI 98 — Datasets_SetAllDatasetConnections

This sets all connections identically, but for a dataset in the caller's own My workspace rather than a specific named group.

Choose PowerBI 98 when: the dataset lives in your own personal My workspace.
Choose this operation when: the dataset lives in a specific team or shared workspace, identified by a group ID.

### PowerBI 95 — Datasets_BindToGateway

This binds a My-workspace dataset to a single specific gateway, a narrower and currently supported action, rather than replacing an entire connection string.

Choose PowerBI 95 when: you need to bind a My-workspace dataset to one particular on-premises gateway.
Choose this operation when: you're maintaining a legacy SQL DirectQuery dataset in a group workspace that already relies on this deprecated call.

### PowerBI 166 — Datasets_BindToGatewayInGroup

This binds this dataset to a single specific gateway, a narrower and currently supported action.

Choose PowerBI 166 when: you need to bind the dataset to one particular on-premises gateway.
Choose this operation when: you're maintaining a legacy SQL DirectQuery dataset that already relies on this deprecated call.

### PowerBI 96 — Datasets_DiscoverGateways

This only lists candidate gateways a My-workspace dataset could bind to; it performs no connection changes.

Choose PowerBI 96 when: you need to find candidate gateways for a My-workspace dataset.
Choose this operation when: you're maintaining a legacy SQL DirectQuery dataset in a group workspace that already relies on this deprecated call.

### PowerBI 167 — Datasets_DiscoverGatewaysInGroup

This only lists candidate gateways for this dataset; it performs no connection changes.

Choose PowerBI 167 when: you need to find candidate gateways for your dataset.
Choose this operation when: you're maintaining a legacy SQL DirectQuery dataset that already relies on this deprecated call.

### PowerBI 97 — Datasets_GetGatewayDatasources

This only reads the data sources already bound through a gateway for a My-workspace dataset; it performs no connection changes.

Choose PowerBI 97 when: you need to see what's currently bound to a My-workspace dataset.
Choose this operation when: you're maintaining a legacy SQL DirectQuery dataset in a group workspace that already relies on this deprecated call.

### PowerBI 168 — Datasets_GetGatewayDatasourcesInGroup

This only reads the data sources already bound through a gateway for this dataset; it performs no connection changes.

Choose PowerBI 168 when: you need to see what's currently bound to your dataset.
Choose this operation when: you're maintaining a legacy SQL DirectQuery dataset that already relies on this deprecated call.

### PowerBI 170 — Datasets_TakeOverInGroup

This transfers ownership of this dataset's existing connection to the caller rather than setting connection values.

Choose PowerBI 170 when: you need to become the owner of an existing dataset's connection.
Choose this operation when: you're maintaining a legacy SQL DirectQuery dataset that already relies on this deprecated call.
