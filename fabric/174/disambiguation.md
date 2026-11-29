---
plane: Fabric
spotultra_id: "174"
operation_id: Items_UpdateCopyJobDefinition
capability: data-factory/copy-job/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 174 — Items_UpdateCopyJobDefinition

## Commonly confused with

### Fabric 167 — Items_ListCopyJobs

This sibling enumerates every CopyJob item in a workspace rather than changing one item's definition.

Choose Fabric 167 when: you need to see all the CopyJob items in a workspace (or folder), not modify a single known item.
Choose this operation when: you already know which CopyJob to update and have a full replacement definition ready to submit.

### Fabric 168 — Items_CreateCopyJob

This sibling provisions a brand-new CopyJob item (optionally with an initial definition) rather than replacing the definition of an existing one.

Choose Fabric 168 when: no CopyJob exists yet and you need to create one in the workspace.
Choose this operation when: the CopyJob already exists and you need to override its existing definition.

### Fabric 169 — Items_DeleteCopyJob

This sibling permanently (or soft-) removes the CopyJob item rather than replacing its definition.

Choose Fabric 169 when: you want the CopyJob item removed from the workspace entirely.
Choose this operation when: you want to keep the CopyJob but replace its underlying definition.

### Fabric 170 — Items_GetCopyJob

This sibling only reads the CopyJob's item properties (name, description, folder, tags); it does not touch the definition.

Choose Fabric 170 when: you only need to view the CopyJob's current item-level properties, not its definition content.
Choose this operation when: you need to replace the CopyJob's definition, not just view item properties.

### Fabric 171 — Items_UpdateCopyJob

This sibling changes item-level metadata such as display name or description, not the definition payload.

Choose Fabric 171 when: you need to rename the CopyJob or change its description, leaving its definition untouched.
Choose this operation when: you need to replace the CopyJob's underlying definition content.

### Fabric 172 — Items_GetCopyJobDefinition

This sibling retrieves the CopyJob's current definition for reading; it makes no change.

Choose Fabric 172 when: you need to read the CopyJob's current definition, for example before editing and resubmitting it.
Choose this operation when: you already have the new definition and need to write it back to the CopyJob.

### Fabric 173 — Items_ResetCopyJob

This sibling clears the tracked run state of the CopyJob's entities; it does not change the definition content.

Choose Fabric 173 when: the CopyJob's definition is unchanged and you only need to clear failed or stale run state on its entities before a re-run.
Choose this operation when: you need to change what the CopyJob does by replacing its underlying definition.
