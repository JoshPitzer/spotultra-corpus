---
plane: Fabric
spotultra_id: "173"
operation_id: Items_ResetCopyJob
capability: data-factory/copy-job/reset
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/resetCopyJob
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 173 — Items_ResetCopyJob

## Commonly confused with

### Fabric 167 — Items_ListCopyJobs

This sibling enumerates every CopyJob item in a workspace rather than acting on one specific item.

Choose Fabric 167 when: you need to see all the CopyJob items in a workspace (or folder), not act on a single known item.
Choose this operation when: you already know which CopyJob to reset and want to clear its entities' run state.

### Fabric 168 — Items_CreateCopyJob

This sibling provisions a brand-new CopyJob item rather than changing state on an existing one.

Choose Fabric 168 when: no CopyJob exists yet and you need to create one in the workspace.
Choose this operation when: the CopyJob already exists and you need to reset its entities' tracked run state.

### Fabric 169 — Items_DeleteCopyJob

This sibling permanently (or soft-) removes the CopyJob item rather than clearing its run state while keeping the item.

Choose Fabric 169 when: you want the CopyJob item removed from the workspace entirely.
Choose this operation when: you want to keep the CopyJob but clear its entities' tracked run state so it can run again.

### Fabric 170 — Items_GetCopyJob

This sibling only reads the CopyJob's item properties; it makes no change.

Choose Fabric 170 when: you only need to view the CopyJob's current properties (name, description, folder, tags) without changing anything.
Choose this operation when: you need to actively reset entity run state, not just inspect the item.

### Fabric 171 — Items_UpdateCopyJob

This sibling changes item-level metadata such as display name or description, not the entities' run state.

Choose Fabric 171 when: you need to rename the CopyJob or change its description.
Choose this operation when: you need to clear the run state of the CopyJob's entities, not change its name or description.

### Fabric 172 — Items_GetCopyJobDefinition

This sibling retrieves the CopyJob's full definition payload for reading; it does not change anything.

Choose Fabric 172 when: you need to read the CopyJob's underlying definition (its parts and payload) for inspection or backup.
Choose this operation when: you need to reset entity run state, not retrieve the definition.

### Fabric 174 — Items_UpdateCopyJobDefinition

This sibling overrides the CopyJob's full definition payload (its activities and configuration), not the entities' run state.

Choose Fabric 174 when: you need to replace the CopyJob's underlying definition with a new one.
Choose this operation when: the definition is unchanged and you only need to reset the entities' tracked run state.
