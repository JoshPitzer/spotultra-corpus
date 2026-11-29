---
plane: Fabric
spotultra_id: "171"
operation_id: Items_UpdateCopyJob
capability: data-factory/copy-job/update
method: PATCH
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 171 — Items_UpdateCopyJob

## Commonly confused with

### Fabric 167 — Items_ListCopyJobs

This sibling returns every copy job in a workspace (or folder), not the properties of one specific copy job you already have the ID for.

Choose Fabric 167 when: you need to see all the copy jobs that exist in a workspace, for example to find one by browsing or to get an inventory of them.
Choose this operation when: you already know which single copy job to change and want to update its display name or description.

### Fabric 168 — Items_CreateCopyJob

This sibling creates a brand-new copy job item in a workspace; it does not touch any item that already exists.

Choose Fabric 168 when: the copy job does not exist yet and you need to bring a new one into being.
Choose this operation when: the copy job already exists and you only want to change its display name or description.

### Fabric 169 — Items_DeleteCopyJob

This sibling permanently or soft-deletes a copy job, removing it from the workspace rather than changing its metadata.

Choose Fabric 169 when: you want the copy job to no longer exist in the workspace.
Choose this operation when: you want the copy job to keep existing but with a corrected name or description.

### Fabric 170 — Items_GetCopyJob

This sibling only reads a copy job's current properties; it makes no changes to the item.

Choose Fabric 170 when: you want to check or display a copy job's current display name, description, or other properties without changing anything.
Choose this operation when: you want to change the copy job's display name or description.

### Fabric 172 — Items_GetCopyJobDefinition

This sibling retrieves the copy job's full definition payload (its activities, mappings, and connections), not its display name or description, and it does not modify anything.

Choose Fabric 172 when: you need to inspect or export the copy job's underlying definition content.
Choose this operation when: you only need to change the copy job's display name or description, not its definition.

### Fabric 173 — Items_ResetCopyJob

This sibling resets a copy job's failed run state so entities can be re-run; it does not change the item's display name or description.

Choose Fabric 173 when: a copy job run failed and you need to reset its entities so it can run again.
Choose this operation when: you want to change the copy job's identifying metadata, not its run state.

### Fabric 174 — Items_UpdateCopyJobDefinition

This sibling replaces the copy job's full definition (its activities, mappings, and connections), a different and larger payload than the display name and description this operation changes.

Choose Fabric 174 when: you need to change what the copy job actually does — its sources, destinations, or activities.
Choose this operation when: you only need to change the copy job's display name or description, leaving its definition untouched.
