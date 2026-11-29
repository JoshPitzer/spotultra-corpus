---
plane: Fabric
spotultra_id: "283"
operation_id: Items_GetEventhouseDefinition
capability: eventhouse/eventhouse/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 283 — Items_GetEventhouseDefinition

## Use this when

- You need the full definition of an eventhouse so it can be recreated elsewhere.
- You want to export an eventhouse's configuration for backup or version control purposes.
- You're comparing the current definition of an eventhouse against a previously saved version.
- You need to inspect the exact parts and payloads that make up an eventhouse's underlying configuration.
- You want to retrieve an eventhouse's definition in a particular format to feed into another process.
- You're preparing to update an eventhouse's definition and first need to see its current state.
