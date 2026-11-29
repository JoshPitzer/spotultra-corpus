---
plane: PowerBI
spotultra_id: "170"
operation_id: Datasets_TakeOverInGroup
capability: semantic-models/dataset-gateways/take-over
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.TakeOver
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 170 — Datasets_TakeOverInGroup

## Commonly confused with

### PowerBI 95 — Datasets_BindToGateway

This binds a My-workspace dataset to a gateway, a different action than transferring ownership of an existing binding, and it does not change who owns the dataset's connections.

Choose PowerBI 95 when: you need to connect a My-workspace dataset to a gateway for the first time or to a different gateway.
Choose this operation when: you need to become the owner of an existing dataset's gateway connection in a group workspace.

### PowerBI 166 — Datasets_BindToGatewayInGroup

This binds this dataset to a gateway, a different action than transferring ownership, and does not change who owns the dataset's connections.

Choose PowerBI 166 when: you need to connect the dataset to a gateway for the first time or to a different gateway.
Choose this operation when: you need to become the owner of the dataset's existing gateway connection.

### PowerBI 96 — Datasets_DiscoverGateways

This lists candidate gateways for a My-workspace dataset; it does not transfer ownership.

Choose PowerBI 96 when: you need to find candidate gateways for a My-workspace dataset.
Choose this operation when: you need to become the owner of a group-workspace dataset's existing connection.

### PowerBI 167 — Datasets_DiscoverGatewaysInGroup

This lists candidate gateways for this dataset; it does not transfer ownership.

Choose PowerBI 167 when: you need to find candidate gateways this dataset could bind to.
Choose this operation when: you need to become the owner of this dataset's existing connection.

### PowerBI 97 — Datasets_GetGatewayDatasources

This reads already-bound gateway data sources for a My-workspace dataset; it does not transfer ownership.

Choose PowerBI 97 when: you need to see what's currently bound to a My-workspace dataset.
Choose this operation when: you need to become the owner of a group-workspace dataset's existing connection.

### PowerBI 168 — Datasets_GetGatewayDatasourcesInGroup

This reads already-bound gateway data sources for this dataset; it does not transfer ownership.

Choose PowerBI 168 when: you need to see what's currently bound to this dataset.
Choose this operation when: you need to become the owner of the dataset's existing connection.

### PowerBI 98 — Datasets_SetAllDatasetConnections

This sets connection string values for a My-workspace SQL DirectQuery dataset in one deprecated call, rather than transferring ownership.

Choose PowerBI 98 when: you're maintaining a legacy SQL DirectQuery dataset in My workspace that already relies on this deprecated call.
Choose this operation when: you need to transfer ownership of a group-workspace dataset's connection to yourself.

### PowerBI 169 — Datasets_SetAllDatasetConnectionsInGroup

This sets connection string values for this SQL DirectQuery dataset in one deprecated call, rather than transferring ownership.

Choose PowerBI 169 when: you're maintaining a legacy SQL DirectQuery dataset that already relies on this deprecated call.
Choose this operation when: you need to transfer ownership of the dataset's connection to yourself.
