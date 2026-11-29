---
plane: Fabric
spotultra_id: "171"
operation_id: Items_UpdateCopyJob
capability: data-factory/copy-job/update
method: PATCH
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 171 — Items_UpdateCopyJob

## Use this when

- You want to rename an existing copy job to something more descriptive without touching what it actually does.
- You need to update the description text on a copy job so its purpose is clear to other workspace members.
- You want to correct a typo or outdated wording in a copy job's display name.
- You need to bring a copy job's display name in line with a new naming convention.
- You want to add or refresh a copy job's description after its purpose has changed, without altering its activities or connections.
- You need to clear or shorten a copy job's description to fit within the 256-character limit.
- You want to make small metadata edits to a copy job you already know exists, using its known ID.
