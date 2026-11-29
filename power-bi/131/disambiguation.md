---
plane: PowerBI
spotultra_id: "131"
operation_id: Gateways_DeleteDatasourceUser
capability: user-access/datasource-users/delete
method: DELETE
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users/{emailAdress}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 131 — Gateways_DeleteDatasourceUser

## Commonly confused with

### PowerBI 129 — Gateways_GetDatasourceUsers

This lists existing users on this gateway datasource rather than removing one.

Choose PowerBI 129 when: the goal is to see who currently has access to this gateway data source, not to remove a principal.
Choose this operation when: the goal is to remove a specific principal's access.

### PowerBI 130 — Gateways_AddDatasourceUser

This grants a user access to this gateway datasource rather than removing one.

Choose PowerBI 130 when: the goal is to grant or update a principal's access to this gateway data source.
Choose this operation when: the goal is to revoke a principal's existing access.
