---
plane: Fabric
spotultra_id: "240"
operation_id: Items_UpdateDigitalTwinBuilder
capability: ontologies/digital-twin-builder/update
method: PATCH
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 240 — Items_UpdateDigitalTwinBuilder

## Use this when

- You need to rename an existing Digital Twin Builder item.
- You want to update the description text on a Digital Twin Builder item to better reflect its purpose.
- You're standardizing naming conventions across a workspace and need to change a specific item's display name.
- You created an item with a placeholder name and now want to give it its permanent name and description.
- You want to change an item's metadata without touching its underlying ontology content.
- You're scripting bulk metadata cleanup across several Digital Twin Builder items and need to update each one's name or description.
