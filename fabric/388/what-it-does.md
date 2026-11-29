---
plane: Fabric
spotultra_id: "388"
operation_id: Items_GetKQLDashboard
capability: kql/kql-dashboard/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 388 — Items_GetKQLDashboard

## Operation

GET `/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific KQL dashboard, identified by its ID, within a workspace. It answers questions about a single, already-known dashboard's current state — its name, description, folder, tags, and other metadata — without listing every dashboard in the workspace and without retrieving the dashboard's internal tiles, queries, or pages.

## What it returns or changes

The response is a `KQLDashboard` object containing the dashboard's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, any applied `tags`, its `defaultIdentity`, and its `sensitivityLabel` if one is applied. This operation makes no changes to tenant state; it is a read.

## Who can call it and at what scope

The result is scoped to the single KQL dashboard identified in the request path, not tenant-wide: the caller must have *read* permissions for that specific KQL dashboard. The required delegated scopes are KQLDashboard.Read.All, KQLDashboard.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header. The common error code `ItemNotFound` is returned when the requested item was not found. No preview or beta status is stated.
