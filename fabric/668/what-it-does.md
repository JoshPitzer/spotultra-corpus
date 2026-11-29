---
plane: Fabric
spotultra_id: "668"
operation_id: RestorePoints_ListRestorePoints
capability: warehouse/restore-points/list
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 668 — RestorePoints_ListRestorePoints

## Operation

GET `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns every restore point recorded for one Fabric warehouse, identified by its workspace ID and warehouse ID. A restore point is a recovery checkpoint of the warehouse, created by copying only its metadata while referencing the underlying data files already stored in OneLake; it is what a subsequent restore-to-restore-point operation would roll the warehouse back to. Restore points come in two kinds: system-created, which Fabric generates automatically roughly every eight hours while the warehouse is active, and user-defined, which someone creates deliberately, typically before or after a significant change. This operation lists both kinds together, without creating, changing, or removing any of them, and without restoring the warehouse to any of them.

The results are paged: the response can include a continuation token or continuation URI for retrieving further pages when there are more restore points than fit in one response.

## What it returns or changes

On success, it returns a `RestorePoints` object containing a `value` array of `RestorePoint` entries, plus pagination fields `continuationToken` and `continuationUri` (present only when more results remain). Each `RestorePoint` includes: `id` (the restore point ID), `displayName` (its name), `description`, `creationMode` (`UserDefined` or `SystemCreated`), and `creationDetails` (the UTC `eventDateTime` the restore point was taken, and `eventInitiator`, the principal that created it — null for system-created restore points). The optional `continuationToken` query parameter retrieves the next page of results. This is a read: nothing about the warehouse or its restore points changes as a result of calling it.

## Who can call it and at what scope

Results are scoped to the single warehouse identified in the request — this operation does not return restore points for other warehouses or other workspaces. It requires read or write warehouse permission; per Microsoft documentation, any workspace role of Workspace Administrator, Member, Contributor, or Viewer can see the list of restore points. It can be called by a user, a service principal, or a managed identity. It requires the `Warehouse.Read.All`, `Warehouse.ReadWrite.All`, `Item.Read.All`, or `Item.ReadWrite.All` delegated scope.

## Limitations

An invalid item type returns an `InvalidItemType` error. The service enforces a rate limit and returns a `Retry-After` header on a 429 response. Results are paginated via `continuationToken`. Restore points are subject to a configurable retention period (30 calendar days by default, configurable from 1 to 120 days), and Fabric guarantees a minimum number of retained restore points even if some fall outside that window; restore points that have expired past retention no longer appear in this list. No preview/beta flag or plan restriction is stated in the spec or documentation.
