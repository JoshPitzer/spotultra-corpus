---
plane: PowerBI
spotultra_id: "96"
operation_id: Datasets_DiscoverGateways
capability: semantic-models/dataset-gateways/discover-gateways
method: GET
path: /v1.0/myorg/datasets/{datasetId}/Default.DiscoverGateways
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 96 — Datasets_DiscoverGateways

## Commonly confused with

### PowerBI 167 — Datasets_DiscoverGatewaysInGroup

This lists candidate gateways identically, but for a dataset in a specific named group workspace rather than the caller's own My workspace, and it can additionally be called by a service principal profile.

Choose PowerBI 167 when: the dataset lives in a specific team or shared workspace, identified by a group ID.
Choose this operation when: the dataset lives in your own personal My workspace.

### PowerBI 95 — Datasets_BindToGateway

This performs an actual binding of a My-workspace dataset to a gateway, rather than only listing candidate gateways.

Choose PowerBI 95 when: you already know the target gateway and are ready to create the binding.
Choose this operation when: you don't yet know which gateway to bind to and need candidate options first.

### PowerBI 166 — Datasets_BindToGatewayInGroup

This performs an actual binding of a group-workspace dataset to a gateway, rather than only listing candidates.

Choose PowerBI 166 when: you're ready to bind a group-workspace dataset to a known gateway.
Choose this operation when: you need candidate gateways for a dataset in your own My workspace.

### PowerBI 97 — Datasets_GetGatewayDatasources

This reads the data sources ALREADY bound through a gateway for a My-workspace dataset, not candidate gateways it could bind to.

Choose PowerBI 97 when: you need to see what's already bound, not what could be bound.
Choose this operation when: you need to find candidate gateways your dataset could bind to.

### PowerBI 168 — Datasets_GetGatewayDatasourcesInGroup

This reads already-bound gateway data sources for a group-workspace dataset, not candidate gateways.

Choose PowerBI 168 when: you need to see what's already bound for a group-workspace dataset.
Choose this operation when: you need to find candidate gateways for a My-workspace dataset.

### PowerBI 98 — Datasets_SetAllDatasetConnections

This sets all of a My-workspace dataset's connections in one deprecated call, rather than discovering candidate gateways.

Choose PowerBI 98 when: you're maintaining a legacy SQL DirectQuery dataset that already relies on this deprecated call.
Choose this operation when: you need to find candidate gateways your dataset could bind to.

### PowerBI 169 — Datasets_SetAllDatasetConnectionsInGroup

This sets all of a group-workspace dataset's connections in one deprecated call, rather than discovering candidate gateways.

Choose PowerBI 169 when: you're maintaining a legacy SQL DirectQuery dataset in a group workspace.
Choose this operation when: you need to find candidate gateways for a My-workspace dataset.

### PowerBI 170 — Datasets_TakeOverInGroup

This transfers ownership of a group-workspace dataset's existing connection to the caller; it does not discover gateways.

Choose PowerBI 170 when: you need to become the owner of an existing dataset's connection in a group workspace.
Choose this operation when: you need to find candidate gateways for a My-workspace dataset.
