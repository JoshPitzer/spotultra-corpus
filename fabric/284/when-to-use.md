---
plane: Fabric
spotultra_id: "284"
operation_id: Items_UpdateEventhouseDefinition
capability: eventhouse/eventhouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 284 — Items_UpdateEventhouseDefinition

## Use this when

- You need to send an eventhouse's definition as part of a deployment that covers every item.
- You need the item's metadata refreshed from a `.platform` file included in the new definition.
