---
plane: Fabric
spotultra_id: "169"
operation_id: Items_DeleteCopyJob
capability: data-factory/copy-job/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 169 — Items_DeleteCopyJob

## 1. Cleaning up after a finished migration

A team ran a copy job to move data for a one-time migration project, and the migration is now complete. Rather than let the finished copy job clutter the workspace's item list, they delete it so the workspace only shows items still in active use.

## 2. Permanently erasing a copy job for compliance

An organization needs a copy job that touched regulated data removed in a way that cannot be undone, so it cannot later be recovered by mistake or by another user. They call this operation with the hard-delete option set, which permanently removes the item instead of leaving it soft-deleted and potentially recoverable.

## 3. Discarding a test copy job

A developer created a copy job while experimenting with a new data source and no longer needs it. They delete the test copy job so it doesn't linger in the workspace and confuse teammates about which copy jobs are actually in production use.
