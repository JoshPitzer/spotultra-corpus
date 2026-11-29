---
plane: PowerBI
spotultra_id: "166"
operation_id: Datasets_BindToGatewayInGroup
capability: semantic-models/dataset-gateways/bind-to-gateway
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 166 — Datasets_BindToGatewayInGroup

## Commonly confused with

### PowerBI 95 — Datasets_BindToGateway

This binds a dataset to a gateway identically, but for a dataset in the caller's own My workspace rather than a specific named group, and it cannot be called by a service principal profile.

Choose PowerBI 95 when: the dataset lives in your own personal My workspace.
Choose this operation when: the dataset lives in a specific team or shared workspace, identified by a group ID.

### PowerBI 96 — Datasets_DiscoverGateways

This only lists candidate gateways for a My-workspace dataset; it performs no binding and is not scoped to a group.

Choose PowerBI 96 when: you need candidate gateways for a dataset in your own My workspace.
Choose this operation when: you're ready to bind a group-workspace dataset to a known gateway.

### PowerBI 167 — Datasets_DiscoverGatewaysInGroup

This only lists the gateways a group-workspace dataset could bind to; it performs no binding.

Choose PowerBI 167 when: you don't yet know which gateway to bind to and need candidate options first.
Choose this operation when: you already know the target gateway and are ready to create the binding.

### PowerBI 97 — Datasets_GetGatewayDatasources

This reads already-bound gateway data sources for a My-workspace dataset; it does not create a new binding.

Choose PowerBI 97 when: you need to see what's currently bound for a My-workspace dataset.
Choose this operation when: you're ready to bind a group-workspace dataset to a gateway.

### PowerBI 168 — Datasets_GetGatewayDatasourcesInGroup

This reads the data sources already bound through a gateway for this dataset; it does not create a new binding.

Choose PowerBI 168 when: you need to see what's currently bound, not create a new binding.
Choose this operation when: you're ready to bind the dataset to a gateway.

### PowerBI 98 — Datasets_SetAllDatasetConnections

This sets all of a My-workspace dataset's data source connections in one deprecated call, a broader action than binding to a single gateway.

Choose PowerBI 98 when: you're maintaining a legacy SQL DirectQuery dataset in My workspace that already relies on this deprecated call.
Choose this operation when: you need to bind a group-workspace dataset to a specific gateway.

### PowerBI 169 — Datasets_SetAllDatasetConnectionsInGroup

This sets all of this dataset's connections in one deprecated call, a broader action than binding to a single gateway.

Choose PowerBI 169 when: you're maintaining a legacy SQL DirectQuery dataset that already relies on this deprecated call.
Choose this operation when: you need to bind the dataset to a specific on-premises gateway.

### PowerBI 170 — Datasets_TakeOverInGroup

This transfers ownership of this dataset's existing gateway connection to the caller; it does not create or change a gateway binding.

Choose PowerBI 170 when: you need to become the owner of an existing dataset's gateway connection.
Choose this operation when: you need to bind the dataset to a gateway for the first time or to a different gateway.
