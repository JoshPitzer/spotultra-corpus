---
plane: Fabric
spotultra_id: "799"
operation_id: Items_UpdateCustomStreamConnector
capability: eventstream/custom-stream-connector/update
method: PATCH
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 799 — Items_UpdateCustomStreamConnector

## Commonly confused with

### Fabric 819 — Items_UpdateCustomStreamConnectorDefinition

fabric/819 replaces the connector's definition (its content); this operation changes only name and description.

Choose Fabric 819 when: you need to change what the connector contains.

### Fabric 289 — Items_UpdateEventstream

fabric/289 updates an eventstream item's properties, not a Custom Stream Connector's.

Choose Fabric 289 when: the item is an eventstream.

### Fabric 351 — Items_UpdateItem

fabric/351 is the generic item update for any item type; this operation is the Custom Stream Connector specific route.

Choose Fabric 351 when: you are working with generic item IDs.
