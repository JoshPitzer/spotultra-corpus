---
plane: Fabric
spotultra_id: "239"
operation_id: Items_GetDigitalTwinBuilder
capability: ontologies/digital-twin-builder/get
method: GET
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 239 — Items_GetDigitalTwinBuilder

## Use this when

- You already know a Digital Twin Builder item's ID and want to confirm its current display name or description.
- You want to check whether a specific Digital Twin Builder item still exists in a workspace.
- You need to read a single item's sensitivity label or default identity before performing another action on it.
- You're verifying that an item created earlier has the expected properties.
- You want to confirm which workspace or folder a specific Digital Twin Builder item belongs to.
- You're building a detail view for one Digital Twin Builder item and need its up-to-date basic properties.
