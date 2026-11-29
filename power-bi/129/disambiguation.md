---
plane: PowerBI
spotultra_id: "129"
operation_id: Gateways_GetDatasourceUsers
capability: user-access/datasource-users/list
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 129 — Gateways_GetDatasourceUsers

## Commonly confused with

### PowerBI 130 — Gateways_AddDatasourceUser

This grants a user access to this gateway datasource rather than listing existing users.

Choose PowerBI 130 when: the goal is to add a new principal's access to this gateway data source, not to see who already has access.
Choose this operation when: the goal is to see the existing list of principals and their access rights on the data source.

### PowerBI 131 — Gateways_DeleteDatasourceUser

This removes a user's access from this gateway datasource rather than listing them.

Choose PowerBI 131 when: the goal is to remove a principal's existing access from this gateway data source.
Choose this operation when: the goal is only to view the current access list, not to change it.
