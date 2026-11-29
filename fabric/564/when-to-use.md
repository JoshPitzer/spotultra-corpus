---
plane: Fabric
spotultra_id: "564"
operation_id: Items_GetReflexDefinition
capability: reflexes/reflex/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 564 — Items_GetReflexDefinition

## Use this when

- You need the full content of a Reflex item's definition, not just its display name and description.
- You're backing up or exporting a Reflex item's configuration so it can be recreated or restored later.
- You want to compare a Reflex item's current definition against a previous or expected version.
- You're building tooling that reads Reflex item content, such as migrating it to another workspace, and need the raw definition parts to work with.
- You need to inspect the underlying definition parts (such as `ReflexEntities.json`) that make up a specific Reflex item.
