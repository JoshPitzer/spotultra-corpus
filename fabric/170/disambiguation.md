---
plane: Fabric
spotultra_id: "170"
operation_id: Items_GetCopyJob
capability: data-factory/copy-job/get
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 170 — Items_GetCopyJob

## Commonly confused with

### Fabric 167 — Items_ListCopyJobs

Listing returns every copy job in a workspace as a collection, while this operation returns just one copy job identified by its own ID.

Choose Fabric 167 when: you don't yet know which copy job you need and want to browse or search all of them in a workspace.
Choose this operation when: you already have a specific copy job's ID and want that one item's properties.

### Fabric 168 — Items_CreateCopyJob

Creating a copy job is a write that brings a new item into existence, unlike this operation, which is a read that only reports on an item that already exists.

Choose Fabric 168 when: the copy job doesn't exist yet and you want to bring it into being.
Choose this operation when: the copy job already exists and you want to check its current properties.

### Fabric 169 — Items_DeleteCopyJob

Deleting a copy job is a write that removes the item, unlike this operation, which is a read that leaves the item untouched.

Choose Fabric 169 when: you want the copy job gone, not just described.
Choose this operation when: you want to inspect a copy job without changing anything.

### Fabric 171 — Items_UpdateCopyJob

Updating a copy job is a write that changes its properties, unlike this operation, which only reads them back without modifying anything.

Choose Fabric 171 when: you want to change a copy job's display name, description, or other metadata.
Choose this operation when: you only want to see the copy job's current metadata, not change it.

### Fabric 172 — Items_GetCopyJobDefinition

Retrieving the definition returns the copy job's full source-to-destination configuration payload, a much larger and different payload than this operation's item metadata.

Choose Fabric 172 when: you need the copy job's actual configuration content — its source, destination, and mapping logic.
Choose this operation when: you only need surface-level item properties such as name, description, folder, tags, or sensitivity label.

### Fabric 173 — Items_ResetCopyJob

Resetting is a write that clears a copy job's failed run state so it can run again, unlike this operation, which only reads and reports properties without affecting run state.

Choose Fabric 173 when: a copy job failed and you want it able to run again.
Choose this operation when: you just want to look up the copy job's current properties.

### Fabric 174 — Items_UpdateCopyJobDefinition

Updating the definition is a write that replaces the copy job's full configuration payload, unlike this operation, which only reads back the item's metadata.

Choose Fabric 174 when: you want to change what the copy job actually does — its source, destination, or mapping.
Choose this operation when: you only want to check the copy job's current properties, not change its configuration.
