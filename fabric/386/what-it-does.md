---
plane: Fabric
spotultra_id: "386"
operation_id: Items_CreateKQLDashboard
capability: kql/kql-dashboard/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlDashboards
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 386 — Items_CreateKQLDashboard

## Operation

POST `/v1/workspaces/{workspaceId}/kqlDashboards` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new KQL dashboard item in the specified Fabric workspace. At minimum it needs a display name; it can optionally also include a description, a target folder, sensitivity label settings, and a full dashboard definition (the tiles, queries, and pages that make up the dashboard's content) supplied inline in the create request.

Because building a dashboard's content can take time, this API supports long-running operations: a request may complete immediately or be accepted for asynchronous processing, with the caller tracking completion through the returned operation status.

## What it returns or changes

Creating a KQL dashboard adds a new item of type KQLDashboard to the target workspace (or to a specific folder within it, when `folderId` is supplied). On immediate success (201 Created) the response is a `KQLDashboard` object with the item's `id`, `displayName`, `description`, `type`, `workspaceId`, and other properties, plus a `Location` header pointing at the new dashboard. On asynchronous acceptance (202 Accepted) the response instead carries `Location`, `x-ms-operation-id`, and `Retry-After` headers for polling the long-running operation until the dashboard is ready. Supplying `definition` also sets the dashboard's tiles, queries, and pages at creation time rather than leaving it empty.

## Who can call it and at what scope

The effect is scoped to the workspace named in the request, not tenant-wide: the caller must hold a *contributor* workspace role on that workspace. The required delegated scopes are KQLDashboard.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API supports long-running operations, so a create request may not complete synchronously. A 429 response includes a `Retry-After` header. The common error code `InvalidItemType` (invalid item type) can be returned. No preview or beta status is stated.
