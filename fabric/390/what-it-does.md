---
plane: Fabric
spotultra_id: "390"
operation_id: Items_GetKQLDashboardDefinition
capability: kql/kql-dashboard/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 390 — Items_GetKQLDashboardDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition of one specific, already-existing KQL dashboard — the underlying content that makes up the dashboard, such as its tiles, queries, pages, and platform metadata — rather than just its surface-level name and description. The definition can optionally be requested in a specific format via the `format` parameter. Because assembling the definition can take time for larger dashboards, this API supports long-running operations: the call may return the definition immediately or be accepted for asynchronous processing, tracked through the returned operation status.

## What it returns or changes

The response is a `KQLDashboardDefinitionResponse` object containing a `definition`, itself a `KQLDashboardDefinition` with an optional `format` and a `parts` array. Each part has a `path` (for example `RealTimeDashboard.json` or `.platform`), a base64-encoded `payload`, and a `payloadType`. On immediate success (200 OK), the definition is returned directly. On asynchronous acceptance (202 Accepted), the response instead carries `Location`, `x-ms-operation-id`, and `Retry-After` headers for polling until the definition is ready. This operation is invoked via POST but reads the dashboard's content rather than changing it.

## Who can call it and at what scope

The result is scoped to the single KQL dashboard identified in the request path, not tenant-wide: the caller must have *read and write* permissions for that specific KQL dashboard. The required delegated scopes are KQLDashboard.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API supports long-running operations, so a request may not complete synchronously for larger definitions. A 429 response includes a `Retry-After` header. The common error code `OperationNotSupportedForItem` can be returned when the operation isn't supported for the requested item. No preview or beta status is stated.
