---
plane: PowerBI
spotultra_id: "131"
operation_id: Gateways_DeleteDatasourceUser
capability: user-access/datasource-users/delete
method: DELETE
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users/{emailAdress}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 131 — Gateways_DeleteDatasourceUser

## Spec source

`tools/sources/authoring/user-access/actions/datasource-users.json` — the operation located by `"x-spotultra-spotultra-id": "131"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/datasource-users.json` (spec record)

Removes the specified user from the specified data source. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users/{emailAdress}"]["delete"].summary`)
Permissions: the user must have gateway admin permissions. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users/{emailAdress}"]["delete"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users/{emailAdress}"]["delete"].description`)
Limitations: virtual network (VNet) gateways aren't supported. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users/{emailAdress}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/gateways/delete-datasource-user

Interface: `DELETE https://api.powerbi.com/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users/{emailAdress}`, with an optional `profileId` query parameter: `DELETE https://api.powerbi.com/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users/{emailAdress}?profileId={profileId}`.
URI parameters: three required path values — `gatewayId` (uuid string) for the gateway, `datasourceId` (uuid string) for the data source, and `emailAdress` (string), which takes either the user's email address or a service principal's object ID — plus one optional query value, `profileId` (uuid string), naming the service principal profile to remove.
200 OK response with no body.
