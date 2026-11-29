---
plane: PowerBI
spotultra_id: "95"
operation_id: Datasets_BindToGateway
capability: semantic-models/dataset-gateways/bind-to-gateway
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 95 — Datasets_BindToGateway

## Use this when

- You own a dataset in your own My workspace that needs to refresh data through an on-premises data gateway, and you know the gateway's ID to bind it to.
- You already discovered which gateway a personal dataset can bind to and are now ready to actually create that binding.
- You want a personal dataset bound to the first matching data source in a specific gateway without specifying an exact data source ID.
- You need to bind a personal dataset to specific data source IDs within a particular gateway, rather than letting Power BI pick the first match.
- You're setting up on-premises connectivity for a dataset you just created in My workspace.
