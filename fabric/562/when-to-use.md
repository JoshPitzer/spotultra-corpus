---
plane: Fabric
spotultra_id: "562"
operation_id: Items_GetReflex
capability: reflexes/reflex/get
method: GET
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 562 — Items_GetReflex

## Use this when

- You already know a Reflex item's ID and just need its current display name, description, or other basic properties.
- You need to confirm which folder a specific Reflex item currently lives in.
- You want to check a specific Reflex item's applied sensitivity label or tags.
- You're verifying a Reflex item still exists (or catching an `ItemNotFound` error if it doesn't) before acting on it further.
- You need a single item's metadata and don't want to page through the whole workspace's Reflex listing to find it.
