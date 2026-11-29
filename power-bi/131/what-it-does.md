---
plane: PowerBI
spotultra_id: "131"
operation_id: Gateways_DeleteDatasourceUser
capability: user-access/datasource-users/delete
method: DELETE
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users/{emailAdress}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 131 — Gateways_DeleteDatasourceUser

## Operation

DELETE `/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users/{emailAdress}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation removes a specified user's or service principal's access to a specific data source registered on a specific on-premises data gateway. A data source in this context is the connection definition that datasets use through the gateway, not the dataset itself.

The principal to remove is identified in the path by its email address (for a user) or the object ID of a service principal. An optional `profileId` query parameter can be supplied to remove access tied to a specific service principal profile, for Power BI Embedded multi-tenancy scenarios.

## What it returns or changes

This is a write operation: it deletes the target principal's `datasourceAccessRight` entry entirely on the specified gateway data source, revoking whatever access (Read or ReadOverrideEffectiveIdentity) that principal previously held. The response body is empty on success (200 OK).

## Who can call it and at what scope

The effect is scoped to a single principal's access on a single data source on a single gateway, not tenant-wide. The caller must have gateway admin permissions on that gateway, and needs the delegated scope Dataset.ReadWrite.All.

## Limitations

Virtual network (VNet) gateways aren't supported. No rate-limit behavior is stated for this operation.
