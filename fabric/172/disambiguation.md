---
plane: Fabric
spotultra_id: "172"
operation_id: Items_GetCopyJobDefinition
capability: data-factory/copy-job/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 172 — Items_GetCopyJobDefinition

## Commonly confused with

### Fabric 167 — Items_ListCopyJobs

This sibling returns every copy job in a workspace as a list of item summaries; it does not return the full definition content of any one copy job.

Choose Fabric 167 when: you need to see which copy jobs exist in a workspace or browse for one by name.
Choose this operation when: you already have a specific copy job and want its full definition content.

### Fabric 168 — Items_CreateCopyJob

This sibling creates a brand-new copy job item, optionally supplying an initial definition; it does not read the definition of an item that already exists.

Choose Fabric 168 when: the copy job does not exist yet and you need to create it, possibly with a starting definition.
Choose this operation when: the copy job already exists and you want to retrieve its current definition content.

### Fabric 169 — Items_DeleteCopyJob

This sibling removes a copy job from the workspace; it does not read or return any of the item's definition content.

Choose Fabric 169 when: you want the copy job to no longer exist.
Choose this operation when: you want to read the copy job's definition content, leaving the item intact.

### Fabric 170 — Items_GetCopyJob

This sibling returns only the copy job's item-level properties (display name, description, folder, tags); it does not return the definition parts that describe what the copy job does.

Choose Fabric 170 when: you only need the copy job's basic properties, such as its display name or description.
Choose this operation when: you need the copy job's full definition — its activities, sources, and destinations.

### Fabric 171 — Items_UpdateCopyJob

This sibling changes the copy job's display name or description; it does not read or return the definition content.

Choose Fabric 171 when: you want to change the copy job's display name or description.
Choose this operation when: you want to read the copy job's current definition content without changing anything.

### Fabric 173 — Items_ResetCopyJob

This sibling resets a copy job's failed run state so entities can be re-run; it does not return any definition content.

Choose Fabric 173 when: a copy job run failed and you need to reset its entities so it can run again.
Choose this operation when: you need to read the copy job's definition, not reset its run state.

### Fabric 174 — Items_UpdateCopyJobDefinition

This sibling writes a new definition to the copy job, replacing its current content; it does not return the existing definition.

Choose Fabric 174 when: you need to change or replace what the copy job's definition contains.
Choose this operation when: you only need to read the copy job's current definition, without changing it.
