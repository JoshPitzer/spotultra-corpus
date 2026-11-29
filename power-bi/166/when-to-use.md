---
plane: PowerBI
spotultra_id: "166"
operation_id: Datasets_BindToGatewayInGroup
capability: semantic-models/dataset-gateways/bind-to-gateway
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 166 — Datasets_BindToGatewayInGroup

## Use this when

- You own or manage a dataset in a team or shared workspace that needs to refresh data through an on-premises data gateway, and you know the gateway's ID to bind it to.
- You already discovered which gateway a workspace-owned dataset can bind to and are now ready to actually create that binding.
- You want a workspace dataset bound to the first matching data source in a specific gateway without specifying an exact data source ID.
- You're automating gateway setup for workspace datasets using a service principal.
- You need to bind a workspace dataset to specific data source IDs within a particular gateway, rather than letting Power BI pick the first match.
