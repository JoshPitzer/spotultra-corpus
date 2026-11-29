---
plane: Fabric
spotultra_id: "389"
operation_id: Items_UpdateKQLDashboard
capability: kql/kql-dashboard/update
method: PATCH
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 389 — Items_UpdateKQLDashboard

## Operation

PATCH `/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the basic properties of one specific, already-existing KQL dashboard, identified by its ID. It changes surface-level metadata — the display name and/or the description — rather than the dashboard's internal content (its tiles, queries, or pages).

## What it returns or changes

The named KQL dashboard's `displayName` and/or `description` are updated to the supplied values; either field can be supplied independently. The response is the updated `KQLDashboard` object, reflecting the new `displayName` and `description` alongside the dashboard's `id`, `type`, and `workspaceId`.

## Who can call it and at what scope

The effect is scoped to the single KQL dashboard identified in the request path, not tenant-wide: the caller must have *read and write* permissions for that specific KQL dashboard. The required delegated scopes are KQLDashboard.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The description has a maximum length of 256 characters. A 429 response includes a `Retry-After` header. Common error codes are `ItemNotFound` (the requested item was not found) and `InvalidRequest` (invalid update request). No preview or beta status is stated.
