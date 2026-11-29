---
plane: PowerBI
spotultra_id: "130"
operation_id: Gateways_AddDatasourceUser
capability: user-access/datasource-users/add
method: POST
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 130 — Gateways_AddDatasourceUser

## Operation

POST `/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation grants — or updates — the access a specified user or service principal has to a specific data source registered on a specific on-premises data gateway. A data source in this context is the connection definition that datasets use through the gateway, not the dataset itself.

The caller identifies the principal by email address (for a user) or by identifier/profile (for a service principal or its profile), and states the access right to assign: Read, or ReadOverrideEffectiveIdentity (for on-premises Analysis Services sources used with Power BI Embedded). Adding security groups through this API is not supported — only individual users and service principals (including service principal profiles) can be added this way.

## What it returns or changes

This is a write operation: it grants or updates the `datasourceAccessRight` for the specified principal on the target gateway data source. The response body is empty on success (200 OK). The `datasourceAccessRight` value in the request determines whether the principal gets Read access or the override-identity right needed for embedded scenarios.

## Who can call it and at what scope

The effect is scoped to a single data source on a single gateway, not tenant-wide. The caller must have gateway admin permissions on that gateway, and needs the delegated scope Dataset.ReadWrite.All.

## Limitations

Virtual network (VNet) gateways aren't supported. Adding groups through the API is not supported. No rate-limit behavior is stated for this operation.
