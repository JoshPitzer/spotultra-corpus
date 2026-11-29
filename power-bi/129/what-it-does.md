---
plane: PowerBI
spotultra_id: "129"
operation_id: Gateways_GetDatasourceUsers
capability: user-access/datasource-users/list
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 129 — Gateways_GetDatasourceUsers

## Operation

GET `/v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the full list of users, groups, and apps that currently have access to a specific data source registered on a specific on-premises data gateway. A data source in this context is the connection definition (for example, to a database or on-premises Analysis Services server) that datasets use through the gateway, not the dataset itself.

For each principal it lists, the response states the access right on the data source (Read, or ReadOverrideEffectiveIdentity for on-premises Analysis Services sources used with Power BI Embedded), the principal's display name, email address where applicable, its identifier (object ID), and its principal type. For service principal profiles relevant to Power BI Embedded multi-tenancy, a profile object is also included.

Virtual network (VNet) gateways are not supported by this operation.

## What it returns or changes

The response is an OData-wrapped array (`DatasourceUsers`) where each entry (`DatasourceUser`) reports `datasourceAccessRight`, `displayName`, `emailAddress`, `identifier`, `principalType`, and an optional `profile` for service principal profiles. This is a read-only call: it changes no tenant state and takes no optional parameters beyond the gateway id and data source id in the path.

## Who can call it and at what scope

Results are scoped to a single data source on a single gateway, not tenant-wide. The caller must have gateway admin permissions on that gateway, and needs the delegated scope Dataset.ReadWrite.All or Dataset.Read.All.

## Limitations

Virtual network (VNet) gateways aren't supported. No pagination or rate-limit behavior is stated for this operation.
