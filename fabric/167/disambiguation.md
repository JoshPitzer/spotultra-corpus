---
plane: Fabric
spotultra_id: "167"
operation_id: Items_ListCopyJobs
capability: data-factory/copy-job/list
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 167 — Items_ListCopyJobs

## Commonly confused with

### Fabric 168 — Items_CreateCopyJob

This sibling creates a brand-new CopyJob item in a workspace, requiring a *contributor* workspace role and a display name — a write operation, not a read of what already exists.

Choose Fabric 168 when: a new copy job needs to be brought into existence in the workspace.
Choose this operation when: the goal is to see the copy jobs that already exist in the workspace.

### Fabric 169 — Items_DeleteCopyJob

This sibling permanently or soft-deletes one specific CopyJob identified by its ID, requiring *write* permissions on that item.

Choose Fabric 169 when: a specific, already-identified copy job needs to be removed from the workspace.
Choose this operation when: the goal is only to see which copy jobs exist, not to remove any of them.

### Fabric 170 — Items_GetCopyJob

This sibling retrieves the properties of one specific CopyJob identified by its ID, requiring only *read* permissions on that item, rather than returning every CopyJob in the workspace.

Choose Fabric 170 when: the copy job's ID is already known and only that single item's details are needed.
Choose this operation when: the ID isn't known yet, or the goal is to see the full set of copy jobs in the workspace.

### Fabric 171 — Items_UpdateCopyJob

This sibling changes the `displayName` or `description` of one specific, already-identified CopyJob, requiring *read and write* permissions on that item.

Choose Fabric 171 when: a specific copy job's display name or description needs to change.
Choose this operation when: the goal is only to see the copy jobs that exist, not to change any of them.

### Fabric 172 — Items_GetCopyJobDefinition

This sibling retrieves the full internal definition payload (the copy activities and configuration) of one specific, already-identified CopyJob, requiring *read and write* permissions on that item, rather than the item's summary properties across the workspace.

Choose Fabric 172 when: the detailed configuration behind one already-identified copy job is needed.
Choose this operation when: only the list of existing copy jobs and their basic properties is needed, not any one job's internal configuration.

### Fabric 173 — Items_ResetCopyJob

This sibling resets the failed-run state of one specific, already-identified CopyJob's entities so it can be re-run, requiring a *contributor* workspace role — an action on one job's run state, not a listing of jobs.

Choose Fabric 173 when: a specific copy job has failed entities that need to be reset before re-running.
Choose this operation when: the goal is only to enumerate the copy jobs in the workspace.

### Fabric 174 — Items_UpdateCopyJobDefinition

This sibling overrides the full internal definition payload of one specific, already-identified CopyJob, requiring *read and write* permissions on that item — a write to one job's configuration, not a listing.

Choose Fabric 174 when: a specific copy job's underlying definition needs to be replaced.
Choose this operation when: the goal is only to see which copy jobs exist in the workspace, not to change any of their definitions.
