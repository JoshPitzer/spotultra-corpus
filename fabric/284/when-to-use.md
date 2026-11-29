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

- You need to overwrite an eventhouse's underlying configuration with a new definition.
- You're restoring an eventhouse's structure from a previously exported definition.
- You've edited an eventhouse's definition parts outside of Fabric and need to push those changes back.
- You want to synchronize an eventhouse's definition with a version stored elsewhere, such as a source-control repository.
- You need the item's metadata refreshed from a `.platform` file included in the new definition.
- You're applying a standardized configuration to an eventhouse by replacing its full definition in one call.
