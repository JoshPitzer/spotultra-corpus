---
plane: Fabric
spotultra_id: "288"
operation_id: Items_GetEventstream
capability: eventstream/eventstream/get
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 288 — Items_GetEventstream

## Use this when

- I already know an eventstream's ID and want to see its current display name and description.
- I need to confirm an eventstream still exists before performing another action on it.
- I want to check which folder or workspace a specific eventstream currently belongs to.
- I need to see the sensitivity label currently applied to a specific eventstream.
- I want to look up the tags applied to one particular eventstream.
- I need to verify an eventstream's default identity before running an operation that depends on it.
