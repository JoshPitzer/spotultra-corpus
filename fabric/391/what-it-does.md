---
plane: Fabric
spotultra_id: "391"
operation_id: Items_UpdateKQLDashboardDefinition
capability: kql/kql-dashboard/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 391 — Items_UpdateKQLDashboardDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the full public definition of one specific, already-existing KQL dashboard — replacing its tiles, queries, pages, and other content with a newly supplied definition. It changes the dashboard's internal structure, not its display name or description. Optionally, if a `.platform` file is included in the supplied definition and `updateMetadata` is set to true, the item's metadata (such as its display name or description) is also updated from that file's contents. Because replacing a dashboard's content can take time, this API supports long-running operations: the call may complete immediately or be accepted for asynchronous processing, tracked through the returned operation status.

## What it returns or changes

The named KQL dashboard's definition is replaced with the `definition` supplied in the request body — a set of parts, each with a `path`, a base64-encoded `payload`, and a `payloadType`. When `updateMetadata` is true and a `.platform` part is present, the dashboard's item metadata is also updated to match. A successful synchronous call (200 OK) returns no body. An asynchronous acceptance (202 Accepted) instead returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for polling until the update completes.

## Who can call it and at what scope

The effect is scoped to the single KQL dashboard identified in the request path, not tenant-wide: the caller must have *read and write* permissions for that specific KQL dashboard. The required delegated scopes are KQLDashboard.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API supports long-running operations, so a request may not complete synchronously for larger definitions. A 429 response includes a `Retry-After` header. Common error codes are `OperationNotSupportedForItem` (operation not supported for requested item) and `CorruptedPayload` (the provided payload is corrupted). No preview or beta status is stated.
