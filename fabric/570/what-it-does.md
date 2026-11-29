---
plane: Fabric
spotultra_id: "570"
operation_id: Items_GetReport
capability: reports/reports/get
method: GET
path: /v1/workspaces/{workspaceId}/reports/{reportId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 570 — Items_GetReport

## Operation

GET `/v1/workspaces/{workspaceId}/reports/{reportId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the basic properties of exactly one report, identified by its workspace ID and its own report ID. It does not return the report's underlying definition content (the report's parts, such as report.json or definition.pbir) — only its item-level metadata.

Because the operation requires the caller to already know the specific `reportId`, it is a targeted lookup rather than a discovery mechanism; a caller without the report's ID would first need to list the workspace's reports to find it.

## What it returns or changes

This is a read-only operation; it changes no tenant state. On success (200 OK) it returns a `Report` object with fields such as `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`.

## Who can call it and at what scope

The result is scoped to the single report identified by `reportId` within the workspace identified by `workspaceId`. The caller must have *read* permissions for that specific report. The required delegated scope is `Report.Read.All`, `Report.ReadWrite.All`, `Item.Read.All`, or `Item.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

No numeric rate limit is stated beyond the general 429 `Retry-After` behavior. The documented error condition is `ItemNotFound` (the requested item was not found).
