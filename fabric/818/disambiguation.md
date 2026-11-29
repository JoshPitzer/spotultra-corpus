---
plane: Fabric
spotultra_id: "818"
operation_id: Items_GetCustomStreamConnectorDefinition
capability: eventstream/custom-stream-connector/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 818 — Items_GetCustomStreamConnectorDefinition

## Commonly confused with

### Fabric 766 — Items_GetCustomStreamConnector

fabric/766 returns item metadata such as name and folder; this operation returns the connector's content.

Choose Fabric 766 when: you only need the item's properties.

### Fabric 294 — Items_GetEventstreamDefinition

fabric/294 returns an eventstream's definition, not a Custom Stream Connector's.

Choose Fabric 294 when: the item is an eventstream.

### Fabric 365 — Items_GetItemDefinition

fabric/365 is the generic get definition for any item type; this operation is the Custom Stream Connector specific route.

Choose Fabric 365 when: you are working with generic item IDs.
