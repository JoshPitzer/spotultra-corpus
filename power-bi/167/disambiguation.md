---
plane: PowerBI
spotultra_id: "167"
operation_id: Datasets_DiscoverGatewaysInGroup
capability: semantic-models/dataset-gateways/discover-gateways
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.DiscoverGateways
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 167 — Datasets_DiscoverGatewaysInGroup

## Commonly confused with

### PowerBI 96 — Datasets_DiscoverGateways

This lists candidate gateways identically, but for a dataset in the caller's own My workspace rather than a specific named group, and it cannot be called by a service principal profile.

Choose PowerBI 96 when: the dataset lives in your own personal My workspace.
Choose this operation when: the dataset lives in a specific team or shared workspace, identified by a group ID.

### PowerBI 95 — Datasets_BindToGateway

This performs an actual binding of a My-workspace dataset to a gateway, rather than only listing candidates.

Choose PowerBI 95 when: you're ready to bind a My-workspace dataset to a known gateway.
Choose this operation when: you need candidate gateways for a dataset in a specific group workspace.

### PowerBI 166 — Datasets_BindToGatewayInGroup

This performs an actual binding of this dataset to a gateway, rather than only listing candidates.

Choose PowerBI 166 when: you already know the target gateway and are ready to create the binding.
Choose this operation when: you don't yet know which gateway to bind to and need candidate options first.

### PowerBI 97 — Datasets_GetGatewayDatasources

This reads the data sources ALREADY bound through a gateway for a My-workspace dataset, not candidate gateways, and is not scoped to a group.

Choose PowerBI 97 when: you need to see what's already bound for a My-workspace dataset.
Choose this operation when: you need to find candidate gateways for a dataset in a group workspace.

### PowerBI 168 — Datasets_GetGatewayDatasourcesInGroup

This reads the data sources ALREADY bound through a gateway for this dataset, not candidate gateways it could bind to.

Choose PowerBI 168 when: you need to see what's already bound, not what could be bound.
Choose this operation when: you need to find candidate gateways your dataset could bind to.

### PowerBI 98 — Datasets_SetAllDatasetConnections

This sets all of a My-workspace dataset's connections in one deprecated call, rather than discovering candidate gateways.

Choose PowerBI 98 when: you're maintaining a legacy SQL DirectQuery dataset in My workspace.
Choose this operation when: you need to find candidate gateways for a dataset in a group workspace.

### PowerBI 169 — Datasets_SetAllDatasetConnectionsInGroup

This sets all of this dataset's connections in one deprecated call, rather than discovering candidate gateways.

Choose PowerBI 169 when: you're maintaining a legacy SQL DirectQuery dataset that already relies on this deprecated call.
Choose this operation when: you need to find candidate gateways your dataset could bind to.

### PowerBI 170 — Datasets_TakeOverInGroup

This transfers ownership of this dataset's existing connection to the caller; it does not discover gateways.

Choose PowerBI 170 when: you need to become the owner of an existing dataset's connection.
Choose this operation when: you need to find candidate gateways your dataset could bind to.
