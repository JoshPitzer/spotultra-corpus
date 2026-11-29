---
plane: PowerBI
spotultra_id: "130"
operation_id: Gateways_AddDatasourceUser
capability: user-access/datasource-users/add
method: POST
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 130 — Gateways_AddDatasourceUser

## Commonly confused with

### PowerBI 129 — Gateways_GetDatasourceUsers

This lists existing users on this gateway datasource rather than adding one.

Choose PowerBI 129 when: the goal is to see who already has access to this gateway data source, not to add a new principal.
Choose this operation when: the goal is to grant or update a principal's access to the data source.

### PowerBI 131 — Gateways_DeleteDatasourceUser

This removes a user's access from this gateway datasource rather than adding one.

Choose PowerBI 131 when: the goal is to remove a principal's existing access from this gateway data source.
Choose this operation when: the goal is to grant a principal access, or update the access right they already have.
