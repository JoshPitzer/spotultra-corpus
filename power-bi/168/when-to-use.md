---
plane: PowerBI
spotultra_id: "168"
operation_id: Datasets_GetGatewayDatasourcesInGroup
capability: semantic-models/dataset-gateways/get-bound-gateway-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.GetBoundGatewayDatasources
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 168 — Datasets_GetGatewayDatasourcesInGroup

## Use this when

- You need to see the gateway data sources already bound to a dataset in a specific team or shared workspace, including which gateway each one belongs to.
- You want to check the credential type (such as Windows, OAuth2, or Anonymous) configured for a workspace dataset's bound gateway data source.
- You're maintaining an existing integration that already calls this operation and haven't yet migrated it to the newer Get Datasources In Group call.
- You need a bound data source's raw connection details as a JSON string for a dataset in a specific group workspace.
- You want to confirm whether a workspace dataset's gateway data source uses end-user OAuth2 credentials for single sign-on.
