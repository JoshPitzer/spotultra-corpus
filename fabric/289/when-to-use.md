---
plane: Fabric
spotultra_id: "289"
operation_id: Items_UpdateEventstream
capability: eventstream/eventstream/update
method: PATCH
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 289 — Items_UpdateEventstream

## Use this when

- I need to rename an existing eventstream to something more descriptive.
- I want to update the description of an eventstream so its purpose is documented accurately.
- An eventstream's name no longer matches what it's actually used for and needs correcting.
- I'm cleaning up naming conventions across a workspace and need to rename an existing eventstream.
- I want to add or refresh the description on an eventstream that currently has none.
- I need to change an eventstream's display name without touching anything about its underlying configuration.
