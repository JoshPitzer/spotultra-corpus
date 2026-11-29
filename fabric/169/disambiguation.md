---
plane: Fabric
spotultra_id: "169"
operation_id: Items_DeleteCopyJob
capability: data-factory/copy-job/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 169 — Items_DeleteCopyJob

## Commonly confused with

### Fabric 167 — Items_ListCopyJobs

Listing every copy job in a workspace is a read operation that returns a collection, unlike this operation, which is a write that removes one named copy job.

Choose Fabric 167 when: you want to see every copy job that exists in a workspace, for example to find one before deleting it.
Choose this operation when: you already know the specific copy job's ID and want it removed.

### Fabric 168 — Items_CreateCopyJob

Creating a copy job is a write that adds a brand-new item to a workspace, the opposite effect of this operation.

Choose Fabric 168 when: you want to bring a new copy job into existence in a workspace.
Choose this operation when: you want an existing copy job taken out of the workspace.

### Fabric 170 — Items_GetCopyJob

Retrieving a copy job is a read that returns its properties and leaves it untouched, while this operation is a write that removes it.

Choose Fabric 170 when: you want to inspect a copy job's current metadata without changing anything.
Choose this operation when: you want the copy job gone, not just described.

### Fabric 171 — Items_UpdateCopyJob

Updating a copy job is a write that changes its properties (such as display name or description) while keeping the item itself in place, unlike this operation, which removes the item entirely.

Choose Fabric 171 when: you want to modify a copy job's metadata but keep the item.
Choose this operation when: you want the copy job removed rather than modified.

### Fabric 172 — Items_GetCopyJobDefinition

Retrieving a copy job's definition is a read that returns its full source-to-destination configuration payload, not a removal of the item.

Choose Fabric 172 when: you need the copy job's underlying configuration content, for example to inspect or copy its mapping logic.
Choose this operation when: you want to delete the copy job outright, definition and all.

### Fabric 173 — Items_ResetCopyJob

Resetting a copy job clears its failed run state so it can run again, leaving the item itself intact, unlike this operation which removes the item.

Choose Fabric 173 when: a copy job failed and you want it able to run again rather than deleted.
Choose this operation when: you don't want the copy job to exist any longer, failed or not.

### Fabric 174 — Items_UpdateCopyJobDefinition

Updating a copy job's definition is a write that replaces its full configuration payload while keeping the item, not removing it.

Choose Fabric 174 when: you want to change what a copy job actually does (its source, destination, or mapping) but keep the item.
Choose this operation when: you want the copy job removed rather than reconfigured.
