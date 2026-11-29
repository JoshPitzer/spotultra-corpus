---
plane: Fabric
spotultra_id: "571"
operation_id: Items_UpdateReport
capability: reports/reports/update
method: PATCH
path: /v1/workspaces/{workspaceId}/reports/{reportId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 571 — Items_UpdateReport

## Operation

PATCH `/v1/workspaces/{workspaceId}/reports/{reportId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the basic properties of an existing report, identified by its workspace ID and report ID. Per the spec's `UpdateReportRequest` body, the only fields this operation covers are `displayName` and `description` — both optional, and neither has a required flag in the request schema. There is no `definition` field in this request body at all, so this operation cannot touch a report's underlying content or structure; it strictly modifies item-level metadata on a report that already exists.

## What it returns or changes

This is a write operation. On success it changes tenant state by updating the specified report's `displayName` and/or `description` fields to the values supplied in the request. It returns 200 OK with the updated `Report` object, reflecting the new metadata.

## Who can call it and at what scope

The effect is scoped to the single report identified by `reportId` within the workspace identified by `workspaceId`; no other reports are affected, and no aspect of the report's definition content changes. The caller must have *read and write* permissions for that specific report. The required delegated scope is `Report.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

No numeric rate limit is stated beyond the general 429 `Retry-After` behavior. Documented error conditions include `ItemNotFound` (the requested item was not found) and `InvalidRequest` (invalid update request).
