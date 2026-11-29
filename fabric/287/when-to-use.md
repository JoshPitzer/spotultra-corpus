---
plane: Fabric
spotultra_id: "287"
operation_id: Items_DeleteEventstream
capability: eventstream/eventstream/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 287 — Items_DeleteEventstream

## Use this when

- I need to remove an eventstream that's no longer needed from a workspace.
- I'm cleaning up leftover or test eventstreams and want them taken out of the workspace.
- I want an eventstream permanently and irrecoverably deleted, not just soft-deleted.
- I want an eventstream soft-deleted so it can potentially still be recovered later.
- A decommissioned project's eventstream needs to be removed as part of tearing down its resources.
- I need to free up the display name an eventstream is using so a new item can take it.
