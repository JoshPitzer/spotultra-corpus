---
plane: PowerBI
spotultra_id: "129"
operation_id: Gateways_GetDatasourceUsers
capability: user-access/datasource-users/list
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 129 — Gateways_GetDatasourceUsers

## Spec source

`tools/sources/authoring/user-access/actions/datasource-users.json` — the operation located by `"x-spotultra-spotultra-id": "129"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/datasource-users.json` (spec record)

Returns a list of users who have access to the specified data source. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users"]["get"].summary`)
Permissions: the user must have gateway admin permissions. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users"]["get"].description`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users"]["get"].description`)
Limitations: virtual network (VNet) gateways aren't supported. (`paths["/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/gateways/get-datasource-users

Interface: `GET https://api.powerbi.com/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users`.
URI parameters: both are required uuid strings in the path. `gatewayId` identifies the gateway, which for a gateway cluster means the cluster's primary (first) member; `datasourceId` identifies the data source.
Response `DatasourceUsers` (the OData response wrapper) contains `@odata.context` and `value` (array of `DatasourceUser`).
`DatasourceUser` fields: `datasourceAccessRight` (None, Read, ReadOverrideEffectiveIdentity), `displayName`, `emailAddress`, `identifier` (object ID of the principal), `principalType` (None, User, Group, App), `profile` (a `ServicePrincipalProfile`, relevant only to Power BI Embedded multi-tenancy).
Sample response is a 200 object whose `value` array holds `DatasourceUser` entries, each with the always-present `datasourceAccessRight` string plus optional string members such as `displayName`, `emailAddress`, `identifier` and `principalType`, which vary with the kind of principal listed.
