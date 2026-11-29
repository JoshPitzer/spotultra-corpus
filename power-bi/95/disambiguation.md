---
plane: PowerBI
spotultra_id: "95"
operation_id: Datasets_BindToGateway
capability: semantic-models/dataset-gateways/bind-to-gateway
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 95 — Datasets_BindToGateway

## Commonly confused with

### PowerBI 166 — Datasets_BindToGatewayInGroup

This binds a dataset to a gateway identically, but for a dataset in a specific named group workspace rather than the caller's own My workspace, and it can additionally be called by a service principal profile.

Choose PowerBI 166 when: the dataset lives in a specific team or shared workspace, identified by a group ID.
Choose this operation when: the dataset lives in your own personal My workspace.

### PowerBI 96 — Datasets_DiscoverGateways

This only lists the gateways a My-workspace dataset could bind to; it performs no binding.

Choose PowerBI 96 when: you don't yet know which gateway to bind to and need candidate options first.
Choose this operation when: you already know the target gateway and are ready to create the binding.

### PowerBI 167 — Datasets_DiscoverGatewaysInGroup

This only lists candidate gateways for a group-workspace dataset; it performs no binding and is not scoped to My workspace.

Choose PowerBI 167 when: you need candidate gateways for a dataset in a specific group workspace.
Choose this operation when: you're ready to bind a My-workspace dataset to a known gateway.

### PowerBI 97 — Datasets_GetGatewayDatasources

This reads the data sources already bound through a gateway for a My-workspace dataset; it does not create a new binding.

Choose PowerBI 97 when: you need to see what's currently bound, not create a new binding.
Choose this operation when: you're ready to bind the dataset to a gateway.

### PowerBI 168 — Datasets_GetGatewayDatasourcesInGroup

This reads already-bound gateway data sources for a group-workspace dataset; it does not create a new binding.

Choose PowerBI 168 when: you need to see what's currently bound for a group-workspace dataset.
Choose this operation when: you're ready to bind a My-workspace dataset to a gateway.

### PowerBI 98 — Datasets_SetAllDatasetConnections

This sets all of a My-workspace dataset's data source connections in one call, a broader and deprecated action, rather than binding to a single gateway.

Choose PowerBI 98 when: you're maintaining a legacy SQL DirectQuery dataset that already relies on this deprecated call.
Choose this operation when: you need to bind a dataset to a specific on-premises gateway.

### PowerBI 169 — Datasets_SetAllDatasetConnectionsInGroup

This sets all of a group-workspace dataset's connections in one deprecated call, a broader action than binding to a single gateway.

Choose PowerBI 169 when: you're maintaining a legacy SQL DirectQuery dataset in a group workspace that already relies on this deprecated call.
Choose this operation when: you need to bind a My-workspace dataset to a specific gateway.

### PowerBI 170 — Datasets_TakeOverInGroup

This transfers ownership of a group-workspace dataset's existing gateway connection to the caller; it does not create or change a gateway binding.

Choose PowerBI 170 when: you need to become the owner of an existing dataset's gateway connection in a group workspace.
Choose this operation when: you need to bind a My-workspace dataset to a gateway for the first time or to a different gateway.
