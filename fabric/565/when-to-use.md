---
plane: Fabric
spotultra_id: "565"
operation_id: Items_UpdateReflexDefinition
capability: reflexes/reflex/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 565 — Items_UpdateReflexDefinition

## Use this when

- You have a new or revised definition for an existing Reflex item and need to push it in as the item's new content.
- You're restoring a Reflex item's definition from a backup taken earlier.
- You're deploying a Reflex item's configuration from source control or a build pipeline into an existing item.
- You're migrating a Reflex item's configuration from another workspace and need to write that configuration into the target item.
- You want the item's own metadata, such as its display name, updated to match a `.platform` file included in the new definition.
