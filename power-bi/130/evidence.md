---
plane: PowerBI
spotultra_id: "130"
operation_id: Gateways_AddDatasourceUser
capability: user-access/datasource-users/add
method: POST
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 130 — Gateways_AddDatasourceUser

## Spec source

`tools/sources/authoring/user-access/actions/datasource-users.json` — the operation located by `"x-spotultra-spotultra-id": "130"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/datasource-users.json` (spec record)

Grants or updates the permissions required to use the specified data source for the specified user. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users"]["post"].summary`)
Permissions: the user must have gateway admin permissions. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users"]["post"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users"]["post"].description`)
Limitations: virtual network (VNet) gateways aren't supported; adding groups through the API is not supported. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/gateways/add-datasource-user

Interface: `POST https://api.powerbi.com/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users`.
URI parameters: `gatewayId` (path, required, string uuid) — the gateway ID; `datasourceId` (path, required, string uuid) — the data source ID.
Request body (`DatasourceUser`): `datasourceAccessRight` (required: None, Read, ReadOverrideEffectiveIdentity), `displayName` (optional), `emailAddress` (optional), `identifier` (optional, object ID of the principal), `principalType` (optional), `profile` (optional, `ServicePrincipalProfile`, relevant only to Power BI Embedded multi-tenancy).
Sample requests are `POST /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users` with a body holding the required string `datasourceAccessRight` and a principal named by either of the optional string members `identifier` or `emailAddress`.
200 OK response with no body.
