---
plane: Fabric
spotultra_id: "274"
operation_id: Items_GetEventSchemaSet
capability: event-schema-sets/event-schema-set/get
method: GET
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 274 — Items_GetEventSchemaSet

## Use this when

- You already know the ID of a specific EventSchemaSet and need its current display name, description, or other properties.
- You want to confirm an EventSchemaSet still exists and check its details before acting on it.
- You need to check which sensitivity label is currently applied to a specific EventSchemaSet.
- You want the OneLake root path for a specific EventSchemaSet.
- You're verifying that a create or update call took effect by re-reading the item's current state.
- An automation step needs to look up a single EventSchemaSet's metadata by ID before deciding what to do next.
