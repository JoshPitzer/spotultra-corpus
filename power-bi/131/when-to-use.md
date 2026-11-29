---
plane: PowerBI
spotultra_id: "131"
operation_id: Gateways_DeleteDatasourceUser
capability: user-access/datasource-users/delete
method: DELETE
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users/{emailAdress}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 131 — Gateways_DeleteDatasourceUser

## Use this when

- You're a gateway admin and need to revoke a user's access to a data source registered on your on-premises data gateway.
- Someone has left the team or project and their access to a gateway-connected data source needs to be removed.
- A service principal no longer needs to query through a specific gateway data source and its access should be taken away.
- You're cleaning up a data source's access list to remove people who no longer need it.
- You need to remove a specific service principal profile's access, tied to a Power BI Embedded multi-tenancy scenario, from a gateway data source.
