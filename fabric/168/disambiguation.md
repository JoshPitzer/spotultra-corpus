---
plane: Fabric
spotultra_id: "168"
operation_id: Items_CreateCopyJob
capability: data-factory/copy-job/create
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 168 — Items_CreateCopyJob

## Commonly confused with

### Fabric 167 — Items_ListCopyJobs

This sibling only reads the CopyJobs that already exist in a workspace, requiring just a *viewer* workspace role — a listing, not the creation of anything new.

Choose Fabric 167 when: the goal is to see which copy jobs already exist in a workspace.
Choose this operation when: a new copy job needs to be brought into existence.

### Fabric 169 — Items_DeleteCopyJob

This sibling permanently or soft-deletes one specific, already-existing CopyJob identified by its ID, requiring *write* permissions on that item — the opposite of bringing a new item into being.

Choose Fabric 169 when: an existing copy job needs to be removed from the workspace.
Choose this operation when: a copy job doesn't yet exist and needs to be created.

### Fabric 170 — Items_GetCopyJob

This sibling retrieves the properties of one specific, already-existing CopyJob identified by its ID, requiring only *read* permissions on that item — a read of something that already exists, not a creation.

Choose Fabric 170 when: a copy job already exists and its properties need to be fetched.
Choose this operation when: no copy job with the wanted properties exists yet and one needs to be created.

### Fabric 171 — Items_UpdateCopyJob

This sibling changes the `displayName` or `description` of one specific, already-existing CopyJob, requiring *read and write* permissions on that item, rather than bringing a new item into existence.

Choose Fabric 171 when: an already-existing copy job's display name or description needs to change.
Choose this operation when: the copy job doesn't exist yet and needs to be created for the first time.

### Fabric 172 — Items_GetCopyJobDefinition

This sibling retrieves the full internal definition payload of one specific, already-existing CopyJob, requiring *read and write* permissions on that item — reading a definition that already exists, not supplying one for a new item.

Choose Fabric 172 when: the internal definition of an already-existing copy job needs to be fetched.
Choose this operation when: a new copy job is being created, optionally with a definition supplied for it.

### Fabric 173 — Items_ResetCopyJob

This sibling resets the failed-run state of one specific, already-existing CopyJob's entities so it can be re-run, requiring a *contributor* workspace role — an action on an existing job's run state, not the creation of a new item.

Choose Fabric 173 when: an already-existing copy job has failed entities that need to be reset before re-running.
Choose this operation when: the copy job doesn't exist yet and needs to be created.

### Fabric 174 — Items_UpdateCopyJobDefinition

This sibling replaces the full internal definition payload of one specific, already-existing CopyJob, requiring *read and write* permissions on that item — overwriting an existing item's definition, not creating the item itself.

Choose Fabric 174 when: an already-existing copy job's definition needs to be replaced with a new one.
Choose this operation when: the copy job itself doesn't exist yet and needs to be created, optionally with an initial definition.
